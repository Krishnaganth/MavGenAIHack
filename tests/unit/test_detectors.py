"""Phase 1 unit tests for R1 & R2 detectors and DetectorRegistry."""

from __future__ import annotations

import base64
import json
import shutil
from pathlib import Path

import cv2
import numpy as np
import pytest
from sklearn.metrics import roc_auc_score

from app.contracts.detector_interface import BaseDetector, DetectorInput
from app.contracts.schemas import DetectorCategory, DetectorMode, SignalResult
from app.detectors.document import (
    DocumentForensicsDetector,
    validate_aadhaar_verhoeff,
    validate_pan_number,
)
from app.detectors.face_match import FaceMatchDetector
from app.detectors.liveness import LivenessDetector
from app.detectors.registry import DEFAULT_MODELS_DIR, DetectorRegistry, get_default_registry

PROJECT_ROOT = Path(__file__).resolve().parents[2]
SAMPLES_DIR = PROJECT_ROOT / "data" / "samples"


def test_detector_registry_pretrained_health_and_pluggability() -> None:
    reg = get_default_registry(models_dir=DEFAULT_MODELS_DIR)
    assert reg.overall_mode() == DetectorMode.PRETRAINED_HEURISTIC

    loaded = reg.models_loaded()
    assert loaded["yunet"] is True
    assert loaded["mobilefacenet"] is True
    assert loaded["antispoof"] is True
    assert loaded["rapidocr"] is True

    report = reg.health_report()
    assert report["overall_mode"] == DetectorMode.PRETRAINED_HEURISTIC.value
    assert len(report["detectors"]) == 3
    assert all(d["ready"] is True for d in report["detectors"])
    assert set(reg.detector_names()) == {
        "liveness_deepfake_v1",
        "document_forensics_v1",
        "face_match_v1",
    }

    # Verify pluggable custom BaseDetector registration/unregistration
    class CustomVendorDetector(BaseDetector):
        name = "vendor_stub_v1"
        category = DetectorCategory.BEHAVIORAL
        version = "0.1.0"

        @property
        def mode(self) -> DetectorMode:
            return DetectorMode.HEURISTIC_ONLY

        def detect(self, payload: DetectorInput) -> SignalResult:
            return SignalResult(
                detector_name=self.name,
                category=self.category,
                score=0.2,
                confidence=0.8,
                reasons=["Custom vendor check passed"],
                detector_mode=self.mode,
            )

    custom = CustomVendorDetector()
    reg.register(custom)
    assert reg.get("vendor_stub_v1") is custom
    beh_res = reg.run_by_category(DetectorInput(session_id="plug_1"), DetectorCategory.BEHAVIORAL)
    assert len(beh_res) == 1 and beh_res[0].detector_name == "vendor_stub_v1"
    assert reg.unregister("vendor_stub_v1") is True
    assert reg.unregister("vendor_stub_v1") is False


