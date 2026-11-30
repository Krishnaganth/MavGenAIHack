"""Real evaluation metrics engine for SentinelKYC (R4/R5).

Computes AUC, precision, recall, false-reject rate, accuracy, and confusion
matrices directly from live detector + LinkAnalyzer + FusionModel predictions on
the generated labeled evaluation sets and unseen held-out splits.
"""

from __future__ import annotations

import json
import random
from pathlib import Path
from typing import Any, Optional

import numpy as np

try:
    from sklearn.metrics import (
        accuracy_score,
        confusion_matrix,
        precision_score,
        recall_score,
        roc_auc_score,
    )
    from sklearn.model_selection import train_test_split
except ImportError:  # pragma: no cover - slim runtime fallback
    accuracy_score = confusion_matrix = precision_score = recall_score = roc_auc_score = None  # type: ignore[assignment]
    train_test_split = None  # type: ignore[assignment]

from app.contracts.detector_interface import DetectorInput
from app.contracts.schemas import EvalMetricsSnapshot, ProductType, utc_now
from app.decision.attribution import feature_vector_to_array
from app.decision.fusion import (
    DEFAULT_CHAMPION_PATH,
    PROJECT_ROOT,
    SEED,
    FusionModel,
    _extract_application_graph_features,
    _extract_document_features,
    _extract_liveness_features,
    build_feature_vector,
)
from app.detectors.registry import DEFAULT_MODELS_DIR, DetectorRegistry, get_default_registry


def compute_classification_metrics(
    y_true: list[int] | np.ndarray,
    y_prob: list[float] | np.ndarray,
    *,
    threshold: float = 0.5,
) -> dict[str, Any]:
    """Compute real AUC, precision, recall, FRR, accuracy, and confusion matrix."""
    yt = np.asarray(y_true, dtype=int)
    yp = np.asarray(y_prob, dtype=np.float64)
    y_pred = (yp >= threshold).astype(int)

    auc = float(roc_auc_score(yt, yp)) if len(np.unique(yt)) >= 2 else 0.5
    prec = float(precision_score(yt, y_pred, zero_division=0))
    rec = float(recall_score(yt, y_pred, zero_division=0))
    acc = float(accuracy_score(yt, y_pred))
    cm = confusion_matrix(yt, y_pred, labels=[0, 1])
    tn, fp, fn, tp = [int(v) for v in cm.ravel()]
    frr = float(fp / max(1, fp + tn))

    return {
        "auc": round(auc, 4),
        "precision": round(prec, 4),
        "recall": round(rec, 4),
        "false_reject_rate": round(frr, 4),
        "accuracy": round(acc, 4),
        "confusion_matrix": [[tn, fp], [fn, tp]],
        "sample_count": int(len(yt)),
    }


def evaluate_liveness_set(
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
    fusion_model: Optional[FusionModel] = None,
    threshold: float = 0.5,
) -> dict[str, Any]:
    """Evaluate LivenessDetector + FusionModel on the 40+40 labeled liveness set."""
    reg = registry if registry is not None else get_default_registry()
    fm = fusion_model if fusion_model is not None else FusionModel()
    liv_dir = Path(samples_dir) / "liveness"
    manifest = json.loads((liv_dir / "manifest.json").read_text(encoding="utf-8"))
    det = reg.get("liveness_deepfake_v1")

    y_true: list[int] = []
    det_scores: list[float] = []
    fusion_probs: list[float] = []
    subtype_probs: dict[str, list[float]] = {}
    base_arr = fm.baseline_vector.copy()

    for s in manifest["samples"]:
        frames = [(liv_dir / fp).read_bytes() for fp in s["frames"]]
        sig = det.detect(DetectorInput(session_id=s["sample_id"], video_frames=frames))
        fv = build_feature_vector(
            session_id=s["sample_id"],
            product_type=ProductType.SAVINGS_ACCOUNT,
            signals=[sig],
            lighting_segment=s.get("lighting_segment", "normal"),
        )
        arr = base_arr.copy()
        arr[:7] = feature_vector_to_array(fv)[:7]
        p_fraud = float(fm.predict_proba_batch(arr.reshape(1, -1))[0])

        lbl = int(s["label"])
        y_true.append(lbl)
        det_scores.append(float(sig.score))
        fusion_probs.append(p_fraud)
        subtype_probs.setdefault(s["subtype"], []).append(p_fraud)

    metrics = compute_classification_metrics(y_true, fusion_probs, threshold=threshold)
    det_metrics = compute_classification_metrics(y_true, det_scores, threshold=0.5)
    metrics["detector_raw_auc"] = det_metrics["auc"]
    metrics["subtype_mean_p_fraud"] = {
        k: round(float(np.mean(v)), 4) for k, v in sorted(subtype_probs.items())
    }
    return metrics


