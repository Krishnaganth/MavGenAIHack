"""R2 ID Photo vs Selfie Face Similarity Detector."""

from __future__ import annotations

import time
from pathlib import Path
from typing import Any, Optional

import numpy as np

from app.contracts.detector_interface import BaseDetector, DetectorInput
from app.contracts.schemas import DetectorCategory, DetectorMode, SignalResult
from app.detectors.registry import (
    DEFAULT_MODELS_DIR,
    HAS_CV2,
    align_face_112,
    bgr_to_gray,
    cv2,
    decode_frames_from_payload,
    decode_image_bytes,
    detect_primary_face,
    is_onnxruntime_available,
    resize_image,
    sobel_gradients,
)


def _l2_normalize(vec: np.ndarray) -> np.ndarray:
    v = vec.astype(np.float64).reshape(-1)
    norm = float(np.linalg.norm(v))
    if norm < 1e-12:
        return v
    return v / norm


def _compute_lbp_grid_hist(gray64: np.ndarray, grid: int = 4) -> np.ndarray:
    """Compute spatial 8-neighbor binary pattern histograms over a 64x64 face chip."""
    img = gray64.astype(np.int16)
    center = img[1:-1, 1:-1]
    code = np.zeros_like(center, dtype=np.uint8)
    offsets = [
        (-1, -1, 7),
        (-1, 0, 6),
        (-1, 1, 5),
        (0, 1, 4),
        (1, 1, 3),
        (1, 0, 2),
        (1, -1, 1),
        (0, -1, 0),
    ]
    h, w = center.shape
    for dy, dx, bit in offsets:
        neigh = img[1 + dy : 1 + dy + h, 1 + dx : 1 + dx + w]
        code |= ((neigh >= center).astype(np.uint8) << bit)

    cell_h = h // grid
    cell_w = w // grid
    parts: list[np.ndarray] = []
    for r in range(grid):
        for c in range(grid):
            patch = code[r * cell_h : (r + 1) * cell_h, c * cell_w : (c + 1) * cell_w]
            hist, _ = np.histogram(patch, bins=32, range=(0, 256))
            parts.append(hist.astype(np.float64))
    return _l2_normalize(np.concatenate(parts))


def _compute_spatial_hog(gray64: np.ndarray, grid: int = 8, bins: int = 9) -> np.ndarray:
    """Fast pure-NumPy/OpenCV spatial HOG descriptor over a 64x64 face chip."""
    g = gray64.astype(np.float32)
    gx, gy = sobel_gradients(g)
    mag = np.hypot(gx, gy)
    ang = np.mod(np.degrees(np.arctan2(gy, gx)), 180.0)
    bin_idx = np.clip((ang / (180.0 / bins)).astype(np.int32), 0, bins - 1)

    h, w = g.shape
    ch, cw = h // grid, w // grid
    parts: list[np.ndarray] = []
    for r in range(grid):
        for c in range(grid):
            m_cell = mag[r * ch : (r + 1) * ch, c * cw : (c + 1) * cw].reshape(-1)
            b_cell = bin_idx[r * ch : (r + 1) * ch, c * cw : (c + 1) * cw].reshape(-1)
            hist = np.bincount(b_cell, weights=m_cell, minlength=bins).astype(np.float64)
            parts.append(hist)
    return _l2_normalize(np.concatenate(parts))


def _equalize_hist(gray: np.ndarray) -> np.ndarray:
    if HAS_CV2:
        return cv2.equalizeHist(gray)
    hist, _ = np.histogram(gray.flatten(), 256, [0, 256])
    cdf = hist.cumsum()
    cdf_m = np.ma.masked_equal(cdf, 0)
    denom = max(1, int(cdf_m.max() - cdf_m.min()))
    cdf_scaled = (cdf_m - cdf_m.min()) * 255.0 / denom
    lut = np.ma.filled(cdf_scaled, 0).astype(np.uint8)
    return lut[gray]