def test_detector_registry_offline_heuristic_only_fallback(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    empty_models = tmp_path / "missing_models"
    empty_models.mkdir(parents=True, exist_ok=True)

    monkeypatch.setattr("app.detectors.registry.is_onnxruntime_available", lambda: False)
    monkeypatch.setattr("app.detectors.liveness.is_onnxruntime_available", lambda: False)
    monkeypatch.setattr("app.detectors.face_match.is_onnxruntime_available", lambda: False)
    monkeypatch.setattr("app.detectors.document._get_rapidocr_engine", lambda: None)

    reg = get_default_registry(models_dir=empty_models)
    assert isinstance(reg, DetectorRegistry)
    assert reg.overall_mode() == DetectorMode.HEURISTIC_ONLY

    loaded = reg.models_loaded()
    assert loaded == {
        "yunet": False,
        "mobilefacenet": False,
        "antispoof": False,
        "rapidocr": False,
    }

    # Verify all detectors still execute cleanly in pure heuristic mode
    demo_dir = SAMPLES_DIR / "demos" / "demo_genuine"
    frames = [(demo_dir / f"frames/frame_{i}.png").read_bytes() for i in range(6)]
    payload = DetectorInput(
        session_id="offline_fallback_test",
        selfie_bytes=(demo_dir / "selfie.png").read_bytes(),
        video_frames=frames,
        id_image_bytes=(demo_dir / "id_card.jpg").read_bytes(),
        form_data={
            "applicant_name": "Aarav Mehta",
            "dob": "1994-06-18",
            "id_type": "pan",
            "id_number": "JFZAL7988U",
        },
    )
    results = reg.run_all(payload)
    assert len(results) == 3
    for res in results:
        assert res.detector_mode == DetectorMode.HEURISTIC_ONLY
        assert 0.0 <= res.score <= 1.0
        assert 0.0 <= res.confidence <= 1.0
        assert len(res.reasons) >= 1


def test_liveness_detector_full_eval_and_filename_invariance(tmp_path: Path) -> None:
    liv_dir = SAMPLES_DIR / "liveness"
    manifest = json.loads((liv_dir / "manifest.json").read_text(encoding="utf-8"))
    samples = manifest["samples"]

    genuine_count = sum(1 for s in samples if int(s["label"]) == 0)
    fake_count = sum(1 for s in samples if int(s["label"]) == 1)
    assert genuine_count >= 40
    assert fake_count >= 40
    assert len(samples) >= 80

    det = LivenessDetector(models_dir=DEFAULT_MODELS_DIR)

    y_true: list[int] = []
    scores: list[float] = []
    genuine_scores: list[float] = []
    fake_scores: list[float] = []

    first_genuine = None
    first_fake = None

    for s in samples:
        frames = [(liv_dir / fp).read_bytes() for fp in s["frames"]]
        sig = det.detect(DetectorInput(session_id=s["sample_id"], video_frames=frames))

        assert 0.0 <= sig.score <= 1.0
        assert 0.0 <= sig.confidence <= 1.0
        assert len(sig.reasons) >= 1

        lbl = int(s["label"])
        y_true.append(lbl)
        scores.append(sig.score)
        if lbl == 0:
            genuine_scores.append(sig.score)
            if first_genuine is None:
                first_genuine = (s, sig)
        else:
            fake_scores.append(sig.score)
            if first_fake is None:
                first_fake = (s, sig)

    auc = float(roc_auc_score(y_true, scores))
    assert auc >= 0.80, f"Expected LivenessDetector raw AUC >= 0.80, got {auc:.4f}"
    assert float(np.mean(fake_scores)) > float(np.mean(genuine_scores))

    # Filename-invariance: copy genuine frames with adversarial "deepfake_spoof" names and vice versa
    assert first_genuine is not None and first_fake is not None
    gen_sample, gen_sig = first_genuine
    fake_sample, fake_sig = first_fake

    renamed_gen_dir = tmp_path / "deepfake_attack_spoof_renamed"
    renamed_gen_dir.mkdir(parents=True, exist_ok=True)
    renamed_gen_frames: list[bytes] = []
    for idx, fp in enumerate(gen_sample["frames"]):
        dst = renamed_gen_dir / f"fake_replay_{idx}.png"
        shutil.copyfile(liv_dir / fp, dst)
        renamed_gen_frames.append(dst.read_bytes())

    renamed_fake_dir = tmp_path / "genuine_live_person_renamed"
    renamed_fake_dir.mkdir(parents=True, exist_ok=True)
    renamed_fake_frames: list[bytes] = []
    for idx, fp in enumerate(fake_sample["frames"]):
        dst = renamed_fake_dir / f"clean_genuine_{idx}.png"
        shutil.copyfile(liv_dir / fp, dst)
        renamed_fake_frames.append(dst.read_bytes())

    res_gen_renamed = det.detect(
        DetectorInput(session_id="attack_session_name", video_frames=renamed_gen_frames)
    )
    res_fake_renamed = det.detect(
        DetectorInput(session_id="clean_session_name", video_frames=renamed_fake_frames)
    )

    assert res_gen_renamed.score == gen_sig.score
    assert res_gen_renamed.confidence == gen_sig.confidence
    assert res_gen_renamed.details == gen_sig.details

    assert res_fake_renamed.score == fake_sig.score
    assert res_fake_renamed.confidence == fake_sig.confidence
    assert res_fake_renamed.details == fake_sig.details

    # Empty / corrupt frame handling
    empty_res = det.detect(DetectorInput(session_id="empty_liv", video_frames=[b"not_an_image"]))
    assert empty_res.details["frame_count"] == 0
    assert 0.0 <= empty_res.score <= 1.0
    assert len(empty_res.reasons) >= 1


def test_document_forensics_detector_full_eval_and_discrepancies() -> None:
    doc_dir = SAMPLES_DIR / "documents"
    manifest = json.loads((doc_dir / "manifest.json").read_text(encoding="utf-8"))
    samples = manifest["samples"]

    clean_count = sum(1 for s in samples if int(s["label"]) == 0)
    tampered_count = sum(1 for s in samples if int(s["label"]) == 1)
    assert clean_count >= 30
    assert tampered_count >= 30
    assert len(samples) >= 60

    det = DocumentForensicsDetector(models_dir=DEFAULT_MODELS_DIR)

    y_true: list[int] = []
    scores: list[float] = []
    by_type: dict[str, list[SignalResult]] = {}

    for s in samples:
        doc_bytes = (doc_dir / s["doc_path"]).read_bytes()
        selfie_bytes = (doc_dir / s["selfie_path"]).read_bytes()
        sig = det.detect(
            DetectorInput(
                session_id=s["sample_id"],
                selfie_bytes=selfie_bytes,
                id_image_bytes=doc_bytes,
                form_data={
                    "applicant_name": s["name"],
                    "dob": s["dob"],
                    "id_number": s["id_number"],
                    "id_type": s["id_type"],
                },
            )
        )

        assert 0.0 <= sig.score <= 1.0
        assert 0.0 <= sig.confidence <= 1.0
        assert "ela_heatmap_b64" in sig.artifacts and len(sig.artifacts["ela_heatmap_b64"]) > 100
        png_bytes = base64.b64decode(sig.artifacts["ela_heatmap_b64"])
        assert png_bytes.startswith(b"\x89PNG")

        y_true.append(int(s["label"]))
        scores.append(sig.score)
        by_type.setdefault(s["tamper_type"], []).append(sig)

    clean_mean = float(np.mean([r.score for r in by_type["clean"]]))
    for clean_res in by_type["clean"]:
        assert clean_res.details["id_format_valid"] is True
        assert clean_res.details["dob_match"] is True
        assert clean_res.details["id_num_match"] is True
        assert clean_res.details["discrepancies"] == []

    # Verify each tamper category is caught cleanly
    assert all(r.details["id_format_valid"] is False for r in by_type["bad_checksum"])
    assert all(len(r.details["discrepancies"]) >= 1 for r in by_type["bad_checksum"])

    assert all(r.details["exif_software"] is not None for r in by_type["exif_tampered"])
    assert all(r.details["exif_anomaly_score"] >= 0.80 for r in by_type["exif_tampered"])

    assert float(np.mean([r.details["ai_generated_doc_score"] for r in by_type["ai_generated"]])) > float(
        np.mean([r.details["ai_generated_doc_score"] for r in by_type["clean"]])
    )

    edited_discrepancies = " | ".join(
        " | ".join(r.details["discrepancies"]) for r in by_type["edited_text"]
    )
    assert "DOB differs" in edited_discrepancies
    assert "% match" in edited_discrepancies
    assert float(np.mean([r.details["doc_tamper_score"] for r in by_type["edited_text"]])) > float(
        np.mean([r.details["doc_tamper_score"] for r in by_type["clean"]])
    )

    # Check overall separation on document-level tamper types (clean vs document-tampered excluding pure photo-swap)
    doc_y: list[int] = []
    doc_scores: list[float] = []
    for ttype, res_list in by_type.items():
        if ttype == "swapped_photo":
            continue
        lbl = 0 if ttype == "clean" else 1
        for r in res_list:
            doc_y.append(lbl)
            doc_scores.append(r.score)
    doc_auc = float(roc_auc_score(doc_y, doc_scores))
    assert doc_auc >= 0.85, f"Expected document-forensics AUC >= 0.85, got {doc_auc:.4f}"
    assert float(np.mean([r.score for r in by_type["edited_text"]])) > clean_mean
    assert float(np.mean([r.score for r in by_type["bad_checksum"]])) > clean_mean
    assert float(np.mean([r.score for r in by_type["exif_tampered"]])) > clean_mean

    # Explicit ID validation helpers & discrepancy strings
    assert validate_aadhaar_verhoeff("625652906030") is True
    assert validate_aadhaar_verhoeff("625652906031") is False
    assert validate_pan_number("JFZAL7988U") is True
    assert validate_pan_number("MOCK12345X") is False

    # Force explicit DOB + name discrepancy on demo_genuine ID card
    demo_gen = SAMPLES_DIR / "demos" / "demo_genuine"
    mismatch_sig = det.detect(
        DetectorInput(
            session_id="doc_explicit_mismatch",
            id_image_bytes=(demo_gen / "id_card.jpg").read_bytes(),
            form_data={
                "applicant_name": "Zubin Roy",
                "dob": "1980-01-01",
                "id_type": "pan",
                "id_number": "JFZAL7988U",
            },
        )
    )
    disc_text = " | ".join(mismatch_sig.details["discrepancies"])
    assert "DOB differs" in disc_text
    assert "name " in disc_text and "% match" in disc_text


def test_face_match_detector_separates_same_vs_different_person() -> None:
    doc_dir = SAMPLES_DIR / "documents"
    manifest = json.loads((doc_dir / "manifest.json").read_text(encoding="utf-8"))
    samples = manifest["samples"]

    det = FaceMatchDetector(models_dir=DEFAULT_MODELS_DIR)

    clean_samples = [s for s in samples if s["tamper_type"] == "clean"]
    swapped_samples = [s for s in samples if s["tamper_type"] == "swapped_photo"]
    assert len(clean_samples) >= 10
    assert len(swapped_samples) >= 6

    same_sims: list[float] = []
    diff_sims: list[float] = []

    for s in clean_samples[:12]:
        res = det.detect(
            DetectorInput(
                session_id=f"same_{s['sample_id']}",
                selfie_bytes=(doc_dir / s["selfie_path"]).read_bytes(),
                id_image_bytes=(doc_dir / s["doc_path"]).read_bytes(),
            )
        )
        assert 0.0 <= res.score <= 1.0
        same_sims.append(float(res.details["face_similarity"]))

    # Different-person pairs: swapped_photo samples + cross-paired personas
    for s in swapped_samples:
        res = det.detect(
            DetectorInput(
                session_id=f"swap_{s['sample_id']}",
                selfie_bytes=(doc_dir / s["selfie_path"]).read_bytes(),
                id_image_bytes=(doc_dir / s["doc_path"]).read_bytes(),
            )
        )
        assert 0.0 <= res.score <= 1.0
        diff_sims.append(float(res.details["face_similarity"]))

    for idx in range(6):
        s_a = clean_samples[idx]
        s_b = clean_samples[(idx + 5) % len(clean_samples)]
        res = det.detect(
            DetectorInput(
                session_id=f"cross_{idx}",
                selfie_bytes=(doc_dir / s_a["selfie_path"]).read_bytes(),
                id_image_bytes=(doc_dir / s_b["doc_path"]).read_bytes(),
            )
        )
        diff_sims.append(float(res.details["face_similarity"]))

    mean_same = float(np.mean(same_sims))
    mean_diff = float(np.mean(diff_sims))
    assert mean_same > mean_diff + 0.15, (
        f"Expected same-person similarity ({mean_same:.3f}) > diff-person ({mean_diff:.3f}) + 0.15"
    )
    y_true = [0] * len(same_sims) + [1] * len(diff_sims)
    y_score = [1.0 - s for s in same_sims] + [1.0 - s for s in diff_sims]
    auc = float(roc_auc_score(y_true, y_score))
    assert auc >= 0.85, f"Expected FaceMatchDetector AUC >= 0.85, got {auc:.4f}"


def test_missing_models_dir_heuristic_mode_and_face_match_separation(tmp_path: Path) -> None:
    missing_dir = tmp_path / "nonexistent_models"
    reg = get_default_registry(models_dir=missing_dir)
    assert reg.overall_mode() == DetectorMode.HEURISTIC_ONLY
    report = reg.health_report()
    assert report["overall_mode"] == DetectorMode.HEURISTIC_ONLY.value
    assert report["vision_models_present"] is False

    doc_dir = SAMPLES_DIR / "documents"
    manifest = json.loads((doc_dir / "manifest.json").read_text(encoding="utf-8"))
    samples = manifest["samples"]
    clean_samples = [s for s in samples if s["tamper_type"] == "clean"]
    swapped_samples = [s for s in samples if s["tamper_type"] == "swapped_photo"]

    det = FaceMatchDetector(models_dir=missing_dir)
    assert det.mode == DetectorMode.HEURISTIC_ONLY

    same_sims: list[float] = []
    diff_sims: list[float] = []

    for s in clean_samples[:12]:
        res = det.detect(
            DetectorInput(
                session_id=f"heur_same_{s['sample_id']}",
                selfie_bytes=(doc_dir / s["selfie_path"]).read_bytes(),
                id_image_bytes=(doc_dir / s["doc_path"]).read_bytes(),
            )
        )
        assert res.detector_mode == DetectorMode.HEURISTIC_ONLY
        assert res.details["embedding_backend"] == "heuristic"
        same_sims.append(float(res.details["face_similarity"]))

    for s in swapped_samples:
        res = det.detect(
            DetectorInput(
                session_id=f"heur_swap_{s['sample_id']}",
                selfie_bytes=(doc_dir / s["selfie_path"]).read_bytes(),
                id_image_bytes=(doc_dir / s["doc_path"]).read_bytes(),
            )
        )
        diff_sims.append(float(res.details["face_similarity"]))

    for idx in range(6):
        s_a = clean_samples[idx]
        s_b = clean_samples[(idx + 5) % len(clean_samples)]
        res = det.detect(
            DetectorInput(
                session_id=f"heur_cross_{idx}",
                selfie_bytes=(doc_dir / s_a["selfie_path"]).read_bytes(),
                id_image_bytes=(doc_dir / s_b["doc_path"]).read_bytes(),
            )
        )
        diff_sims.append(float(res.details["face_similarity"]))

    mean_same = float(np.mean(same_sims))
    mean_diff = float(np.mean(diff_sims))
    assert mean_same > mean_diff + 0.15, (
        f"Expected heuristic same-person ({mean_same:.3f}) > diff-person ({mean_diff:.3f}) + 0.15"
    )
    y_true = [0] * len(same_sims) + [1] * len(diff_sims)
    y_score = [1.0 - s for s in same_sims] + [1.0 - s for s in diff_sims]
    assert float(roc_auc_score(y_true, y_score)) >= 0.85


def test_blank_400x250_and_1x1_pngs_fail_safe_on_doc_and_face_detectors() -> None:
    ok_400, buf_400 = cv2.imencode(".png", np.full((250, 400, 3), 255, dtype=np.uint8))
    ok_1x1, buf_1x1 = cv2.imencode(".png", np.full((1, 1, 3), 255, dtype=np.uint8))
    assert ok_400 and ok_1x1
    blank_400x250 = buf_400.tobytes()
    blank_1x1 = buf_1x1.tobytes()

    doc_det = DocumentForensicsDetector(models_dir=DEFAULT_MODELS_DIR)
    face_det = FaceMatchDetector(models_dir=DEFAULT_MODELS_DIR)
    demo_selfie = (SAMPLES_DIR / "demos" / "demo_genuine" / "selfie.png").read_bytes()

    for label, img_bytes in [("blank_400x250", blank_400x250), ("blank_1x1", blank_1x1)]:
        doc_res = doc_det.detect(
            DetectorInput(
                session_id=f"doc_{label}",
                id_image_bytes=img_bytes,
                form_data={
                    "applicant_name": "Kavya Agarwal",
                    "dob": "1999-06-05",
                    "id_type": "aadhaar",
                    "id_number": "258527722171",
                },
            )
        )
        assert doc_res.details["ocr_line_count"] == 0
        assert doc_res.details["name_match_score"] == 0.0
        assert doc_res.details["dob_match"] is False
        assert doc_res.details["id_num_match"] is False
        assert doc_res.details["doc_tamper_score"] >= 0.55
        assert doc_res.confidence <= 0.45
        assert "No readable OCR text extracted from ID image" in doc_res.details["discrepancies"]

        face_both = face_det.detect(
            DetectorInput(
                session_id=f"face_both_{label}",
                selfie_bytes=img_bytes,
                id_image_bytes=img_bytes,
            )
        )
        assert face_both.details["selfie_face_detected"] is False
        assert face_both.details["id_face_detected"] is False
        assert face_both.details["face_similarity"] <= 0.40
        assert face_both.confidence <= 0.35

        face_one = face_det.detect(
            DetectorInput(
                session_id=f"face_one_{label}",
                selfie_bytes=demo_selfie,
                id_image_bytes=img_bytes,
            )
        )
        assert face_one.details["id_face_detected"] is False
        assert face_one.details["face_similarity"] <= 0.40
        assert face_one.confidence <= 0.45