def evaluate_documents_set(
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
    fusion_model: Optional[FusionModel] = None,
    threshold: float = 0.5,
) -> dict[str, Any]:
    """Evaluate DocumentForensicsDetector + FaceMatchDetector + FusionModel on 30+30 docs."""
    reg = registry if registry is not None else get_default_registry()
    fm = fusion_model if fusion_model is not None else FusionModel()
    doc_dir = Path(samples_dir) / "documents"
    manifest = json.loads((doc_dir / "manifest.json").read_text(encoding="utf-8"))
    doc_det = reg.get("document_forensics_v1")
    face_det = reg.get("face_match_v1")

    y_true: list[int] = []
    det_scores: list[float] = []
    fusion_probs: list[float] = []
    tamper_probs: dict[str, list[float]] = {}
    base_arr = fm.baseline_vector.copy()

    for s in manifest["samples"]:
        doc_bytes = (doc_dir / s["doc_path"]).read_bytes()
        selfie_bytes = (doc_dir / s["selfie_path"]).read_bytes()
        payload = DetectorInput(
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
        s_doc = doc_det.detect(payload)
        s_face = face_det.detect(payload)
        fv = build_feature_vector(
            session_id=s["sample_id"],
            product_type=ProductType.SAVINGS_ACCOUNT,
            signals=[s_doc, s_face],
        )
        arr = base_arr.copy()
        arr[7:16] = feature_vector_to_array(fv)[7:16]
        p_fraud = float(fm.predict_proba_batch(arr.reshape(1, -1))[0])

        lbl = int(s["label"])
        y_true.append(lbl)
        det_scores.append(max(float(s_doc.score), float(s_face.score)))
        fusion_probs.append(p_fraud)
        tamper_probs.setdefault(s["tamper_type"], []).append(p_fraud)

    metrics = compute_classification_metrics(y_true, fusion_probs, threshold=threshold)
    det_metrics = compute_classification_metrics(y_true, det_scores, threshold=0.45)
    metrics["detector_raw_auc"] = det_metrics["auc"]
    metrics["tamper_type_mean_p_fraud"] = {
        k: round(float(np.mean(v)), 4) for k, v in sorted(tamper_probs.items())
    }
    return metrics


def _compute_heldout_from_extracted(
    *,
    X_liv: np.ndarray,
    y_liv: np.ndarray,
    X_doc: np.ndarray,
    y_doc: np.ndarray,
    X_app: np.ndarray,
    y_app: np.ndarray,
    app_metas: list[dict[str, Any]],
    fm: FusionModel,
    threshold: float = 0.5,
) -> dict[str, Any]:
    rng = random.Random(SEED)
    _, te_liv = train_test_split(np.arange(len(y_liv)), test_size=0.30, stratify=y_liv, random_state=SEED)
    _, te_doc = train_test_split(np.arange(len(y_doc)), test_size=0.30, stratify=y_doc, random_state=SEED)
    _, te_app = train_test_split(np.arange(len(y_app)), test_size=0.30, stratify=y_app, random_state=SEED)

    liv_gen_te = [X_liv[i][:7] for i in te_liv if y_liv[i] == 0]
    liv_fake_te = [X_liv[i][:7] for i in te_liv if y_liv[i] == 1]
    doc_clean_te = [X_doc[i][7:16] for i in te_doc if y_doc[i] == 0]
    doc_tamp_te = [X_doc[i][7:16] for i in te_doc if y_doc[i] == 1]

    X_liv_ho = []
    for i in te_liv:
        r = X_liv[i].copy()
        r[7:16] = rng.choice(doc_clean_te)
        X_liv_ho.append(r)
    y_liv_ho = y_liv[te_liv]
    p_liv_ho = fm.predict_proba_batch(np.vstack(X_liv_ho))

    X_doc_ho = []
    for i in te_doc:
        r = X_doc[i].copy()
        r[:7] = rng.choice(liv_gen_te)
        X_doc_ho.append(r)
    y_doc_ho = y_doc[te_doc]
    p_doc_ho = fm.predict_proba_batch(np.vstack(X_doc_ho))

    X_app_ho = []
    y_app_ho = []
    for i in te_app:
        r = X_app[i].copy()
        lbl = int(y_app[i])
        meta = app_metas[i]
        if lbl == 0 or meta["is_ring_member"]:
            r[:7] = rng.choice(liv_gen_te)
            r[7:16] = rng.choice(doc_clean_te)
        else:
            if rng.random() < 0.5:
                r[:7] = rng.choice(liv_fake_te)
                r[7:16] = rng.choice(doc_clean_te)
            else:
                r[:7] = rng.choice(liv_gen_te)
                r[7:16] = rng.choice(doc_tamp_te)
        X_app_ho.append(r)
        y_app_ho.append(lbl)
    y_app_ho_arr = np.asarray(y_app_ho, dtype=int)
    p_app_ho = fm.predict_proba_batch(np.vstack(X_app_ho))

    y_comb = np.concatenate([y_liv_ho, y_doc_ho, y_app_ho_arr])
    p_comb = np.concatenate([p_liv_ho, p_doc_ho, p_app_ho])

    return {
        "liveness_heldout": compute_classification_metrics(y_liv_ho, p_liv_ho, threshold=threshold),
        "documents_heldout": compute_classification_metrics(y_doc_ho, p_doc_ho, threshold=threshold),
        "applications_heldout": compute_classification_metrics(y_app_ho_arr, p_app_ho, threshold=threshold),
        "combined_heldout": compute_classification_metrics(y_comb, p_comb, threshold=threshold),
    }


def evaluate_heldout_splits(
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
    fusion_model: Optional[FusionModel] = None,
    threshold: float = 0.5,
) -> dict[str, Any]:
    """Evaluate FusionModel on the unseen 30% stratified held-out splits."""
    reg = registry if registry is not None else get_default_registry()
    fm = fusion_model if fusion_model is not None else FusionModel()
    X_liv, y_liv, _ = _extract_liveness_features(Path(samples_dir), reg)
    X_doc, y_doc, _ = _extract_document_features(Path(samples_dir), reg)
    X_app, y_app, app_metas = _extract_application_graph_features(Path(samples_dir))
    return _compute_heldout_from_extracted(
        X_liv=X_liv,
        y_liv=y_liv,
        X_doc=X_doc,
        y_doc=y_doc,
        X_app=X_app,
        y_app=y_app,
        app_metas=app_metas,
        fm=fm,
        threshold=threshold,
    )


def evaluate_all(
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    models_dir: Path = DEFAULT_MODELS_DIR,
    champion_path: Path = DEFAULT_CHAMPION_PATH,
    threshold: float = 0.5,
) -> dict[str, Any]:
    """Run single-pass real evaluation across liveness (40+40), documents (30+30), and held-out splits."""
    sdir = Path(samples_dir)
    reg = get_default_registry(models_dir=models_dir)
    fm = FusionModel(model_path=champion_path, models_dir=models_dir)

    X_liv, y_liv, liv_metas = _extract_liveness_features(sdir, reg)
    X_doc, y_doc, doc_metas = _extract_document_features(sdir, reg)
    X_app, y_app, app_metas = _extract_application_graph_features(sdir)

    # Full liveness set (40+40) scored via FusionModel over clean baseline context
    base = fm.baseline_vector.copy()
    X_liv_eval = np.tile(base, (len(y_liv), 1))
    X_liv_eval[:, :7] = X_liv[:, :7]
    p_liv_full = fm.predict_proba_batch(X_liv_eval)
    liv_full = compute_classification_metrics(y_liv, p_liv_full, threshold=threshold)
    liv_subtypes: dict[str, list[float]] = {}
    for m, p in zip(liv_metas, p_liv_full):
        liv_subtypes.setdefault(m["subtype"], []).append(float(p))
    liv_full["subtype_mean_p_fraud"] = {
        k: round(float(np.mean(v)), 4) for k, v in sorted(liv_subtypes.items())
    }

    # Full documents set (30+30) scored via FusionModel over clean baseline context
    X_doc_eval = np.tile(base, (len(y_doc), 1))
    X_doc_eval[:, 7:16] = X_doc[:, 7:16]
    p_doc_full = fm.predict_proba_batch(X_doc_eval)
    doc_full = compute_classification_metrics(y_doc, p_doc_full, threshold=threshold)
    doc_tampers: dict[str, list[float]] = {}
    for m, p in zip(doc_metas, p_doc_full):
        doc_tampers.setdefault(m["tamper_type"], []).append(float(p))
    doc_full["tamper_type_mean_p_fraud"] = {
        k: round(float(np.mean(v)), 4) for k, v in sorted(doc_tampers.items())
    }

    heldout = _compute_heldout_from_extracted(
        X_liv=X_liv,
        y_liv=y_liv,
        X_doc=X_doc,
        y_doc=y_doc,
        X_app=X_app,
        y_app=y_app,
        app_metas=app_metas,
        fm=fm,
        threshold=threshold,
    )

    comb = heldout["combined_heldout"]
    snapshot = EvalMetricsSnapshot(
        model_version=fm.model_version,
        auc=comb["auc"],
        precision=comb["precision"],
        recall=comb["recall"],
        false_reject_rate=comb["false_reject_rate"],
        accuracy=comb["accuracy"],
        eval_sample_count=comb["sample_count"],
        evaluated_at=utc_now(),
    )

    return {
        "model_version": fm.model_version,
        "detector_mode": reg.overall_mode().value,
        "liveness": liv_full,
        "documents": doc_full,
        "heldout": heldout,
        "snapshot": snapshot.model_dump(mode="json"),
    }


def main() -> int:
    res = evaluate_all()
    print(json.dumps(res, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
