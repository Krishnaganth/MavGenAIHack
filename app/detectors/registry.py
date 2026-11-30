"""Pluggable detector registry and shared offline CV/ONNX utilities."""

from __future__ import annotations

import base64
import json
import os
import subprocess
import sys
import tempfile
import threading
from functools import lru_cache
from io import BytesIO
from pathlib import Path
from typing import Any, Optional

import numpy as np
from PIL import Image

try:
    import cv2  # type: ignore[import-not-found]

    HAS_CV2 = True
except ImportError:
    cv2 = None  # type: ignore[assignment]
    HAS_CV2 = False

from app.contracts.detector_interface import BaseDetector, DetectorInput, DetectorProtocol
from app.contracts.schemas import DetectorCategory, DetectorMode, SignalResult

DEFAULT_MODELS_DIR = Path(__file__).resolve().parents[2] / "models"

_ARCFACE_REF_PTS = np.array(
    [
        [38.2946, 51.6963],
        [73.5318, 51.5014],
        [56.0252, 71.7366],
        [41.5493, 92.3655],
        [70.7299, 92.2041],
    ],
    dtype=np.float32,
)


def _is_ort_disabled() -> bool:
    return os.environ.get("SENTINEL_DISABLE_ORT", "").strip().lower() in {"1", "true", "yes"}


@lru_cache(maxsize=1)
def _probe_onnxruntime_import() -> bool:
    """Probe onnxruntime in an isolated subprocess so C-level faults cannot crash runtime."""
    try:
        proc = subprocess.run(
            [sys.executable, "-c", "import onnxruntime"],
            capture_output=True,
            timeout=10,
        )
        return proc.returncode == 0
    except Exception:  # noqa: BLE001
        return False


def is_onnxruntime_available() -> bool:
    """Check whether onnxruntime is enabled and importable."""
    if _is_ort_disabled():
        return False
    return _probe_onnxruntime_import()


def load_manifest(models_dir: Path = DEFAULT_MODELS_DIR) -> dict[str, Any]:
    """Read models/manifest.json offline; return empty dict if absent or invalid."""
    manifest_path = Path(models_dir) / "manifest.json"
    if not manifest_path.exists():
        return {}
    try:
        return json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return {}


def bgr_to_gray(bgr: np.ndarray) -> np.ndarray:
    """Convert BGR uint8/float image to single-channel grayscale."""
    if bgr.ndim == 2:
        return bgr
    if HAS_CV2:
        return cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    gray = 0.114 * bgr[:, :, 0] + 0.587 * bgr[:, :, 1] + 0.299 * bgr[:, :, 2]
    return np.clip(gray, 0, 255).astype(bgr.dtype if bgr.dtype == np.float32 else np.uint8)


def resize_image(img: np.ndarray, size: tuple[int, int]) -> np.ndarray:
    """Resize 2D or 3D image array to (width, height) using OpenCV or Pillow fallback."""
    w, h = int(size[0]), int(size[1])
    if HAS_CV2:
        return cv2.resize(img, (w, h), interpolation=cv2.INTER_AREA)
    is_float = img.dtype != np.uint8
    arr_u8 = np.clip(img, 0, 255).astype(np.uint8) if is_float else img
    pil = Image.fromarray(arr_u8)
    resized = np.asarray(pil.resize((w, h), Image.Resampling.BILINEAR))
    return resized.astype(img.dtype) if is_float else resized