def _heuristic_face_descriptor(face112: np.ndarray) -> np.ndarray:
    """Multi-scale HOG + spatial LBP + Lab chromatic + intensity structure descriptor."""
    face64 = resize_image(face112, (64, 64))
    gray64 = bgr_to_gray(face64)
    gray64_eq = _equalize_hist(gray64)

    hog_fine = _compute_spatial_hog(gray64_eq, grid=8, bins=9)
    hog_coarse = _compute_spatial_hog(gray64_eq, grid=4, bins=9)
    hog_feat = _l2_normalize(np.concatenate([hog_fine * 0.65, hog_coarse * 0.35]))
    lbp_feat = _compute_lbp_grid_hist(gray64_eq, grid=4)

    # Zero-mean structural intensity & Lab chromatic map (16x16)
    small16 = resize_image(face64, (16, 16))
    if HAS_CV2:
        lab16 = cv2.cvtColor(small16, cv2.COLOR_BGR2LAB).astype(np.float64)
        l_chan = lab16[:, :, 0].reshape(-1)
        a_chan = lab16[:, :, 1].reshape(-1) - 128.0
        b_chan = lab16[:, :, 2].reshape(-1) - 128.0
    else:
        s_f = small16.astype(np.float64)
        b_c, g_c, r_c = s_f[:, :, 0], s_f[:, :, 1], s_f[:, :, 2]
        l_chan = (0.114 * b_c + 0.587 * g_c + 0.299 * r_c).reshape(-1)
        a_chan = ((r_c - g_c) * 0.5).reshape(-1)
        b_chan = ((0.5 * (r_c + g_c) - b_c) * 0.5).reshape(-1)
    l_chan = l_chan - np.mean(l_chan)
    struct_feat = _l2_normalize(np.concatenate([l_chan * 0.5, a_chan, b_chan]))

    combined = np.concatenate([hog_feat * 0.40, lbp_feat * 0.25, struct_feat * 0.35])
    return _l2_normalize(combined)


