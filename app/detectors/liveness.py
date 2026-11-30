"""R1 Liveness, Deepfake, and Screen-Replay Detector."""

from __future__ import annotations

import time
from pathlib import Path
from typing import Any, Optional

import numpy as np
from PIL import Image

from app.contracts.detector_interface import BaseDetector, DetectorInput
from app.contracts.schemas import DetectorCategory, DetectorMode, SignalResult
from app.detectors.registry import (
    DEFAULT_MODELS_DIR,
    HAS_CV2,
    _get_haar_cascade,
    bgr_to_gray,
    cv2,
    decode_frames_from_payload,
    detect_primary_face,
    is_onnxruntime_available,
    resize_image,
    sobel_gradients,
)


def _softmax(logits: np.ndarray) -> np.ndarray:
    x = logits.astype(np.float64)
    x = x - np.max(x)
    e = np.exp(x)
    return e / (np.sum(e) + 1e-12)


class LivenessDetector(BaseDetector):
    """Detects presentation attacks, screen replays, and deepfake face-swaps."""

    name: str = "liveness_deepfake_v1"
    category: DetectorCategory = DetectorCategory.LIVENESS
    version: str = "1.0.0"

    def __init__(self, models_dir: Path = DEFAULT_MODELS_DIR) -> None:
        self.models_dir = Path(models_dir)
        self._yunet_path = self.models_dir / "face_detection_yunet_2023mar.onnx"
        self._antispoof_path = self.models_dir / "minifasnet_v2.onnx"
        self._ort_session: Any = None
        self._cv_net: Any = None
        self._antispoof_backend: str = "none"
        self._init_antispoof_model()

    def _init_antispoof_model(self) -> None:
        if not self._antispoof_path.exists() or self._antispoof_path.stat().st_size == 0:
            self._antispoof_backend = "none"
            return

        if is_onnxruntime_available():
            try:
                import onnxruntime as ort  # noqa: WPS433

                self._ort_session = ort.InferenceSession(
                    str(self._antispoof_path), providers=["CPUExecutionProvider"]
                )
                self._antispoof_backend = "onnxruntime"
                return
            except Exception:  # noqa: BLE001
                self._ort_session = None

        if HAS_CV2:
            try:
                net = cv2.dnn.readNetFromONNX(str(self._antispoof_path))
                if not net.empty():
                    self._cv_net = net
                    self._antispoof_backend = "cv2_dnn"
                    return
            except Exception:  # noqa: BLE001
                self._cv_net = None

        self._antispoof_backend = "none"

    @property
    def mode(self) -> DetectorMode:
        if self._antispoof_backend != "none":
            return DetectorMode.PRETRAINED_HEURISTIC
        return DetectorMode.HEURISTIC_ONLY

    def _infer_antispoof_crop(
        self, frame: np.ndarray, bbox: tuple[int, int, int, int]
    ) -> Optional[tuple[float, float]]:
        """Run MiniFASNetV2 ONNX on 2.7x expanded face crop -> (spoof_prob, replay_prob)."""
        if self._antispoof_backend == "none":
            return None

        h, w = frame.shape[:2]
        x, y, bw, bh = bbox
        scale = 2.7
        cx = x + bw / 2.0
        cy = y + bh / 2.0
        side = max(bw, bh) * scale
        half = side / 2.0

        x1 = int(max(0, round(cx - half)))
        y1 = int(max(0, round(cy - half)))
        x2 = int(min(w, round(cx + half)))
        y2 = int(min(h, round(cy + half)))
        if x2 <= x1 + 4 or y2 <= y1 + 4:
            return None

        in_h, in_w = 80, 80
        if self._ort_session is not None:
            try:
                shape = self._ort_session.get_inputs()[0].shape
                if len(shape) == 4 and isinstance(shape[2], int) and isinstance(shape[3], int):
                    in_h, in_w = int(shape[2]), int(shape[3])
            except Exception:  # noqa: BLE001
                pass

        crop = resize_image(frame[y1:y2, x1:x2], (in_w, in_h))
        blob = crop.astype(np.float32) / 255.0
        blob = np.transpose(blob, (2, 0, 1))[None, ...]  # NCHW

        try:
            if self._ort_session is not None:
                inp_name = self._ort_session.get_inputs()[0].name
                out = self._ort_session.run(None, {inp_name: blob})[0]
            elif self._cv_net is not None:
                self._cv_net.setInput(blob)
                out = self._cv_net.forward()
            else:
                return None

            logits = np.asarray(out, dtype=np.float64).reshape(-1)
            if logits.size == 0:
                return None
            if np.any(logits < 0.0) or abs(float(np.sum(logits)) - 1.0) > 0.05:
                probs = _softmax(logits)
            else:
                probs = logits / (float(np.sum(logits)) + 1e-12)

            if probs.size >= 3:
                live_prob = float(np.clip(probs[0], 0.0, 1.0))
                replay_prob = float(np.clip(probs[2], 0.0, 1.0))
                return float(np.clip(1.0 - live_prob, 0.0, 1.0)), replay_prob
            if probs.size == 2:
                spoof_prob = float(np.clip(probs[1], 0.0, 1.0))
                return spoof_prob, spoof_prob * 0.5
            spoof_prob = float(np.clip(probs[0], 0.0, 1.0))
            return spoof_prob, spoof_prob * 0.5
        except Exception:  # noqa: BLE001
            return None

    def _compute_eye_open_ratio(
        self, frame: np.ndarray, bbox: tuple[int, int, int, int]
    ) -> float:
        """Estimate eye-open contrast ratio inside upper face ROI."""
        x, y, bw, bh = bbox
        fh, fw = frame.shape[:2]
        ex1 = max(0, x + int(round(bw * 0.14)))
        ex2 = min(fw, x + int(round(bw * 0.86)))
        ey1 = max(0, y + int(round(bh * 0.20)))
        ey2 = min(fh, y + int(round(bh * 0.48)))
        if ex2 <= ex1 + 8 or ey2 <= ey1 + 6:
            return 0.5

        eye_band = bgr_to_gray(frame[ey1:ey2, ex1:ex2])
        eye_clf = _get_haar_cascade("haarcascade_eye.xml")
        if eye_clf is not None:
            try:
                eyes = eye_clf.detectMultiScale(
                    eye_band, scaleFactor=1.1, minNeighbors=3, minSize=(10, 8)
                )
                if len(eyes) > 0:
                    ratios = []
                    for rx, ry, rw, rh in eyes[:2]:
                        patch = eye_band[ry : ry + rh, rx : rx + rw]
                        if patch.size == 0:
                            continue
                        mid = patch[rh // 4 : (3 * rh) // 4, :]
                        dark = float(np.percentile(mid, 15)) if mid.size else 128.0
                        bright = float(np.percentile(patch, 85))
                        ratios.append((bright - dark) / (bright + 10.0))
                    if ratios:
                        return float(np.clip(np.mean(ratios), 0.0, 1.0))
            except Exception:  # noqa: BLE001
                pass

        # Deterministic photometric fallback on eye band vertical profile
        row_means = np.mean(eye_band, axis=1)
        if row_means.size < 4:
            return 0.5
        p85 = float(np.percentile(row_means, 85))
        p15 = float(np.percentile(row_means, 15))
        return float(np.clip((p85 - p15) / (p85 + 10.0), 0.0, 1.0))

    def _compute_moire_glare_bezel(
        self, frame: np.ndarray
    ) -> tuple[float, float, float, float]:
        """Compute (moire_score, glare_score, glare_ratio, bezel_score) from pixels."""
        gray = bgr_to_gray(frame)
        # 1. 2D FFT periodic Moire peak analysis on 256x256 center-cropped/resized gray
        small = resize_image(gray, (256, 256)).astype(np.float32)
        small -= float(np.mean(small))
        win = np.outer(np.hanning(256), np.hanning(256)).astype(np.float32)
        spec = np.fft.fftshift(np.fft.fft2(small * win))
        mag = np.log1p(np.abs(spec))

        yy, xx = np.ogrid[:256, :256]
        rr = np.sqrt((yy - 128) ** 2 + (xx - 128) ** 2) / 128.0
        # Exclude DC/low-freq (r < 0.14) and axial cross artifacts (|x-128|<3 or |y-128|<3)
        axial_mask = (np.abs(yy - 128) > 3) & (np.abs(xx - 128) > 3)
        mid_high_mask = (rr >= 0.16) & (rr <= 0.65) & axial_mask
        band_vals = mag[mid_high_mask]
        if band_vals.size > 20:
            med = float(np.median(band_vals))
            p995 = float(np.percentile(band_vals, 99.5))
            p999 = float(np.percentile(band_vals, 99.9))
            # Natural faces have smooth radial falloff; LCD Moire shows sharp off-axis spikes
            spike_excess = max(0.0, (p999 - med) / (med + 0.5) - 0.55)
            hf_band = mag[(rr >= 0.32) & (rr <= 0.72) & axial_mask]
            lf_band = mag[(rr >= 0.06) & (rr < 0.18) & axial_mask]
            hf_ratio = float(np.mean(hf_band)) / (float(np.mean(lf_band)) + 0.5) if hf_band.size and lf_band.size else 0.0
            moire_raw = 0.65 * np.clip(spike_excess / 1.1, 0.0, 1.0) + 0.35 * np.clip(
                (p995 - med) / (med + 0.5) - 0.45, 0.0, 1.0
            )
            if hf_ratio > 0.72:
                moire_raw = min(1.0, moire_raw + 0.20 * (hf_ratio - 0.72))
            moire_score = float(np.clip(moire_raw, 0.0, 1.0))
        else:
            moire_score = 0.0

        # 2. HSV specular highlight glare cluster ratio
        if HAS_CV2:
            hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
            glare_mask = ((hsv[:, :, 2] > 245) & (hsv[:, :, 1] < 35)).astype(np.uint8)
            glare_ratio = float(np.mean(glare_mask))
            # Connected bright clusters (screen reflection) vs tiny specular dots
            num_labels, _, stats, _ = cv2.connectedComponentsWithStats(glare_mask, connectivity=8)
            large_glare_area = 0
            for lbl in range(1, num_labels):
                area = int(stats[lbl, cv2.CC_STAT_AREA])
                if area >= max(24, int(0.0015 * gray.size)):
                    large_glare_area += area
            large_glare_ratio = large_glare_area / max(1, gray.size)
        else:
            hsv = np.asarray(Image.fromarray(frame[:, :, ::-1]).convert("HSV"))
            glare_mask = ((hsv[:, :, 2] > 245) & (hsv[:, :, 1] < 35)).astype(np.uint8)
            glare_ratio = float(np.mean(glare_mask))
            large_glare_ratio = glare_ratio if glare_ratio >= 0.004 else 0.0
        glare_score = float(
            np.clip(0.55 * (glare_ratio / 0.08) + 0.45 * (large_glare_ratio / 0.04), 0.0, 1.0)
        )

        # 3. Straight screen bezel lines via Canny + HoughLinesP (OpenCV when available)
        bezel_score = 0.0
        if HAS_CV2:
            scale_w = 320
            scale_h = max(64, int(round(gray.shape[0] * (scale_w / max(1, gray.shape[1])))))
            resized = cv2.resize(gray, (scale_w, scale_h), interpolation=cv2.INTER_AREA)
            edges = cv2.Canny(resized, 60, 160)
            lines = cv2.HoughLinesP(
                edges,
                rho=1,
                theta=np.pi / 180.0,
                threshold=55,
                minLineLength=int(scale_w * 0.35),
                maxLineGap=10,
            )
            axis_aligned = 0
            if lines is not None:
                for line in np.asarray(lines).reshape(-1, 4):
                    x1, y1, x2, y2 = [int(v) for v in line]
                    angle = abs(np.degrees(np.arctan2(y2 - y1, x2 - x1)))
                    if angle <= 7.0 or abs(angle - 90.0) <= 7.0 or abs(angle - 180.0) <= 7.0:
                        axis_aligned += 1
            bezel_score = float(np.clip(axis_aligned / 4.0, 0.0, 1.0))

        return moire_score, glare_score, glare_ratio, bezel_score

    def _compute_seam_discontinuity(
        self, frame: np.ndarray, bbox: tuple[int, int, int, int]
    ) -> float:
        """Detect inner-face vs outer-cheek/jaw chrominance & blending seam discontinuity."""
        fh, fw = frame.shape[:2]
        x, y, bw, bh = bbox
        x1, y1 = max(0, x), max(0, y)
        x2, y2 = min(fw, x + bw), min(fh, y + bh)
        if x2 <= x1 + 16 or y2 <= y1 + 16:
            return 0.0

        face = frame[y1:y2, x1:x2]
        if HAS_CV2:
            ycrcb = cv2.cvtColor(face, cv2.COLOR_BGR2YCrCb).astype(np.float32)
        else:
            # Pillow YCbCr channels are [Y, Cb, Cr]; reorder to [Y, Cr, Cb]
            ycbcr = np.asarray(Image.fromarray(face[:, :, ::-1]).convert("YCbCr"), dtype=np.float32)
            ycrcb = ycbcr[:, :, [0, 2, 1]]
        gray = bgr_to_gray(face).astype(np.float32)
        h, w = gray.shape

        yy, xx = np.ogrid[:h, :w]
        cy, cx = h / 2.0, w / 2.0
        norm_r = np.sqrt(((yy - cy) / max(1.0, h * 0.5)) ** 2 + ((xx - cx) / max(1.0, w * 0.5)) ** 2)

        inner_mask = norm_r <= 0.55
        outer_mask = (norm_r > 0.62) & (norm_r <= 0.96)
        seam_band = (norm_r > 0.52) & (norm_r <= 0.72)

        if np.sum(inner_mask) < 25 or np.sum(outer_mask) < 25:
            return 0.0

        # Chrominance shift between inner center 55% and outer boundary
        inner_cr = float(np.mean(ycrcb[:, :, 1][inner_mask]))
        inner_cb = float(np.mean(ycrcb[:, :, 2][inner_mask]))
        outer_cr = float(np.mean(ycrcb[:, :, 1][outer_mask]))
        outer_cb = float(np.mean(ycrcb[:, :, 2][outer_mask]))
        chroma_dist = float(np.hypot(inner_cr - outer_cr, inner_cb - outer_cb))
        chroma_score = float(np.clip(max(0.0, chroma_dist - 4.0) / 18.0, 0.0, 1.0))

        # Edge gradient halo along the 55%-72% blending oval relative to inner face
        gx, gy = sobel_gradients(gray)
        grad = np.hypot(gx, gy)
        inner_grad = float(np.mean(grad[inner_mask]))
        seam_grad = float(np.mean(grad[seam_band])) if np.any(seam_band) else inner_grad
        grad_ratio = seam_grad / (inner_grad + 4.0)
        grad_score = float(np.clip(max(0.0, grad_ratio - 1.25) / 1.15, 0.0, 1.0))

        return float(np.clip(0.65 * chroma_score + 0.35 * grad_score, 0.0, 1.0))

    def detect(self, payload: DetectorInput) -> SignalResult:
        t0 = time.perf_counter()
        frames = decode_frames_from_payload(payload, max_frames=12)

        if not frames:
            latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
            return SignalResult(
                detector_name=self.name,
                category=self.category,
                score=0.55,
                confidence=0.25,
                reasons=["No decodable selfie or video frames provided"],
                details={
                    "liveness_score": 0.45,
                    "deepfake_prob": 0.45,
                    "replay_score": 0.45,
                    "blink_detected": False,
                    "sharpness_score": 0.0,
                    "moire_score": 0.0,
                    "frame_consistency": 0.5,
                    "seam_score": 0.0,
                    "glare_ratio": 0.0,
                    "bezel_line_score": 0.0,
                    "laplacian_var": 0.0,
                    "onnx_spoof_prob": None,
                    "face_detected": False,
                    "face_detector_backend": "none",
                    "frame_count": 0,
                },
                detector_mode=self.mode,
                latency_ms=latency_ms,
            )

        yunet_path = self._yunet_path if self._yunet_path.exists() else None

        face_bboxes: list[tuple[int, int, int, int]] = []
        face_backends: list[str] = []
        lap_vars: list[float] = []
        eye_ratios: list[float] = []
        moire_scores: list[float] = []
        glare_scores: list[float] = []
        glare_ratios: list[float] = []
        bezel_scores: list[float] = []
        seam_scores: list[float] = []
        onnx_spoof_probs: list[float] = []
        onnx_replay_probs: list[float] = []
        face_hists: list[np.ndarray] = []
        face_crops_gray: list[np.ndarray] = []

        for frame in frames:
            fh, fw = frame.shape[:2]
            bbox, _, backend = detect_primary_face(frame, yunet_path=yunet_path)
            if bbox is None:
                # Center ROI fallback when face detector misses synthetic/low-contrast face
                cw, ch = max(24, fw // 2), max(24, fh // 2)
                cx, cy = (fw - cw) // 2, (fh - ch) // 2
                bbox = (cx, cy, cw, ch)
                face_backends.append("center_fallback")
            else:
                face_bboxes.append(bbox)
                face_backends.append(backend)

            x, y, bw, bh = bbox
            face_roi = frame[max(0, y) : min(fh, y + bh), max(0, x) : min(fw, x + bw)]
            if face_roi.size == 0:
                face_roi = frame
            face_gray = bgr_to_gray(face_roi)
            if HAS_CV2:
                lap_vars.append(float(cv2.Laplacian(face_gray, cv2.CV_64F).var()))
            else:
                fg = face_gray.astype(np.float64)
                if fg.shape[0] >= 3 and fg.shape[1] >= 3:
                    lap = (
                        fg[:-2, 1:-1] + fg[2:, 1:-1] + fg[1:-1, :-2] + fg[1:-1, 2:]
                        - 4.0 * fg[1:-1, 1:-1]
                    )
                    lap_vars.append(float(np.var(lap)))
                else:
                    lap_vars.append(0.0)
            face_crops_gray.append(resize_image(face_gray, (64, 64)))

            if HAS_CV2:
                hsv_roi = cv2.cvtColor(face_roi, cv2.COLOR_BGR2HSV)
                hist = cv2.calcHist([hsv_roi], [0, 1], None, [16, 16], [0, 180, 0, 256])
                cv2.normalize(hist, hist, alpha=1.0, norm_type=cv2.NORM_L1)
                face_hists.append(hist.astype(np.float32))
            else:
                hsv_roi = np.asarray(Image.fromarray(face_roi[:, :, ::-1]).convert("HSV"))
                hist, _, _ = np.histogram2d(
                    hsv_roi[:, :, 0].ravel(),
                    hsv_roi[:, :, 1].ravel(),
                    bins=[16, 16],
                    range=[[0, 256], [0, 256]],
                )
                hist_f = hist.astype(np.float32)
                s_h = float(np.sum(hist_f))
                if s_h > 0:
                    hist_f /= s_h
                face_hists.append(hist_f)

            eye_ratios.append(self._compute_eye_open_ratio(frame, bbox))
            m_score, g_score, g_ratio, b_score = self._compute_moire_glare_bezel(frame)
            moire_scores.append(m_score)
            glare_scores.append(g_score)
            glare_ratios.append(g_ratio)
            bezel_scores.append(b_score)
            seam_scores.append(self._compute_seam_discontinuity(frame, bbox))

            if self._antispoof_backend != "none":
                res = self._infer_antispoof_crop(frame, bbox)
                if res is not None:
                    onnx_spoof_probs.append(res[0])
                    onnx_replay_probs.append(res[1])

        face_detected = len(face_bboxes) > 0
        mean_lap_var = float(np.mean(lap_vars))
        sharpness_score = float(np.clip(1.0 - np.exp(-mean_lap_var / 140.0), 0.0, 1.0))

        # Blink & temporal dynamics across multi-frame sequences
        n_frames = len(frames)
        eye_std = float(np.std(eye_ratios)) if n_frames >= 2 else 0.0
        eye_range = float(np.max(eye_ratios) - np.min(eye_ratios)) if n_frames >= 2 else 0.0
        if n_frames >= 3:
            max_open = float(np.max(eye_ratios))
            min_open = float(np.min(eye_ratios))
            blink_detected = (eye_range >= 0.075 and eye_std >= 0.022) or (
                max_open > 0.15 and min_open < max_open * 0.72
            )
            frame_diffs = [
                float(np.mean(np.abs(face_crops_gray[i].astype(np.float32) - face_crops_gray[i - 1].astype(np.float32))))
                for i in range(1, len(face_crops_gray))
            ]
            motion_mad = float(np.mean(frame_diffs))
            if HAS_CV2:
                hist_corrs = [
                    float(cv2.compareHist(face_hists[i], face_hists[i - 1], cv2.HISTCMP_CORREL))
                    for i in range(1, len(face_hists))
                ]
            else:
                hist_corrs = []
                for i in range(1, len(face_hists)):
                    a = face_hists[i].ravel() - float(np.mean(face_hists[i]))
                    b = face_hists[i - 1].ravel() - float(np.mean(face_hists[i - 1]))
                    denom = float(np.linalg.norm(a) * np.linalg.norm(b))
                    hist_corrs.append(float(np.dot(a, b) / denom) if denom > 1e-8 else 1.0)
            mean_corr = float(np.clip(np.mean(hist_corrs), 0.0, 1.0))
            corr_std = float(np.std(hist_corrs))
            # Erratic flicker lowers consistency; completely identical frames (<0.5 MAD) indicate static replay
            jitter_penalty = float(np.clip((1.0 - mean_corr) * 2.2 + corr_std * 1.5, 0.0, 1.0))
            frame_consistency = float(np.clip(1.0 - jitter_penalty, 0.0, 1.0))
            static_replay_penalty = float(np.clip((1.2 - motion_mad) / 1.2, 0.0, 1.0)) if motion_mad < 1.2 else 0.0
            if not blink_detected:
                static_replay_penalty = float(np.clip(max(static_replay_penalty, 0.45), 0.0, 1.0))
        else:
            blink_detected = False
            motion_mad = 0.0
            frame_consistency = 0.85
            static_replay_penalty = 0.0

        moire_score = float(np.mean(moire_scores))
        glare_score = float(np.mean(glare_scores))
        glare_ratio = float(np.mean(glare_ratios))
        bezel_score = float(np.mean(bezel_scores))
        seam_score = float(np.mean(seam_scores))

        onnx_spoof_prob = float(np.mean(onnx_spoof_probs)) if onnx_spoof_probs else None
        onnx_replay_prob = float(np.mean(onnx_replay_probs)) if onnx_replay_probs else None

        blur_risk = float(np.clip(1.0 - sharpness_score, 0.0, 1.0))
        inconsistency_risk = float(np.clip(1.0 - frame_consistency, 0.0, 1.0))

        heuristic_deepfake = float(
            np.clip(
                0.48 * seam_score + 0.28 * blur_risk + 0.24 * inconsistency_risk,
                0.0,
                1.0,
            )
        )
        heuristic_replay = float(
            np.clip(
                0.42 * moire_score
                + 0.24 * glare_score
                + 0.18 * bezel_score
                + 0.16 * static_replay_penalty,
                0.0,
                1.0,
            )
        )

        if onnx_spoof_prob is not None:
            deepfake_prob = float(np.clip(0.55 * heuristic_deepfake + 0.45 * onnx_spoof_prob, 0.0, 1.0))
            replay_score = float(
                np.clip(0.65 * heuristic_replay + 0.35 * (onnx_replay_prob or onnx_spoof_prob), 0.0, 1.0)
            )
        else:
            deepfake_prob = heuristic_deepfake
            replay_score = heuristic_replay

        no_face_penalty = 0.12 if not face_detected else 0.0
        combined_risk = float(
            np.clip(
                max(deepfake_prob, replay_score) * 0.72
                + (0.5 * deepfake_prob + 0.5 * replay_score) * 0.28
                + no_face_penalty,
                0.0,
                1.0,
            )
        )
        liveness_score = float(np.clip(1.0 - combined_risk, 0.0, 1.0))

        reasons: list[str] = []
        if moire_score >= 0.42 or glare_score >= 0.40 or bezel_score >= 0.50:
            reasons.append("High screen moire/glare or bezel replay artifact detected")
        if seam_score >= 0.38:
            reasons.append("Face-swap boundary color/gradient discontinuity detected")
        if n_frames >= 3 and not blink_detected:
            reasons.append("No blink or natural eye-state variance across sampled frames")
        if n_frames >= 3 and static_replay_penalty >= 0.55:
            reasons.append("Static photo/frozen frame sequence with minimal micro-motion")
        if sharpness_score < 0.35:
            reasons.append("Low Laplacian sharpness / possible GAN over-smoothing or blur")
        if frame_consistency < 0.65:
            reasons.append("Inter-frame color/histogram inconsistency across sequence")
        if not face_detected:
            reasons.append("No clear frontal face detected in selfie/video")
        if onnx_spoof_prob is not None and onnx_spoof_prob >= 0.60:
            reasons.append(f"Pretrained anti-spoof classifier flagged presentation risk ({onnx_spoof_prob:.2f})")
        if not reasons:
            reasons.append("Live facial sharpness, temporal consistency, and spectrum within genuine bounds")

        confidence = 0.72
        if face_detected:
            confidence += 0.10
        if n_frames >= 3:
            confidence += 0.08
        if onnx_spoof_prob is not None:
            confidence += 0.07
        confidence = float(np.clip(confidence, 0.0, 0.98))

        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        return SignalResult(
            detector_name=self.name,
            category=self.category,
            score=round(combined_risk, 4),
            confidence=round(confidence, 4),
            reasons=reasons,
            details={
                "liveness_score": round(liveness_score, 4),
                "deepfake_prob": round(deepfake_prob, 4),
                "replay_score": round(replay_score, 4),
                "blink_detected": bool(blink_detected),
                "sharpness_score": round(sharpness_score, 4),
                "moire_score": round(moire_score, 4),
                "frame_consistency": round(frame_consistency, 4),
                "seam_score": round(seam_score, 4),
                "glare_ratio": round(glare_ratio, 5),
                "glare_score": round(glare_score, 4),
                "bezel_line_score": round(bezel_score, 4),
                "laplacian_var": round(mean_lap_var, 2),
                "eye_open_std": round(eye_std, 4),
                "motion_mad": round(motion_mad, 3),
                "onnx_spoof_prob": round(onnx_spoof_prob, 4) if onnx_spoof_prob is not None else None,
                "antispoof_backend": self._antispoof_backend,
                "face_detected": face_detected,
                "face_detector_backend": face_backends[0] if face_backends else "none",
                "frame_count": n_frames,
            },
            detector_mode=self.mode,
            latency_ms=latency_ms,
        )
