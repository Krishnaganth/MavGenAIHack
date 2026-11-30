"""R2 Document Forensics, Format Validation, OCR Layout & Form Cross-Check Detector."""

from __future__ import annotations

import base64
import re
import time
from datetime import datetime
from functools import lru_cache
from io import BytesIO
from pathlib import Path
from typing import Any, Optional

import numpy as np
from PIL import ExifTags, Image, ImageFilter
from rapidfuzz import fuzz

from app.contracts.detector_interface import BaseDetector, DetectorInput
from app.contracts.schemas import DetectorCategory, DetectorMode, SignalResult
from app.detectors.registry import (
    DEFAULT_MODELS_DIR,
    HAS_CV2,
    bgr_to_gray,
    cv2,
    decode_image_bytes,
    is_onnxruntime_available,
    resize_image,
    sobel_gradients,
)

# Canonical Verhoeff algorithm tables (Dihedral group D5)
_VERHOEFF_D: tuple[tuple[int, ...], ...] = (
    (0, 1, 2, 3, 4, 5, 6, 7, 8, 9),
    (1, 2, 3, 4, 0, 6, 7, 8, 9, 5),
    (2, 3, 4, 0, 1, 7, 8, 9, 5, 6),
    (3, 4, 0, 1, 2, 8, 9, 5, 6, 7),
    (4, 0, 1, 2, 3, 9, 5, 6, 7, 8),
    (5, 9, 8, 7, 6, 0, 4, 3, 2, 1),
    (6, 5, 9, 8, 7, 1, 0, 4, 3, 2),
    (7, 6, 5, 9, 8, 2, 1, 0, 4, 3),
    (8, 7, 6, 5, 9, 3, 2, 1, 0, 4),
    (9, 8, 7, 6, 5, 4, 3, 2, 1, 0),
)
_VERHOEFF_P: tuple[tuple[int, ...], ...] = (
    (0, 1, 2, 3, 4, 5, 6, 7, 8, 9),
    (1, 5, 7, 6, 2, 8, 3, 0, 9, 4),
    (5, 8, 0, 3, 7, 9, 6, 1, 4, 2),
    (8, 9, 1, 6, 0, 4, 3, 5, 2, 7),
    (9, 4, 5, 3, 1, 2, 6, 8, 7, 0),
    (4, 2, 8, 6, 5, 7, 3, 9, 0, 1),
    (2, 7, 9, 3, 8, 0, 6, 4, 1, 5),
    (7, 0, 4, 6, 9, 1, 3, 2, 5, 8),
)
_VERHOEFF_INV: tuple[int, ...] = (0, 4, 3, 2, 1, 5, 6, 7, 8, 9)

_PAN_REGEX = re.compile(r"^[A-Z]{5}[0-9]{4}[A-Z]$")
_PAN_VALID_4TH = set("PCHABGJLFT")
_PASSPORT_REGEX = re.compile(r"^[A-Z][0-9]{7}$")
_DATE_REGEX = re.compile(
    r"\b(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{4})\b"
)
_PAN_SEARCH_REGEX = re.compile(r"\b[A-Z]{5}[0-9]{4}[A-Z]\b")
_AADHAAR_SEARCH_REGEX = re.compile(r"\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b")

_SUSPICIOUS_SOFTWARE = (
    "photoshop",
    "adobe",
    "gimp",
    "canva",
    "stable diffusion",
    "midjourney",
    "dall-e",
    "dalle",
    "comfyui",
    "automatic1111",
    "illustrator",
    "figma",
    "snapseed",
    "paint.net",
    "krita",
    "coreldraw",
    "pixelmator",
    "lightroom",
)


def verhoeff_compute_digit(number_without_check: str) -> int:
    """Compute the Verhoeff check digit for a numeric string."""
    c = 0
    for i, ch in enumerate(reversed(number_without_check)):
        c = _VERHOEFF_D[c][_VERHOEFF_P[(i + 1) % 8][int(ch)]]
    return _VERHOEFF_INV[c]