def sobel_gradients(gray: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Compute horizontal and vertical Sobel gradients using OpenCV or NumPy."""
    g = gray.astype(np.float32)
    if HAS_CV2:
        gx = cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3)
        gy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3)
        return gx, gy
    p = np.pad(g, ((1, 1), (1, 1)), mode="edge")
    gx = (
        (p[:-2, 2:] + 2.0 * p[1:-1, 2:] + p[2:, 2:])
        - (p[:-2, :-2] + 2.0 * p[1:-1, :-2] + p[2:, :-2])
    )
    gy = (
        (p[2:, :-2] + 2.0 * p[2:, 1:-1] + p[2:, 2:])
        - (p[:-2, :-2] + 2.0 * p[:-2, 1:-1] + p[:-2, 2:])
    )
    return gx.astype(np.float32), gy.astype(np.float32)


def decode_image_bytes(raw: Optional[bytes]) -> Optional[np.ndarray]:
    """Decode raw image bytes (or base64 data-URI bytes) into a BGR numpy array."""
    if not raw:
        return None
    data = raw
    stripped = raw.lstrip()
    if stripped.startswith(b"data:image"):
        try:
            _, b64_part = stripped.split(b",", 1)
            data = base64.b64decode(b64_part)
        except Exception:  # noqa: BLE001
            return None

    if HAS_CV2:
        arr = np.frombuffer(data, dtype=np.uint8)
        if arr.size == 0:
            return None
        bgr = cv2.imdecode(arr, cv2.IMREAD_COLOR)
        if bgr is not None and bgr.size > 0:
            return bgr

    # Fallback via Pillow (also primary decoder when OpenCV is absent in serverless)
    try:
        with Image.open(BytesIO(data)) as pil_img:
            rgb = np.asarray(pil_img.convert("RGB"), dtype=np.uint8)
            if rgb.size == 0:
                return None
            return rgb[:, :, ::-1].copy()
    except Exception:  # noqa: BLE001
        return None


def _looks_like_video(raw: bytes) -> bool:
    head = raw[:32]
    if b"ftyp" in head:
        return True
    if head.startswith(b"RIFF") and b"AVI " in head:
        return True
    if head.startswith(b"\x1a\x45\xdf\xa3"):  # EBML / WebM / MKV
        return True
    return False


def decode_frames_from_payload(
    payload: DetectorInput, max_frames: int = 12
) -> list[np.ndarray]:
    """Extract deterministic BGR frames from video_frames or selfie_bytes."""
    frames: list[np.ndarray] = []

    if payload.video_frames:
        n = len(payload.video_frames)
        if n > max_frames:
            indices = np.linspace(0, n - 1, max_frames, dtype=int).tolist()
        else:
            indices = list(range(n))
        for idx in indices:
            img = decode_image_bytes(payload.video_frames[idx])
            if img is not None:
                frames.append(img)
        if frames:
            return frames

    if payload.selfie_bytes:
        img = decode_image_bytes(payload.selfie_bytes)
        if img is not None:
            return [img]
        if HAS_CV2 and _looks_like_video(payload.selfie_bytes):
            tmp_path: Optional[Path] = None
            try:
                with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as tf:
                    tf.write(payload.selfie_bytes)
                    tmp_path = Path(tf.name)
                cap = cv2.VideoCapture(str(tmp_path))
                if cap.isOpened():
                    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0)
                    if total > 0:
                        count = min(max_frames, total)
                        indices = np.linspace(0, total - 1, count, dtype=int).tolist()
                        for idx in indices:
                            cap.set(cv2.CAP_PROP_POS_FRAMES, int(idx))
                            ok, frame = cap.read()
                            if ok and frame is not None:
                                frames.append(frame)
                    else:
                        while len(frames) < max_frames:
                            ok, frame = cap.read()
                            if not ok or frame is None:
                                break
                            frames.append(frame)
                cap.release()
            except Exception:  # noqa: BLE001
                pass
            finally:
                if tmp_path is not None:
                    tmp_path.unlink(missing_ok=True)
    return frames


@lru_cache(maxsize=4)
def _get_haar_cascade(cascade_name: str) -> Optional[Any]:
    if not HAS_CV2:
        return None
    try:
        cascade_dir = getattr(cv2, "data", None)
        if cascade_dir is None or not hasattr(cascade_dir, "haarcascades"):
            return None
        path = Path(cascade_dir.haarcascades) / cascade_name
        if not path.exists():
            return None
        clf = cv2.CascadeClassifier(str(path))
        return None if clf.empty() else clf
    except Exception:  # noqa: BLE001
        return None


_YUNET_CACHE: dict[tuple[str, int], Any] = {}
_YUNET_LOCK = threading.Lock()


def _get_yunet_detector(yunet_path: Path, width: int, height: int) -> Any:
    """Return a thread-local cached YuNet FaceDetectorYN configured for (width, height)."""
    if not HAS_CV2:
        return None
    key = (str(yunet_path), threading.get_ident())
    with _YUNET_LOCK:
        detector = _YUNET_CACHE.get(key)
        if detector is None:
            detector = cv2.FaceDetectorYN.create(
                model=str(yunet_path),
                config="",
                input_size=(width, height),
                score_threshold=0.55,
                nms_threshold=0.3,
                top_k=10,
            )
            if detector is not None:
                _YUNET_CACHE[key] = detector
    if detector is not None:
        detector.setInputSize((width, height))
    return detector


def _heuristic_detect_face(bgr: np.ndarray) -> Optional[tuple[int, int, int, int]]:
    """Pure-CV skin-tone + bilateral-symmetry face/portrait region detector fallback."""
    if not HAS_CV2:
        return None
    h, w = bgr.shape[:2]
    if h < 32 or w < 32:
        return None
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    if float(np.std(gray)) < 4.0:
        return None

    ycrcb = cv2.cvtColor(bgr, cv2.COLOR_BGR2YCrCb)
    y_c, cr, cb = ycrcb[:, :, 0], ycrcb[:, :, 1], ycrcb[:, :, 2]
    skin = ((cr >= 132) & (cr <= 178) & (cb >= 76) & (cb <= 128) & (y_c >= 38)).astype(np.uint8)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    skin = cv2.morphologyEx(skin, cv2.MORPH_OPEN, kernel)
    skin = cv2.morphologyEx(skin, cv2.MORPH_CLOSE, kernel)

    n_lbl, labels, stats, _ = cv2.connectedComponentsWithStats(skin, connectivity=8)
    min_side = min(h, w)
    min_area = max(400, int(0.012 * h * w))
    best_score = -1.0
    best_bbox: Optional[tuple[int, int, int, int]] = None

    for lbl in range(1, n_lbl):
        bx, by, bw, bh, area = [int(v) for v in stats[lbl]]
        if area < min_area or bw < max(24, int(0.08 * min_side)) or bh < max(28, int(0.10 * min_side)):
            continue
        aspect = bw / max(1.0, float(bh))
        if aspect < 0.40 or aspect > 1.80:
            continue

        comp_mask = labels[by : by + bh, bx : bx + bw] == lbl
        if bh > bw * 1.25:
            upper_w = int(np.max(np.sum(comp_mask[: max(1, int(bh * 0.65)), :], axis=1)))
            if upper_w >= 24:
                new_bh = min(bh, int(round(upper_w * 1.28)))
                xs = np.where(np.any(comp_mask[:new_bh, :], axis=0))[0]
                if xs.size > 0:
                    bx = bx + int(xs[0])
                    bw = int(xs[-1] - xs[0] + 1)
                    bh = new_bh

        if bw < 24 or bh < 28:
            continue
        roi_gray = gray[by : by + bh, bx : bx + bw]
        roi_skin = skin[by : by + bh, bx : bx + bw]
        skin_frac = float(np.mean(roi_skin))
        if skin_frac < 0.25 or skin_frac > 0.985 or float(np.std(roi_gray)) < 7.0:
            continue

        ey1, ey2 = int(bh * 0.15), int(bh * 0.58)
        ex1, ex2 = int(bw * 0.12), int(bw * 0.88)
        eye_roi = roi_gray[ey1:ey2, ex1:ex2].astype(np.float32)
        if eye_roi.size < 40 or float(np.std(eye_roi)) < 5.0:
            continue

        resized = cv2.resize(roi_gray, (48, 48), interpolation=cv2.INTER_AREA).astype(np.float32)
        left = resized[:, :24]
        right = np.fliplr(resized[:, 24:])
        l_z = left - float(np.mean(left))
        r_z = right - float(np.mean(right))
        denom = float(np.linalg.norm(l_z) * np.linalg.norm(r_z))
        sym = float(np.sum(l_z * r_z) / denom) if denom > 1e-6 else 0.0
        if sym < 0.15:
            continue

        score = float(area) * max(0.2, sym) * (1.0 - abs(bw / max(1.0, float(bh)) - 0.82) * 0.3)
        if score > best_score:
            best_score = score
            best_bbox = (bx, by, bw, bh)

    return best_bbox


def detect_primary_face(
    bgr: np.ndarray,
    yunet_path: Optional[Path] = None,
) -> tuple[Optional[tuple[int, int, int, int]], Optional[np.ndarray], str]:
    """Detect the primary face bbox (x, y, w, h) and optional 5 landmarks.

    Uses cached OpenCV YuNet ONNX if present, falling back to Haar cascade or
    pure-CV skin/symmetry portrait localization.
    """
    h, w = bgr.shape[:2]
    if h < 16 or w < 16:
        return None, None, "none"

    yunet_active = (
        yunet_path is not None and yunet_path.exists() and yunet_path.stat().st_size > 0
    )
    if yunet_active:
        try:
            detector = _get_yunet_detector(yunet_path, w, h)  # type: ignore[arg-type]
            if detector is not None:
                _, faces = detector.detect(bgr)
                if faces is not None and len(faces) > 0:
                    # Pick highest score * sqrt(area) deterministically
                    best = max(
                        faces,
                        key=lambda f: float(f[14]) * max(1.0, float(f[2] * f[3])) ** 0.25,
                    )
                    x, y, bw, bh = [int(round(v)) for v in best[:4]]
                    x = max(0, min(x, w - 1))
                    y = max(0, min(y, h - 1))
                    bw = max(1, min(bw, w - x))
                    bh = max(1, min(bh, h - y))
                    pts = best[4:14].reshape(5, 2).astype(np.float32)
                    return (x, y, bw, bh), pts, "yunet"
        except Exception:  # noqa: BLE001
            pass

    haar = _get_haar_cascade("haarcascade_frontalface_default.xml")
    if haar is not None:
        try:
            gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
            gray = cv2.equalizeHist(gray)
            rects = haar.detectMultiScale(
                gray, scaleFactor=1.1, minNeighbors=4, minSize=(24, 24)
            )
            if len(rects) > 0:
                x, y, bw, bh = max(rects, key=lambda r: int(r[2]) * int(r[3]))
                return (int(x), int(y), int(bw), int(bh)), None, "haar"
        except Exception:  # noqa: BLE001
            pass

    if not yunet_active:
        heur_bbox = _heuristic_detect_face(bgr)
        if heur_bbox is not None:
            return heur_bbox, None, "heuristic_skin"

    return None, None, "none"


def align_face_112(
    bgr: np.ndarray,
    bbox: Optional[tuple[int, int, int, int]],
    landmarks: Optional[np.ndarray],
) -> np.ndarray:
    """Align face to 112x112 chip using 5-point similarity transform or bbox crop."""
    h, w = bgr.shape[:2]
    if not HAS_CV2:
        if bbox is not None:
            x, y, bw, bh = bbox
            pad_x = int(round(bw * 0.12))
            pad_y = int(round(bh * 0.12))
            x1 = max(0, x - pad_x)
            y1 = max(0, y - pad_y)
            x2 = min(w, x + bw + pad_x)
            y2 = min(h, y + bh + pad_y)
            if x2 > x1 + 4 and y2 > y1 + 4:
                return resize_image(bgr[y1:y2, x1:x2], (112, 112))
        side = min(h, w)
        cx, cy = w // 2, h // 2
        half = max(8, side // 2)
        x1, y1 = max(0, cx - half), max(0, cy - half)
        x2, y2 = min(w, cx + half), min(h, cy + half)
        return resize_image(bgr[y1:y2, x1:x2], (112, 112))

    if landmarks is not None and landmarks.shape == (5, 2):
        pts = landmarks.copy().astype(np.float32)
        # Ensure viewer-left eye is index 0 and viewer-right eye is index 1
        if pts[0, 0] > pts[1, 0]:
            pts[[0, 1]] = pts[[1, 0]]
            pts[[3, 4]] = pts[[4, 3]]
        try:
            M, _ = cv2.estimateAffinePartial2D(pts, _ARCFACE_REF_PTS, method=cv2.LMEDS)
            if M is not None:
                return cv2.warpAffine(
                    bgr, M, (112, 112), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101
                )
        except Exception:  # noqa: BLE001
            pass

    if bbox is not None:
        x, y, bw, bh = bbox
        pad_x = int(round(bw * 0.12))
        pad_y = int(round(bh * 0.12))
        x1 = max(0, x - pad_x)
        y1 = max(0, y - pad_y)
        x2 = min(w, x + bw + pad_x)
        y2 = min(h, y + bh + pad_y)
        if x2 > x1 + 4 and y2 > y1 + 4:
            return cv2.resize(bgr[y1:y2, x1:x2], (112, 112), interpolation=cv2.INTER_LINEAR)

    # Center square fallback
    side = min(h, w)
    cx, cy = w // 2, h // 2
    half = max(8, side // 2)
    x1, y1 = max(0, cx - half), max(0, cy - half)
    x2, y2 = min(w, cx + half), min(h, cy + half)
    return cv2.resize(bgr[y1:y2, x1:x2], (112, 112), interpolation=cv2.INTER_LINEAR)


class DetectorRegistry:
    """Registry managing pluggable BaseDetector instances."""

    def __init__(self, models_dir: Path = DEFAULT_MODELS_DIR) -> None:
        self.models_dir = Path(models_dir)
        self._detectors: dict[str, BaseDetector | DetectorProtocol] = {}

    def register(
        self,
        detector: BaseDetector | DetectorProtocol,
        replace: bool = True,
    ) -> None:
        if not isinstance(detector, DetectorProtocol):
            raise TypeError(
                f"Detector {detector!r} does not implement DetectorProtocol / BaseDetector."
            )
        if not replace and detector.name in self._detectors:
            raise ValueError(f"Detector '{detector.name}' is already registered.")
        self._detectors[detector.name] = detector

    def unregister(self, name: str) -> bool:
        return self._detectors.pop(name, None) is not None

    def get(self, name: str) -> BaseDetector | DetectorProtocol:
        if name not in self._detectors:
            raise KeyError(f"Detector '{name}' is not registered.")
        return self._detectors[name]

    def list_detectors(self) -> list[BaseDetector | DetectorProtocol]:
        return list(self._detectors.values())

    def detector_names(self) -> list[str]:
        return list(self._detectors.keys())

    def vision_models_present(self) -> bool:
        loaded = self.models_loaded()
        return bool(
            loaded.get("yunet")
            and loaded.get("mobilefacenet")
            and loaded.get("antispoof")
        )

    def overall_mode(self) -> DetectorMode:
        modes = [d.mode for d in self._detectors.values()]
        if not modes:
            return DetectorMode.HEURISTIC_ONLY
        if all(m == DetectorMode.MOCK_DISABLED for m in modes):
            return DetectorMode.MOCK_DISABLED
        if _is_ort_disabled() or not HAS_CV2 or not self.vision_models_present():
            return DetectorMode.HEURISTIC_ONLY
        if any(m == DetectorMode.PRETRAINED_HEURISTIC for m in modes):
            return DetectorMode.PRETRAINED_HEURISTIC
        return DetectorMode.HEURISTIC_ONLY

    def models_loaded(self) -> dict[str, bool]:
        manifest = load_manifest(self.models_dir)
        manifest_models = manifest.get("models", {})
        result: dict[str, bool] = {}
        expected = {
            "yunet": "face_detection_yunet_2023mar.onnx",
            "mobilefacenet": "w600k_mbf.onnx",
            "antispoof": "minifasnet_v2.onnx",
        }
        for key, filename in expected.items():
            path = self.models_dir / filename
            entry_ok = True
            if key in manifest_models:
                entry_ok = manifest_models[key].get("status") == "downloaded"
            result[key] = path.exists() and path.stat().st_size > 0 and entry_ok
        result["rapidocr"] = is_onnxruntime_available()
        return result

    def run_all(self, payload: DetectorInput) -> list[SignalResult]:
        return [detector.detect(payload) for detector in self._detectors.values()]

    def run_by_category(
        self, payload: DetectorInput, category: DetectorCategory
    ) -> list[SignalResult]:
        return [
            detector.detect(payload)
            for detector in self._detectors.values()
            if detector.category == category
        ]

    def health_report(self) -> dict[str, Any]:
        detectors_health = []
        for det in self._detectors.values():
            if hasattr(det, "health_check"):
                detectors_health.append(det.health_check())
            else:
                detectors_health.append(
                    {
                        "name": det.name,
                        "category": det.category.value,
                        "version": det.version,
                        "mode": det.mode.value,
                        "ready": det.mode != DetectorMode.MOCK_DISABLED,
                    }
                )
        loaded = self.models_loaded()
        return {
            "overall_mode": self.overall_mode().value,
            "vision_models_present": self.vision_models_present(),
            "onnxruntime_available": is_onnxruntime_available(),
            "models_loaded": loaded,
            "detectors": detectors_health,
        }


def get_default_registry(models_dir: Path = DEFAULT_MODELS_DIR) -> DetectorRegistry:
    """Create a DetectorRegistry pre-populated with SentinelKYC R1 & R2 detectors."""
    from app.detectors.document import DocumentForensicsDetector
    from app.detectors.face_match import FaceMatchDetector
    from app.detectors.liveness import LivenessDetector

    reg = DetectorRegistry(models_dir=models_dir)
    reg.register(LivenessDetector(models_dir=models_dir))
    reg.register(DocumentForensicsDetector(models_dir=models_dir))
    reg.register(FaceMatchDetector(models_dir=models_dir))
    return reg