class FaceMatchDetector(BaseDetector):
    """Compares ID document portrait against applicant selfie/video frame."""

    name: str = "face_match_v1"
    category: DetectorCategory = DetectorCategory.CROSS_CHECK
    version: str = "1.0.0"

    def __init__(self, models_dir: Path = DEFAULT_MODELS_DIR) -> None:
        self.models_dir = Path(models_dir)
        self._yunet_path = self.models_dir / "face_detection_yunet_2023mar.onnx"
        self._mbf_path = self.models_dir / "w600k_mbf.onnx"
        self._ort_session: Any = None
        self._cv_net: Any = None
        self._embed_backend: str = "heuristic"
        self._init_embedder()

    def _init_embedder(self) -> None:
        if not self._mbf_path.exists() or self._mbf_path.stat().st_size == 0:
            self._embed_backend = "heuristic"
            return

        if is_onnxruntime_available():
            try:
                import onnxruntime as ort  # noqa: WPS433

                self._ort_session = ort.InferenceSession(
                    str(self._mbf_path), providers=["CPUExecutionProvider"]
                )
                self._embed_backend = "mobilefacenet_onnxruntime"
                return
            except Exception:  # noqa: BLE001
                self._ort_session = None

        if HAS_CV2:
            try:
                net = cv2.dnn.readNetFromONNX(str(self._mbf_path))
                if not net.empty():
                    self._cv_net = net
                    self._embed_backend = "mobilefacenet_cv2_dnn"
                    return
            except Exception:  # noqa: BLE001
                self._cv_net = None

        self._embed_backend = "heuristic"

    @property
    def mode(self) -> DetectorMode:
        if self._embed_backend.startswith("mobilefacenet"):
            return DetectorMode.PRETRAINED_HEURISTIC
        return DetectorMode.HEURISTIC_ONLY

    def _extract_embedding(self, face112: np.ndarray) -> tuple[np.ndarray, str]:
        if self._embed_backend != "heuristic":
            rgb = face112[:, :, ::-1].astype(np.float32)
            blob = (rgb - 127.5) / 128.0
            blob = np.transpose(blob, (2, 0, 1))[None, ...]  # NCHW
            try:
                if self._ort_session is not None:
                    inp_name = self._ort_session.get_inputs()[0].name
                    emb = self._ort_session.run(None, {inp_name: blob})[0]
                    return _l2_normalize(np.asarray(emb)), self._embed_backend
                if self._cv_net is not None:
                    self._cv_net.setInput(blob)
                    emb = self._cv_net.forward()
                    return _l2_normalize(np.asarray(emb)), self._embed_backend
            except Exception:  # noqa: BLE001
                pass
        return _heuristic_face_descriptor(face112), "heuristic"

    @staticmethod
    def _calibrate_similarity(raw_cos: float, used_backend: str) -> float:
        if used_backend.startswith("mobilefacenet"):
            # Calibrated piecewise linear mapping for MobileFaceNet (w600k_mbf.onnx):
            # maps [0.10, 0.70] -> [0.00, 0.35] and [0.70, 0.90] -> [0.35, 1.00]
            # so genuine pairs (~0.86-0.90) score >= 0.85 while swapped pairs (~0.73-0.82) separate cleanly.
            if raw_cos >= 0.70:
                return float(np.clip(0.35 + 0.65 * (raw_cos - 0.70) / 0.20, 0.35, 1.0))
            return float(np.clip(0.35 * (raw_cos - 0.10) / 0.60, 0.0, 0.35))
        # Calibrated piecewise linear mapping for heuristic HOG+LBP+Lab descriptor:
        # maps [0.40, 0.65] -> [0.00, 0.40] and [0.65, 0.90] -> [0.40, 1.00]
        if raw_cos >= 0.65:
            return float(np.clip(0.40 + 0.60 * (raw_cos - 0.65) / 0.25, 0.40, 1.0))
        return float(np.clip(0.40 * (raw_cos - 0.40) / 0.25, 0.0, 0.40))

    @staticmethod
    def _decode_selfie_frames(payload: DetectorInput, max_frames: int = 5) -> list[np.ndarray]:
        """Prioritize explicit selfie_bytes as primary image; fall back to video_frames only if absent/unreadable."""
        if payload.selfie_bytes:
            primary_img = decode_image_bytes(payload.selfie_bytes)
            if primary_img is not None:
                return [primary_img]
            # Handle video container passed directly in selfie_bytes
            selfie_only = DetectorInput(
                session_id=payload.session_id,
                selfie_bytes=payload.selfie_bytes,
            )
            video_selfie = decode_frames_from_payload(selfie_only, max_frames=max_frames)
            if video_selfie:
                return video_selfie

        if payload.video_frames:
            video_only = DetectorInput(
                session_id=payload.session_id,
                video_frames=payload.video_frames,
            )
            return decode_frames_from_payload(video_only, max_frames=max_frames)

        return []

    def detect(self, payload: DetectorInput) -> SignalResult:
        t0 = time.perf_counter()
        selfie_frames = self._decode_selfie_frames(payload, max_frames=5)
        id_img = decode_image_bytes(payload.id_image_bytes)

        if not selfie_frames or id_img is None:
            latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
            missing = []
            if not selfie_frames:
                missing.append("selfie")
            if id_img is None:
                missing.append("id_image")
            return SignalResult(
                detector_name=self.name,
                category=self.category,
                score=0.5,
                confidence=0.2,
                reasons=[f"Missing {' and '.join(missing)} for face comparison"],
                details={
                    "face_similarity": 0.5,
                    "raw_cosine_similarity": 0.0,
                    "selfie_face_detected": False,
                    "id_face_detected": False,
                    "embedding_backend": self._embed_backend,
                    "face_detector_backend": "none",
                },
                detector_mode=self.mode,
                latency_ms=latency_ms,
            )

        yunet_path = self._yunet_path if self._yunet_path.exists() else None

        # Detect face in ID card (portrait may be small, try upscaled if missed)
        id_bbox, id_lms, id_det_backend = detect_primary_face(id_img, yunet_path=yunet_path)
        id_for_align = id_img
        if id_bbox is None:
            if HAS_CV2:
                up = cv2.resize(id_img, None, fx=2.0, fy=2.0, interpolation=cv2.INTER_CUBIC)
            else:
                up = resize_image(id_img, (id_img.shape[1] * 2, id_img.shape[0] * 2))
            id_bbox, id_lms, id_det_backend = detect_primary_face(up, yunet_path=yunet_path)
            if id_bbox is not None:
                id_for_align = up

        id_aligned = align_face_112(id_for_align, id_bbox, id_lms)
        emb_id, used_backend_i = self._extract_embedding(id_aligned)

        # Evaluate candidate selfie frame(s): single primary image or up to 5 evenly spaced video frames
        detected_candidates: list[
            tuple[np.ndarray, Optional[tuple[int, int, int, int]], Optional[np.ndarray], str]
        ] = []
        for cand in selfie_frames:
            b, l, bk = detect_primary_face(cand, yunet_path=yunet_path)
            if b is not None:
                detected_candidates.append((cand, b, l, bk))

        if not detected_candidates:
            mid_frame = selfie_frames[len(selfie_frames) // 2]
            detected_candidates = [(mid_frame, None, None, "none")]

        evaluated: list[
            tuple[
                float,
                float,
                str,
                Optional[tuple[int, int, int, int]],
                str,
            ]
        ] = []
        for cand, b, l, bk in detected_candidates:
            aligned = align_face_112(cand, b, l)
            emb_s, used_backend_s = self._extract_embedding(aligned)
            if used_backend_s != used_backend_i:
                emb_s_cmp = _heuristic_face_descriptor(aligned)
                emb_id_cmp = _heuristic_face_descriptor(id_aligned)
                cand_backend = "heuristic"
            else:
                emb_s_cmp = emb_s
                emb_id_cmp = emb_id
                cand_backend = used_backend_s
            cand_cos = float(np.clip(np.dot(emb_s_cmp, emb_id_cmp), -1.0, 1.0))
            cand_sim = self._calibrate_similarity(cand_cos, cand_backend)
            evaluated.append((cand_sim, cand_cos, cand_backend, b, bk))

        # Rank by calibrated match quality so a mid-video blink frame never penalizes genuine applicants.
        # For multi-frame video, aggregate top-2 matches to avoid single-frame noise while ignoring blinks.
        evaluated.sort(key=lambda item: (item[0], item[1]), reverse=True)
        top_k = evaluated[:2] if len(evaluated) >= 2 else evaluated
        used_backend = top_k[0][2]
        selfie_bbox = top_k[0][3]
        selfie_det_backend = top_k[0][4]
        raw_cos = float(np.mean([item[1] for item in top_k]))
        face_similarity = self._calibrate_similarity(raw_cos, used_backend)

        selfie_face_detected = selfie_bbox is not None
        id_face_detected = id_bbox is not None
        missing_face = (not selfie_face_detected) or (not id_face_detected)
        if not selfie_face_detected and not id_face_detected:
            face_similarity = min(face_similarity, 0.25)
        elif missing_face:
            face_similarity = min(face_similarity, 0.40)

        mismatch_risk = float(np.clip(1.0 - face_similarity, 0.0, 1.0))

        reasons: list[str] = []
        if missing_face:
            reasons.append("Face not detected in selfie or ID portrait")
        if not selfie_face_detected:
            reasons.append("No face detected in selfie; used center crop fallback")
        if not id_face_detected:
            reasons.append("No face detected on ID card; used center crop fallback")
        if face_similarity < 0.45:
            reasons.append(f"ID portrait vs selfie face similarity low ({face_similarity:.2f})")
        elif face_similarity < 0.65:
            reasons.append(f"Borderline ID portrait vs selfie match ({face_similarity:.2f})")
        else:
            reasons.append(f"ID portrait matches selfie ({face_similarity:.2f} similarity)")

        confidence = 0.55
        if selfie_face_detected:
            confidence += 0.15
        if id_face_detected:
            confidence += 0.15
        if used_backend.startswith("mobilefacenet"):
            confidence += 0.10
        if not selfie_face_detected and not id_face_detected:
            confidence = min(confidence, 0.35)
        elif missing_face:
            confidence = min(confidence, 0.45)
        confidence = float(np.clip(confidence, 0.0, 0.96))

        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        return SignalResult(
            detector_name=self.name,
            category=self.category,
            score=round(mismatch_risk, 4),
            confidence=round(confidence, 4),
            reasons=reasons,
            details={
                "face_similarity": round(face_similarity, 4),
                "raw_cosine_similarity": round(raw_cos, 4),
                "selfie_face_detected": selfie_bbox is not None,
                "id_face_detected": id_bbox is not None,
                "embedding_backend": used_backend,
                "face_detector_backend": (
                    selfie_det_backend if selfie_bbox is not None else id_det_backend
                ),
            },
            detector_mode=self.mode,
            latency_ms=latency_ms,
        )