def validate_aadhaar_verhoeff(raw_number: str) -> bool:
    """Validate 12-digit Aadhaar number (UIDAI rules + exact Verhoeff checksum)."""
    digits = re.sub(r"[\s-]+", "", raw_number.strip())
    if len(digits) != 12 or not digits.isdigit():
        return False
    if digits[0] in {"0", "1"}:
        return False
    if len(set(digits)) == 1:
        return False
    c = 0
    for i, ch in enumerate(reversed(digits)):
        c = _VERHOEFF_D[c][_VERHOEFF_P[i % 8][int(ch)]]
    return c == 0


def validate_pan_number(raw_number: str) -> bool:
    """Validate Indian PAN format (^[A-Z]{5}[0-9]{4}[A-Z]$ + valid 4th holder code)."""
    cleaned = re.sub(r"[\s-]+", "", raw_number.strip().upper())
    if not _PAN_REGEX.match(cleaned):
        return False
    return cleaned[3] in _PAN_VALID_4TH


def validate_id_number(id_type: str, raw_number: str) -> bool:
    """Validate ID number format according to document type."""
    t = (id_type or "").strip().lower()
    cleaned = re.sub(r"[\s-]+", "", (raw_number or "").strip().upper())
    if t == "aadhaar":
        return validate_aadhaar_verhoeff(cleaned)
    if t == "pan":
        return validate_pan_number(cleaned)
    if t == "passport":
        return bool(_PASSPORT_REGEX.match(cleaned) or (7 <= len(cleaned) <= 9 and cleaned.isalnum()))
    return len(cleaned) >= 5


def normalize_dob(raw_dob: str) -> Optional[str]:
    """Parse common DOB formats into YYYY-MM-DD."""
    s = (raw_dob or "").strip()
    for fmt in ("%Y-%m-%d", "%d/%m/%Y", "%d-%m-%Y", "%Y/%m/%d", "%d.%m.%Y"):
        try:
            return datetime.strptime(s, fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    return None


@lru_cache(maxsize=1)
def _get_rapidocr_engine() -> Any:
    if not is_onnxruntime_available():
        return None
    try:
        from rapidocr_onnxruntime import RapidOCR  # noqa: WPS433

        return RapidOCR()
    except Exception:  # noqa: BLE001
        return None


class DocumentForensicsDetector(BaseDetector):
    """Performs ELA forensics, EXIF inspection, OCR layout check, ID validation, and cross-check."""

    name: str = "document_forensics_v1"
    category: DetectorCategory = DetectorCategory.DOCUMENT
    version: str = "1.0.0"

    def __init__(self, models_dir: Path = DEFAULT_MODELS_DIR) -> None:
        self.models_dir = Path(models_dir)
        self._ocr_engine = _get_rapidocr_engine() if is_onnxruntime_available() else None

    @property
    def mode(self) -> DetectorMode:
        if self._ocr_engine is not None:
            return DetectorMode.PRETRAINED_HEURISTIC
        return DetectorMode.HEURISTIC_ONLY

    def _compute_ela(
        self, raw_bytes: bytes, bgr: np.ndarray
    ) -> tuple[str, dict[str, float], np.ndarray, float]:
        """Compute Error Level Analysis residual, base64 PNG heatmap, and tamper score."""
        rgb = bgr[:, :, ::-1].copy()
        pil_orig = Image.fromarray(rgb)
        buf = BytesIO()
        pil_orig.save(buf, format="JPEG", quality=90)
        buf.seek(0)
        with Image.open(buf) as recomp_img:
            recomp_rgb = np.asarray(recomp_img.convert("RGB"), dtype=np.int16)

        orig_rgb = np.asarray(pil_orig, dtype=np.int16)
        diff = np.abs(orig_rgb - recomp_rgb).astype(np.float32)
        diff_gray = np.mean(diff, axis=2)

        ela_mean = float(np.mean(diff_gray))
        ela_p95 = float(np.percentile(diff_gray, 95))
        ela_max = float(np.max(diff_gray))

        # Patch-level spatial spike ratio (catches localized splicing/edited/erased regions)
        h, w = diff_gray.shape
        patch_sz = max(16, min(24, min(h, w) // 8))
        patch_means: list[float] = []
        patch_p95s: list[float] = []
        for py in range(0, max(1, h - patch_sz + 1), patch_sz):
            for px in range(0, max(1, w - patch_sz + 1), patch_sz):
                blk = diff_gray[py : py + patch_sz, px : px + patch_sz]
                patch_means.append(float(np.mean(blk)))
                patch_p95s.append(float(np.percentile(blk, 95)))

        if len(patch_means) >= 4:
            p_arr = np.asarray(patch_means, dtype=np.float32)
            med_patch = float(np.median(p_arr))
            max_patch = float(np.max(p_arr))
            min_patch = float(np.min(p_arr))

            spike_ratio = (max_patch - med_patch) / (med_patch + 1.0)
            rel_spike = (max_patch - med_patch) / (med_patch + 0.25)
            drop_ratio = max(0.0, (med_patch - min_patch) / (med_patch + 1.0)) if med_patch > 1.2 else 0.0
        else:
            spike_ratio = 0.0
            rel_spike = 0.0
            drop_ratio = 0.0

        # Generate scaled heatmap PNG (base64)
        scaled = np.clip(diff_gray * 12.0, 0, 255).astype(np.uint8)
        if HAS_CV2:
            heatmap_bgr = cv2.applyColorMap(scaled, cv2.COLORMAP_JET)
            ok, enc = cv2.imencode(".png", heatmap_bgr)
            heatmap_b64 = base64.b64encode(enc.tobytes()).decode("ascii") if ok else ""
        else:
            t = scaled.astype(np.float32) / 255.0
            r_ch = np.clip(1.5 - np.abs(4.0 * t - 3.0), 0.0, 1.0)
            g_ch = np.clip(1.5 - np.abs(4.0 * t - 2.0), 0.0, 1.0)
            b_ch = np.clip(1.5 - np.abs(4.0 * t - 1.0), 0.0, 1.0)
            heatmap_rgb = (np.stack([r_ch, g_ch, b_ch], axis=-1) * 255.0).astype(np.uint8)
            hbuf = BytesIO()
            Image.fromarray(heatmap_rgb).save(hbuf, format="PNG")
            heatmap_b64 = base64.b64encode(hbuf.getvalue()).decode("ascii")

        # Combine localized spike, relative differential-compression spike, and smooth-drop anomaly
        ela_score = float(
            np.clip(
                0.35 * np.clip((spike_ratio - 1.90) / 1.4, 0.0, 1.0)
                + 0.45 * np.clip((rel_spike - 4.4) / 3.2, 0.0, 1.0)
                + 0.10 * np.clip((drop_ratio - 0.45) / 0.55, 0.0, 1.0)
                + 0.15 * np.clip((ela_p95 - 10.0) / 28.0, 0.0, 1.0),
                0.0,
                1.0,
            )
        )
        stats = {
            "ela_mean": round(ela_mean, 3),
            "ela_p95": round(ela_p95, 3),
            "ela_max": round(ela_max, 3),
            "ela_spike_ratio": round(spike_ratio, 3),
        }
        return heatmap_b64, stats, diff_gray, ela_score

    def _inspect_exif(self, raw_bytes: bytes) -> tuple[float, list[str], Optional[str]]:
        """Inspect Pillow EXIF & PNG text metadata for editing tools or anomalies."""
        reasons: list[str] = []
        software_found: Optional[str] = None
        score = 0.12

        try:
            with Image.open(BytesIO(raw_bytes)) as img:
                img_format = (img.format or "").upper()
                meta_text_blobs: list[str] = []

                exif = img.getexif()
                exif_named: dict[str, str] = {}
                if exif:
                    for tag_id, val in exif.items():
                        tag_name = str(ExifTags.TAGS.get(tag_id, tag_id))
                        val_str = str(val)
                        exif_named[tag_name] = val_str
                        if tag_name in {"Software", "ProcessingSoftware", "Artist", "ImageDescription"}:
                            meta_text_blobs.append(val_str)

                for k, v in (img.info or {}).items():
                    if isinstance(v, (str, bytes)):
                        txt = v.decode("utf-8", errors="ignore") if isinstance(v, bytes) else v
                        if any(
                            key in str(k).lower()
                            for key in ("software", "comment", "parameter", "xmp", "creator", "author", "description")
                        ):
                            meta_text_blobs.append(txt)

                combined_meta = " | ".join(meta_text_blobs).lower()
                for tool in _SUSPICIOUS_SOFTWARE:
                    if tool in combined_meta:
                        software_found = tool
                        score = 0.85
                        reasons.append(f"EXIF/metadata indicates editing or AI tool ({tool})")
                        break

                if software_found is None:
                    has_camera = bool(exif_named.get("Make") or exif_named.get("Model"))
                    if has_camera:
                        score = 0.05
                    elif img_format == "JPEG" and len(exif_named) == 0:
                        score = 0.30
                        reasons.append("Missing camera EXIF metadata on JPEG document")
                    else:
                        score = 0.20
        except Exception:  # noqa: BLE001
            score = 0.25

        return float(np.clip(score, 0.0, 1.0)), reasons, software_found

    def _run_ocr_and_layout(
        self, bgr: np.ndarray, diff_gray: np.ndarray
    ) -> tuple[list[tuple[list[int], str, float]], float, float, list[str], bool]:
        """Run RapidOCR (or morphological box fallback) and analyze layout/font/splice consistency."""
        ocr_items: list[tuple[list[int], str, float]] = []
        used_ocr = False

        if self._ocr_engine is not None:
            try:
                res, _ = self._ocr_engine(bgr)
                used_ocr = True
                if res:
                    for item in res:
                        pts = np.asarray(item[0], dtype=np.float32)
                        x1 = int(max(0, np.min(pts[:, 0])))
                        y1 = int(max(0, np.min(pts[:, 1])))
                        x2 = int(min(bgr.shape[1], np.max(pts[:, 0])))
                        y2 = int(min(bgr.shape[0], np.max(pts[:, 1])))
                        text = str(item[1]).strip()
                        conf = float(item[2])
                        if text and x2 > x1 and y2 > y1:
                            ocr_items.append(([x1, y1, x2, y2], text, conf))
            except Exception:  # noqa: BLE001
                used_ocr = False

        # Morphological text-box fallback for layout/background discontinuity if OCR didn't produce boxes
        boxes_for_layout = [b for b, _, _ in ocr_items]
        if not boxes_for_layout and HAS_CV2:
            gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
            thr = cv2.adaptiveThreshold(
                gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY_INV, 21, 10
            )
            kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (15, 3))
            dilated = cv2.dilate(thr, kernel, iterations=1)
            n_lbl, _, stats, _ = cv2.connectedComponentsWithStats(dilated, connectivity=8)
            h_img, w_img = gray.shape
            for lbl in range(1, n_lbl):
                bx, by, bw, bh, area = [int(v) for v in stats[lbl]]
                if 18 <= bw <= w_img * 0.85 and 8 <= bh <= h_img * 0.25 and area >= 80:
                    boxes_for_layout.append([bx, by, bx + bw, by + bh])

        reasons: list[str] = []
        if not boxes_for_layout and not HAS_CV2:
            return ocr_items, 0.5, 0.0, [], used_ocr
        if len(boxes_for_layout) == 0:
            reasons.append("No readable text layout regions detected on ID image")
            return ocr_items, 0.15, 0.0, reasons, used_ocr
        if len(boxes_for_layout) < 2:
            reasons.append("Insufficient text layout regions detected on ID image")
            return ocr_items, 0.35, 0.0, reasons, used_ocr

        heights = np.array([b[3] - b[1] for b in boxes_for_layout], dtype=np.float32)
        med_h = float(np.median(heights))
        iqr_h = float(np.percentile(heights, 75) - np.percentile(heights, 25))
        font_cv = float(np.std(heights) / (np.mean(heights) + 1e-5))
        # Also check extreme outlier heights relative to median
        outlier_frac = float(np.mean(np.abs(heights - med_h) > max(6.0, 0.75 * med_h)))

        # Row collinearity check: group boxes with similar y-centers
        y_centers = sorted([(0.5 * (b[1] + b[3]), b) for b in boxes_for_layout], key=lambda t: t[0])
        rows: list[list[list[int]]] = []
        for yc, b in y_centers:
            if not rows or abs(yc - 0.5 * (rows[-1][0][1] + rows[-1][0][3])) > max(8.0, med_h * 0.6):
                rows.append([b])
            else:
                rows[-1].append(b)

        row_jitters: list[float] = []
        for row in rows:
            if len(row) >= 2:
                ys = [0.5 * (b[1] + b[3]) for b in row]
                row_jitters.append(float(np.std(ys)) / max(1.0, med_h))
        mean_row_jitter = float(np.mean(row_jitters)) if row_jitters else 0.0

        # Local background brightness & ELA discontinuity around interior text boxes (detects spliced text patches)
        gray_img = bgr_to_gray(bgr).astype(np.float32)
        h_img, w_img = gray_img.shape
        interior_boxes = [b for b in boxes_for_layout if b[1] >= int(0.18 * h_img) and b[3] <= int(0.84 * h_img)]
        splice_boxes = interior_boxes if interior_boxes else boxes_for_layout
        bg_jumps: list[float] = []
        ela_jumps: list[float] = []
        for x1, y1, x2, y2 in splice_boxes[:25]:
            ix1, iy1 = max(0, x1 - 2), max(0, y1 - 2)
            ix2, iy2 = min(w_img, x2 + 2), min(h_img, y2 + 2)
            ox1, oy1 = max(0, x1 - 12), max(0, y1 - 12)
            ox2, oy2 = min(w_img, x2 + 12), min(h_img, y2 + 12)
            inner_patch = gray_img[iy1:iy2, ix1:ix2]
            outer_patch = gray_img[oy1:oy2, ox1:ox2]
            if inner_patch.size < 20 or outer_patch.size <= inner_patch.size + 20:
                continue
            # Compare upper-quartile background brightness (avoiding dark ink strokes)
            in_bg = float(np.percentile(inner_patch, 80))
            out_bg = float(np.percentile(outer_patch, 80))
            bg_jumps.append(abs(in_bg - out_bg))

            in_ela = float(np.mean(diff_gray[iy1:iy2, ix1:ix2]))
            out_ela = float(np.mean(diff_gray[oy1:oy2, ox1:ox2]))
            ela_jumps.append(abs(in_ela - out_ela) / (out_ela + 0.5))

        max_bg_jump = float(np.max(bg_jumps)) if bg_jumps else 0.0
        max_ela_jump = float(np.max(ela_jumps)) if ela_jumps else 0.0

        splice_score = float(
            np.clip(
                0.55 * np.clip((max_bg_jump - 14.0) / 36.0, 0.0, 1.0)
                + 0.45 * np.clip((max_ela_jump - 0.46) / 0.8, 0.0, 1.0),
                0.0,
                1.0,
            )
        )
        layout_anomaly = float(
            np.clip(
                0.35 * np.clip((font_cv - 0.48) / 0.55, 0.0, 1.0)
                + 0.25 * np.clip((mean_row_jitter - 0.22) / 0.40, 0.0, 1.0)
                + 0.40 * splice_score
                + 0.10 * np.clip((iqr_h / max(1.0, med_h) - 0.7) / 0.8, 0.0, 1.0)
                + 0.10 * max(0.0, outlier_frac - 0.35),
                0.0,
                1.0,
            )
        )
        ocr_layout_score = float(np.clip(1.0 - layout_anomaly, 0.0, 1.0))

        if splice_score >= 0.45:
            reasons.append("Text-box local background / ELA discontinuity suggests spliced text")
        if mean_row_jitter >= 0.32:
            reasons.append("Inconsistent text baseline collinearity across ID rows")
        if font_cv >= 0.65:
            reasons.append("Unusual font-height variance across extracted document fields")

        return ocr_items, ocr_layout_score, splice_score, reasons, used_ocr

    def _compute_ai_generated_score(self, bgr: np.ndarray) -> tuple[float, list[str]]:
        """Detect AI-synthesized ID cards via FFT spectral roll-off & sensor noise residual."""
        gray = bgr_to_gray(bgr).astype(np.float32)
        h, w = gray.shape
        if max(h, w) > 1024:
            scale = 1024.0 / float(max(h, w))
            gray = resize_image(
                gray,
                (max(64, int(w * scale)), max(64, int(h * scale))),
            ).astype(np.float32)
            h, w = gray.shape

        # 1. Sensor noise residual via 3x3 median subtraction at native resolution
        u8_gray = np.clip(gray, 0, 255).astype(np.uint8)
        if HAS_CV2:
            med = cv2.medianBlur(u8_gray, 3).astype(np.float32)
        else:
            med = np.asarray(
                Image.fromarray(u8_gray).filter(ImageFilter.MedianFilter(size=3)),
                dtype=np.float32,
            )
        residual = np.abs(gray - med)
        # Inspect low-gradient card background regions (edges excluded; <= handles 0-gradient smooth regions)
        gx, gy = sobel_gradients(gray)
        grad = np.hypot(gx, gy)
        flat_mask = grad <= float(np.percentile(grad, 45))
        flat_noise_std = float(np.std(residual[flat_mask])) if np.any(flat_mask) else float(np.std(residual))
        # Real scanned/photographed IDs retain micro-texture; clean digital/AI smooth regions have ~0 noise
        low_noise_score = float(np.clip((1.1 - flat_noise_std) / 1.1, 0.0, 1.0))

        # 2. High-frequency FFT roll-off at native resolution
        win = np.outer(np.hanning(h), np.hanning(w)).astype(np.float32)
        spec = np.fft.fftshift(np.fft.fft2((gray - float(np.mean(gray))) * win))
        mag = np.log1p(np.abs(spec))
        yy, xx = np.ogrid[:h, :w]
        rr = np.sqrt(((yy - h / 2.0) / max(1.0, h / 2.0)) ** 2 + ((xx - w / 2.0) / max(1.0, w / 2.0)) ** 2)
        mid = mag[(rr >= 0.15) & (rr < 0.40)]
        high = mag[(rr >= 0.45) & (rr <= 0.85)]
        hf_ratio = float(np.mean(high)) / (float(np.mean(mid)) + 1e-5) if mid.size and high.size else 0.7
        rolloff_score = float(np.clip((0.79 - hf_ratio) / 0.16, 0.0, 1.0))

        ai_score = float(np.clip(0.55 * low_noise_score + 0.45 * rolloff_score, 0.0, 1.0))
        reasons: list[str] = []
        if ai_score >= 0.62:
            reasons.append("Synthetic/AI-style smooth sensor noise & high-frequency spectral roll-off")
        return ai_score, reasons

    def _cross_check_form(
        self,
        form_data: dict[str, Any],
        ocr_items: list[tuple[list[int], str, float]],
    ) -> tuple[float, bool, bool, bool, list[str], Optional[str], Optional[str]]:
        """Cross-check OCR text against applicant form fields using rapidfuzz & regex."""
        id_type = str(form_data.get("id_type", "pan")).lower()
        form_id = str(form_data.get("id_number", "")).strip()
        form_name = str(form_data.get("applicant_name", "")).strip()
        form_dob_raw = str(form_data.get("dob", "")).strip()
        form_dob = normalize_dob(form_dob_raw) or form_dob_raw

        id_format_valid = validate_id_number(id_type, form_id) if form_id else True
        discrepancies: list[str] = []
        if form_id and not id_format_valid:
            if id_type == "aadhaar":
                discrepancies.append("Aadhaar Verhoeff checksum invalid")
            elif id_type == "pan":
                discrepancies.append("PAN format or 4th-character holder code invalid")
            else:
                discrepancies.append(f"{id_type.upper()} ID format invalid")

        ocr_lines = [text for _, text, _ in ocr_items]
        full_ocr = " ".join(ocr_lines)
        full_ocr_upper = full_ocr.upper()
        has_form_fields = bool(form_name or form_dob or form_id)

        if not ocr_lines:
            if has_form_fields:
                discrepancies.append("No readable OCR text extracted from ID image")
                return 0.0, False, False, id_format_valid, discrepancies, None, None
            return 1.0, True, True, id_format_valid, discrepancies, None, None

        # 1. Name fuzzy match (best line match or token_set_ratio over full text)
        name_match_score = 1.0
        if form_name:
            form_name_l = form_name.lower()
            form_name_compact = re.sub(r"\s+", "", form_name_l)
            best_ratio = fuzz.token_set_ratio(form_name_l, full_ocr.lower()) / 100.0
            for line in ocr_lines:
                line_l = line.lower()
                line_compact = re.sub(r"\s+", "", line_l)
                line_ratio = max(
                    fuzz.token_sort_ratio(form_name_l, line_l) / 100.0,
                    fuzz.ratio(form_name_l, line_l) / 100.0,
                    fuzz.ratio(form_name_compact, line_compact) / 100.0,
                )
                if line_ratio > best_ratio:
                    best_ratio = line_ratio
            name_match_score = float(np.clip(best_ratio, 0.0, 1.0))
            if name_match_score < 0.90:
                discrepancies.append(f"name {round(name_match_score * 100)}% match")

        # 2. DOB extraction & comparison
        dob_match = True
        extracted_dob: Optional[str] = None
        found_dobs: list[str] = []
        for m in _DATE_REGEX.findall(full_ocr):
            norm = normalize_dob(m)
            if norm:
                found_dobs.append(norm)
        if found_dobs:
            extracted_dob = found_dobs[0]
            if form_dob:
                dob_match = form_dob in found_dobs
                if not dob_match:
                    discrepancies.append(f"DOB differs: form {form_dob} vs ID {extracted_dob}")

        # 3. ID number extraction & comparison
        id_num_match = True
        extracted_id: Optional[str] = None
        pan_matches = _PAN_SEARCH_REGEX.findall(full_ocr_upper)
        aadhaar_matches = [re.sub(r"[\s-]+", "", m) for m in _AADHAAR_SEARCH_REGEX.findall(full_ocr_upper)]
        candidates = pan_matches if id_type == "pan" else (aadhaar_matches if id_type == "aadhaar" else pan_matches + aadhaar_matches)
        if not candidates:
            candidates = pan_matches + aadhaar_matches

        clean_form_id = re.sub(r"[\s-]+", "", form_id.upper())
        if candidates and clean_form_id:
            extracted_id = candidates[0]
            id_num_match = clean_form_id in candidates
            if not id_num_match:
                discrepancies.append(f"ID number differs: form {clean_form_id} vs ID {extracted_id}")
            elif not validate_id_number(id_type, extracted_id):
                id_format_valid = False
                if f"{id_type.upper()}" not in " ".join(discrepancies):
                    discrepancies.append(f"Extracted {id_type.upper()} checksum/pattern invalid")

        return (
            round(name_match_score, 4),
            dob_match,
            id_num_match,
            id_format_valid,
            discrepancies,
            extracted_id,
            extracted_dob,
        )

    def detect(self, payload: DetectorInput) -> SignalResult:
        t0 = time.perf_counter()
        raw_bytes = payload.id_image_bytes
        bgr = decode_image_bytes(raw_bytes)

        if bgr is None or raw_bytes is None:
            latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
            id_type = str(payload.form_data.get("id_type", "pan")).lower()
            form_id = str(payload.form_data.get("id_number", ""))
            id_format_valid = validate_id_number(id_type, form_id) if form_id else False
            return SignalResult(
                detector_name=self.name,
                category=self.category,
                score=0.55 if id_format_valid else 0.75,
                confidence=0.25,
                reasons=["Missing or unreadable ID document image"],
                details={
                    "doc_tamper_score": 0.5,
                    "exif_anomaly_score": 0.3,
                    "ocr_layout_score": 0.5,
                    "id_format_valid": id_format_valid,
                    "ai_generated_doc_score": 0.3,
                    "name_match_score": 0.5,
                    "dob_match": True,
                    "id_num_match": True,
                    "discrepancies": [] if id_format_valid else ["ID format/checksum invalid"],
                    "ocr_text": "",
                    "ocr_available": self._ocr_engine is not None,
                    "ocr_line_count": 0,
                    "ela_stats": {},
                    "exif_software": None,
                    "extracted_id_number": None,
                    "extracted_dob": None,
                },
                detector_mode=self.mode,
                latency_ms=latency_ms,
            )

        heatmap_b64, ela_stats, diff_gray, ela_score = self._compute_ela(raw_bytes, bgr)
        exif_score, exif_reasons, software_found = self._inspect_exif(raw_bytes)
        ocr_items, ocr_layout_score, splice_score, layout_reasons, used_ocr = (
            self._run_ocr_and_layout(bgr, diff_gray)
        )
        ai_score, ai_reasons = self._compute_ai_generated_score(bgr)

        (
            name_match_score,
            dob_match,
            id_num_match,
            id_format_valid,
            discrepancies,
            extracted_id,
            extracted_dob,
        ) = self._cross_check_form(payload.form_data, ocr_items)

        doc_tamper_score = float(
            np.clip(
                0.42 * ela_score
                + 0.28 * splice_score
                + 0.18 * (1.0 - ocr_layout_score)
                + 0.12 * exif_score,
                0.0,
                1.0,
            )
        )
        if not ocr_items and ocr_layout_score <= 0.35:
            doc_tamper_score = float(max(doc_tamper_score, 0.55))

        mismatch_penalty = 0.0
        if not id_format_valid:
            mismatch_penalty += 0.35
        if not dob_match:
            mismatch_penalty += 0.28
        if not id_num_match:
            mismatch_penalty += 0.32
        if name_match_score < 0.85:
            mismatch_penalty += 0.25 * (1.0 - name_match_score)

        overall_risk = float(
            np.clip(
                0.45 * doc_tamper_score
                + 0.20 * ai_score
                + 0.15 * exif_score
                + min(0.55, mismatch_penalty),
                0.0,
                1.0,
            )
        )

        reasons: list[str] = []
        if ela_score >= 0.45:
            reasons.append(
                f"Localized ELA compression anomaly detected (spike={ela_stats.get('ela_spike_ratio', 0):.2f})"
            )
        reasons.extend(exif_reasons)
        reasons.extend(layout_reasons)
        reasons.extend(ai_reasons)
        reasons.extend(discrepancies)
        if not reasons:
            reasons.append("Document ELA, layout, metadata, format, and form cross-checks passed")

        confidence = 0.72 + (0.15 if used_ocr and ocr_items else 0.0) + (0.05 if heatmap_b64 else 0.0)
        if not ocr_items and ocr_layout_score <= 0.35:
            confidence = min(confidence, 0.45)
        confidence = float(np.clip(confidence, 0.0, 0.96))

        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        return SignalResult(
            detector_name=self.name,
            category=self.category,
            score=round(overall_risk, 4),
            confidence=round(confidence, 4),
            reasons=reasons,
            details={
                "doc_tamper_score": round(doc_tamper_score, 4),
                "ela_score": round(ela_score, 4),
                "splice_score": round(splice_score, 4),
                "exif_anomaly_score": round(exif_score, 4),
                "ocr_layout_score": round(ocr_layout_score, 4),
                "id_format_valid": bool(id_format_valid),
                "ai_generated_doc_score": round(ai_score, 4),
                "name_match_score": round(name_match_score, 4),
                "dob_match": bool(dob_match),
                "id_num_match": bool(id_num_match),
                "discrepancies": discrepancies,
                "ocr_text": " | ".join(t for _, t, _ in ocr_items),
                "ocr_available": used_ocr,
                "ocr_line_count": len(ocr_items),
                "ela_stats": ela_stats,
                "exif_software": software_found,
                "extracted_id_number": extracted_id,
                "extracted_dob": extracted_dob,
            },
            detector_mode=self.mode,
            latency_ms=latency_ms,
            artifacts={"ela_heatmap_b64": heatmap_b64} if heatmap_b64 else {},
        )
