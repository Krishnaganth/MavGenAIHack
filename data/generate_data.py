"""Seeded synthetic dataset & fixture generator for SentinelKYC.

Generates strictly synthetic pilot data (ZERO real PII; mock identities only):
1. Liveness / Deepfake Eval Set (40 genuine + 40 fake multi-frame PNG sequences)
2. Document Eval Set (30 clean + 30 tampered mock ID cards + paired selfies)
3. ~500 Synthetic Application Records spanning 30 days with 6 planted mule rings
4. 3 Guided Demo Scenarios (demo_genuine, demo_forged_id, demo_mule_ring)

Saves into `data/samples/` and mirrors identically into `tests/fixtures/`.
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import random
import re
import shutil
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SEED = 42
DATASET_NOTICE = "SYNTHETIC PILOT DATA - MOCK IDS ONLY"
ANCHOR_TIME = datetime(2026, 11, 27, 17, 0, 0, tzinfo=timezone.utc)

PROJECT_ROOT = Path(__file__).resolve().parent.parent
SAMPLES_DIR = PROJECT_ROOT / "data" / "samples"
FIXTURES_DIR = PROJECT_ROOT / "tests" / "fixtures"

# ---------------------------------------------------------------------------
# Verhoeff Checksum (genuine Aadhaar 12-digit validation/generation)
# ---------------------------------------------------------------------------

_VERHOEFF_D = (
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

_VERHOEFF_P = (
    (0, 1, 2, 3, 4, 5, 6, 7, 8, 9),
    (1, 5, 7, 6, 2, 8, 3, 0, 9, 4),
    (5, 8, 0, 3, 7, 9, 6, 1, 4, 2),
    (8, 9, 1, 6, 0, 4, 3, 5, 2, 7),
    (9, 4, 5, 3, 1, 2, 6, 8, 7, 0),
    (4, 2, 8, 6, 5, 7, 3, 9, 0, 1),
    (2, 7, 9, 3, 8, 0, 6, 4, 1, 5),
    (7, 0, 4, 6, 9, 1, 3, 2, 5, 8),
)

_VERHOEFF_INV = (0, 4, 3, 2, 1, 5, 6, 7, 8, 9)


def compute_verhoeff_digit(partial_digits: str) -> str:
    """Compute the Verhoeff check digit for a numeric string."""
    c = 0
    for i, ch in enumerate(reversed(partial_digits)):
        c = _VERHOEFF_D[c][_VERHOEFF_P[(i + 1) % 8][int(ch)]]
    return str(_VERHOEFF_INV[c])


def verify_verhoeff(full_digits: str) -> bool:
    """Return True if full_digits passes Verhoeff checksum."""
    if not full_digits or not full_digits.isdigit():
        return False
    c = 0
    for i, ch in enumerate(reversed(full_digits)):
        c = _VERHOEFF_D[c][_VERHOEFF_P[i % 8][int(ch)]]
    return c == 0


def generate_valid_aadhaar(rng: random.Random) -> str:
    """Generate a synthetic 12-digit Aadhaar-style ID with valid Verhoeff digit."""
    first = str(rng.randint(2, 9))
    middle = "".join(str(rng.randint(0, 9)) for _ in range(10))
    prefix = first + middle
    return prefix + compute_verhoeff_digit(prefix)


def generate_invalid_aadhaar(rng: random.Random) -> str:
    """Generate a synthetic 12-digit ID guaranteed to FAIL Verhoeff checksum."""
    valid = generate_valid_aadhaar(rng)
    bad_last = str((int(valid[-1]) + rng.randint(1, 9)) % 10)
    candidate = valid[:-1] + bad_last
    assert not verify_verhoeff(candidate)
    return candidate


PAN_REGEX = re.compile(r"^[A-Z]{5}[0-9]{4}[A-Z]$")


def generate_valid_pan(rng: random.Random) -> str:
    letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"
    p1 = "".join(rng.choice(letters) for _ in range(3))
    p2 = rng.choice("PCHFATBLJG")
    p3 = rng.choice(letters)
    digits = "".join(str(rng.randint(0, 9)) for _ in range(4))
    p4 = rng.choice(letters)
    pan = f"{p1}{p2}{p3}{digits}{p4}"
    assert PAN_REGEX.match(pan)
    return pan


def generate_invalid_pan(rng: random.Random) -> str:
    # Violates ^[A-Z]{5}[0-9]{4}[A-Z]$ clearly
    choice = rng.randint(0, 2)
    if choice == 0:
        return f"12{''.join(rng.choice('ABCDEF') for _ in range(3))}{rng.randint(1000,9999)}9"
    if choice == 1:
        return f"MOCK{rng.randint(10000,99999)}X"
    return f"SYNTH{rng.randint(1000,9999)}7"


# ---------------------------------------------------------------------------
# Synthetic Personas & Font Utilities
# ---------------------------------------------------------------------------

FIRST_NAMES = [
    "Aarav", "Vivaan", "Aditya", "Diya", "Ananya", "Ishaan", "Kavya", "Rohan",
    "Meera", "Siddharth", "Neha", "Vikram", "Priya", "Arjun", "Sneha", "Karan",
    "Pooja", "Rahul", "Nisha", "Dev", "Tanvi", "Nikhil", "Riya", "Varun",
    "Shreya", "Gaurav", "Aditi", "Manish", "Swati", "Kunal", "Tara", "Suresh",
]

LAST_NAMES = [
    "Sharma", "Verma", "Patel", "Nair", "Iyer", "Reddy", "Kulkarni", "Mehta",
    "Gupta", "Joshi", "Rao", "Singh", "Desai", "Bhat", "Malhotra", "Kapoor",
    "Menon", "Choudhary", "Agarwal", "Banerjee", "Das", "Mishra", "Saxena", "Bose",
]

REGIONS = ["north", "south", "east", "west"]
LIGHTING_SEGMENTS = ["low_light", "normal", "bright"]
DEVICE_CLASSES = ["budget_android", "midrange_android", "ios", "desktop_web"]
PRODUCT_TYPES = ["savings_account", "loan", "wallet"]


def _load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = []
    if bold:
        candidates.extend([
            "C:/Windows/Fonts/arialbd.ttf",
            "C:/Windows/Fonts/segoeuib.ttf",
            "C:/Windows/Fonts/calibrib.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ])
    else:
        candidates.extend([
            "C:/Windows/Fonts/arial.ttf",
            "C:/Windows/Fonts/segoeui.ttf",
            "C:/Windows/Fonts/calibri.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ])
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except OSError:
                continue
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


@dataclass
class FacePersona:
    skin_rgb: tuple[int, int, int]
    hair_rgb: tuple[int, int, int]
    shirt_rgb: tuple[int, int, int]
    bg_rgb: tuple[int, int, int]
    face_width_scale: float
    face_height_scale: float
    eye_spacing_scale: float
    nose_length_scale: float
    smile_curve: float
    hair_style: int  # 0=short, 1=parted, 2=full


def _sample_persona(rng: random.Random) -> FacePersona:
    skin_palettes = [
        (228, 186, 152),
        (210, 162, 124),
        (190, 140, 102),
        (162, 114, 78),
        (132, 88, 58),
        (238, 200, 174),
    ]
    hair_palettes = [
        (28, 24, 22),
        (48, 34, 24),
        (72, 48, 32),
        (38, 36, 40),
        (92, 68, 46),
    ]
    shirt_palettes = [
        (45, 78, 120),
        (60, 105, 84),
        (115, 58, 64),
        (78, 72, 108),
        (55, 65, 75),
        (132, 92, 52),
    ]
    bg_palettes = [
        (214, 218, 224),
        (202, 212, 208),
        (222, 214, 204),
        (192, 198, 212),
        (210, 204, 198),
    ]
    return FacePersona(
        skin_rgb=rng.choice(skin_palettes),
        hair_rgb=rng.choice(hair_palettes),
        shirt_rgb=rng.choice(shirt_palettes),
        bg_rgb=rng.choice(bg_palettes),
        face_width_scale=rng.uniform(0.92, 1.08),
        face_height_scale=rng.uniform(0.94, 1.06),
        eye_spacing_scale=rng.uniform(0.92, 1.08),
        nose_length_scale=rng.uniform(0.92, 1.08),
        smile_curve=rng.uniform(0.5, 1.4),
        hair_style=rng.randint(0, 2),
    )


def render_synthetic_face(
    persona: FacePersona,
    size: int = 256,
    dx: float = 0.0,
    dy: float = 0.0,
    tilt_deg: float = 0.0,
    eye_openness: float = 1.0,
    lighting: str = "normal",
    np_rng: np.random.Generator | None = None,
    add_sensor_noise: bool = True,
    add_skin_texture: bool = True,
) -> np.ndarray:
    """Render a realistic 256x256 RGB uint8 synthetic face image with natural shading & landmarks."""
    if np_rng is None:
        np_rng = np.random.default_rng(SEED)

    # Background with smooth wall gradient
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    bg = np.zeros((size, size, 3), dtype=np.float32)
    grad = 1.0 - 0.14 * ((yy / size) - 0.3) ** 2 - 0.10 * ((xx / size) - 0.5) ** 2
    for c in range(3):
        bg[:, :, c] = persona.bg_rgb[c] * grad

    img = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(img, "RGBA")

    cx = size * 0.5 + dx
    cy = size * 0.48 + dy
    fw = size * 0.25 * persona.face_width_scale
    fh = size * 0.32 * persona.face_height_scale

    # Shoulders & shirt
    sh_top = cy + fh * 0.95
    draw.ellipse(
        [cx - fw * 1.9, sh_top, cx + fw * 1.9, size * 1.35],
        fill=(*persona.shirt_rgb, 255),
    )
    # Neck with under-chin shadow
    neck_color = tuple(max(0, int(c * 0.86)) for c in persona.skin_rgb)
    draw.rectangle(
        [cx - fw * 0.34, cy + fh * 0.65, cx + fw * 0.34, sh_top + size * 0.08],
        fill=(*neck_color, 255),
    )
    draw.ellipse(
        [cx - fw * 0.38, cy + fh * 0.68, cx + fw * 0.38, cy + fh * 1.05],
        fill=(max(0, neck_color[0] - 25), max(0, neck_color[1] - 25), max(0, neck_color[2] - 22), 180),
    )

    # Back hair volume
    if persona.hair_style == 2:
        draw.ellipse(
            [cx - fw * 1.18, cy - fh * 1.16, cx + fw * 1.18, cy + fh * 0.65],
            fill=(*persona.hair_rgb, 255),
        )
    else:
        draw.ellipse(
            [cx - fw * 1.08, cy - fh * 1.10, cx + fw * 1.08, cy + fh * 0.12],
            fill=(*persona.hair_rgb, 255),
        )

    # Ears
    ear_color = tuple(max(0, int(c * 0.90)) for c in persona.skin_rgb)
    for side in (-1, 1):
        ex = cx + side * fw * 0.96
        ey = cy + fh * 0.02
        draw.ellipse([ex - fw * 0.14, ey - fh * 0.20, ex + fw * 0.14, ey + fh * 0.22], fill=(*ear_color, 255))

    # Face oval
    draw.ellipse(
        [cx - fw, cy - fh, cx + fw, cy + fh],
        fill=(*persona.skin_rgb, 255),
    )

    # Convert to numpy for smooth 3D skin shading & pore micro-texture before crisp facial features
    arr = np.asarray(img).astype(np.float32)

    # Radial 3D facial illumination (brighter forehead/cheeks/nose bridge, softer jaw perimeter)
    face_mask = (((xx - cx) / max(fw, 1.0)) ** 2 + ((yy - cy) / max(fh, 1.0)) ** 2) <= 1.0
    norm_r2 = ((xx - (cx - fw * 0.10)) / max(fw, 1.0)) ** 2 + ((yy - (cy - fh * 0.15)) / max(fh, 1.0)) ** 2
    shading = np.clip(1.09 - 0.26 * norm_r2, 0.72, 1.10)
    # Subtle warm cheek blush
    for side in (-1, 1):
        ch_x = cx + side * fw * 0.45
        ch_y = cy + fh * 0.18
        d2 = ((xx - ch_x) / (fw * 0.35)) ** 2 + ((yy - ch_y) / (fh * 0.25)) ** 2
        blush = np.exp(-d2 * 1.5) * face_mask
        arr[:, :, 0] += blush * 11.0
        arr[:, :, 1] -= blush * 3.0
        arr[:, :, 2] -= blush * 4.0

    for c in range(3):
        arr[:, :, c] = np.where(face_mask, arr[:, :, c] * shading, arr[:, :, c])

    if add_skin_texture:
        # Multi-scale skin micro-texture (pores + fine natural skin grain)
        fine_tex = np_rng.normal(0.0, 3.2, size=(size, size)).astype(np.float32)
        mid_tex = cv2.GaussianBlur(np_rng.normal(0.0, 5.5, size=(size, size)).astype(np.float32), (5, 5), 1.1)
        skin_grain = (fine_tex + mid_tex) * face_mask.astype(np.float32)
        for c in range(3):
            arr[:, :, c] += skin_grain

    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(img, "RGBA")

    # Hair bangs / hairline on top of forehead
    if persona.hair_style == 0:
        draw.chord(
            [cx - fw * 1.04, cy - fh * 1.12, cx + fw * 1.04, cy - fh * 0.25],
            start=180,
            end=360,
            fill=(*persona.hair_rgb, 255),
        )
    elif persona.hair_style == 1:
        draw.chord(
            [cx - fw * 1.05, cy - fh * 1.12, cx + fw * 0.45, cy - fh * 0.22],
            start=180,
            end=360,
            fill=(*persona.hair_rgb, 255),
        )
        draw.chord(
            [cx - fw * 0.15, cy - fh * 1.10, cx + fw * 1.05, cy - fh * 0.28],
            start=180,
            end=360,
            fill=(*persona.hair_rgb, 255),
        )
    else:
        draw.chord(
            [cx - fw * 1.06, cy - fh * 1.14, cx + fw * 1.06, cy - fh * 0.18],
            start=180,
            end=360,
            fill=(*persona.hair_rgb, 255),
        )

    # Eyebrows & Eyes
    eye_y = cy - fh * 0.14
    eye_dx = fw * 0.38 * persona.eye_spacing_scale
    eye_rx = fw * 0.19
    eye_ry_max = fh * 0.095
    eye_ry = max(1.2, eye_ry_max * max(0.06, min(1.0, eye_openness)))

    brow_color = tuple(max(0, int(c * 0.9)) for c in persona.hair_rgb)
    for side in (-1, 1):
        ex = cx + side * eye_dx
        # Eyebrow
        draw.arc(
            [ex - eye_rx * 1.25, eye_y - fh * 0.18, ex + eye_rx * 1.25, eye_y - fh * 0.02],
            start=195,
            end=345,
            fill=(*brow_color, 235),
            width=max(2, int(size * 0.015)),
        )
        # Eye socket subtle shadow
        draw.ellipse(
            [ex - eye_rx * 1.15, eye_y - eye_ry_max * 1.4, ex + eye_rx * 1.15, eye_y + eye_ry_max * 1.3],
            fill=(max(0, persona.skin_rgb[0] - 28), max(0, persona.skin_rgb[1] - 28), max(0, persona.skin_rgb[2] - 24), 70),
        )
        if eye_openness > 0.28:
            # Sclera
            draw.ellipse([ex - eye_rx, eye_y - eye_ry, ex + eye_rx, eye_y + eye_ry], fill=(242, 242, 244, 255))
            # Iris + pupil
            iris_r = min(eye_rx * 0.56, eye_ry * 0.95)
            draw.ellipse([ex - iris_r, eye_y - iris_r, ex + iris_r, eye_y + iris_r], fill=(54, 38, 28, 255))
            pup_r = iris_r * 0.52
            draw.ellipse([ex - pup_r, eye_y - pup_r, ex + pup_r, eye_y + pup_r], fill=(14, 14, 16, 255))
            # Catchlight
            cl_r = max(1.0, pup_r * 0.45)
            draw.ellipse([ex - pup_r * 0.6, eye_y - pup_r * 0.7, ex - pup_r * 0.6 + cl_r * 2, eye_y - pup_r * 0.7 + cl_r * 2], fill=(255, 255, 255, 230))
            # Upper eyelid lash line
            draw.arc([ex - eye_rx, eye_y - eye_ry, ex + eye_rx, eye_y + eye_ry], start=185, end=355, fill=(28, 22, 20, 240), width=max(1, int(size * 0.009)))
        else:
            # Blinking closed eyelid line
            draw.arc([ex - eye_rx, eye_y - eye_ry_max * 0.4, ex + eye_rx, eye_y + eye_ry_max * 0.7], start=10, end=170, fill=(32, 24, 22, 245), width=max(2, int(size * 0.011)))

    # Nose bridge highlight & nostrils
    nose_top = cy - fh * 0.08
    nose_bot = cy + fh * 0.26 * persona.nose_length_scale
    nose_hi = tuple(min(255, c + 16) for c in persona.skin_rgb)
    nose_sh = tuple(max(0, c - 36) for c in persona.skin_rgb)
    draw.line([(cx, nose_top), (cx, nose_bot - fh * 0.04)], fill=(*nose_hi, 140), width=max(2, int(fw * 0.09)))
    draw.arc([cx - fw * 0.16, nose_bot - fh * 0.07, cx + fw * 0.16, nose_bot + fh * 0.05], start=15, end=165, fill=(*nose_sh, 190), width=max(2, int(size * 0.008)))

    # Mouth / Lips
    mouth_y = cy + fh * 0.50
    mouth_w = fw * 0.38
    lip_upper = (
        max(0, int(persona.skin_rgb[0] * 0.78 + 30)),
        max(0, int(persona.skin_rgb[1] * 0.56 + 15)),
        max(0, int(persona.skin_rgb[2] * 0.56 + 18)),
    )
    lip_lower = tuple(min(255, int(c * 1.08)) for c in lip_upper)
    draw.polygon(
        [
            (cx - mouth_w, mouth_y),
            (cx - mouth_w * 0.35, mouth_y - fh * 0.045),
            (cx, mouth_y - fh * 0.025),
            (cx + mouth_w * 0.35, mouth_y - fh * 0.045),
            (cx + mouth_w, mouth_y),
            (cx, mouth_y + fh * 0.02 * persona.smile_curve),
        ],
        fill=(*lip_upper, 225),
    )
    draw.chord(
        [cx - mouth_w * 0.92, mouth_y - fh * 0.03, cx + mouth_w * 0.92, mouth_y + fh * 0.11],
        start=0,
        end=180,
        fill=(*lip_lower, 220),
    )
    draw.arc(
        [cx - mouth_w, mouth_y - fh * 0.03, cx + mouth_w, mouth_y + fh * 0.05 * persona.smile_curve],
        start=10,
        end=170,
        fill=(65, 32, 32, 180),
        width=max(1, int(size * 0.007)),
    )

    if abs(tilt_deg) > 0.05:
        img = img.rotate(tilt_deg, resample=Image.Resampling.BILINEAR, fillcolor=persona.bg_rgb)

    out = np.asarray(img).astype(np.float32)

    # Lighting adjustment
    if lighting == "low_light":
        out = out * 0.62 + 8.0
    elif lighting == "bright":
        out = out * 1.14 + 10.0

    # Natural camera sensor noise
    if add_sensor_noise:
        sigma = 3.6 if lighting == "low_light" else 2.2
        out += np_rng.normal(0.0, sigma, size=out.shape).astype(np.float32)

    return np.clip(out, 0, 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# 1. Deepfake / Replay Eval Set (40 genuine + 40 fake x 6 frames)
# ---------------------------------------------------------------------------


def _apply_face_swap_artifact(
    base_frame: np.ndarray,
    donor_frame: np.ndarray,
    size: int,
    shift_x: int,
    shift_y: int,
) -> np.ndarray:
    """Blend donor inner face onto base outer face with YCbCr chrominance shift & seam."""
    out = base_frame.copy().astype(np.float32)
    donor_shifted = np.roll(donor_frame, shift=(shift_y, shift_x), axis=(0, 1)).astype(np.float32)

    # Convert donor slightly in YCbCr chrominance to create realistic color mismatch
    donor_ycrcb = cv2.cvtColor(donor_shifted.astype(np.uint8), cv2.COLOR_RGB2YCrCb).astype(np.float32)
    donor_ycrcb[:, :, 1] = np.clip(donor_ycrcb[:, :, 1] + 10.0, 0, 255)
    donor_ycrcb[:, :, 2] = np.clip(donor_ycrcb[:, :, 2] - 8.0, 0, 255)
    donor_tinted = cv2.cvtColor(donor_ycrcb.astype(np.uint8), cv2.COLOR_YCrCb2RGB).astype(np.float32)

    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    cx, cy = size * 0.5, size * 0.50
    rx, ry = size * 0.20, size * 0.24
    dist = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)

    # Sharp-ish blending mask + noticeable seam ring
    mask = np.clip((1.05 - dist) / 0.10, 0.0, 1.0)[:, :, None]
    seam_ring = np.exp(-((dist - 1.0) / 0.045) ** 2)[:, :, None]

    blended = out * (1.0 - mask) + donor_tinted * mask
    # Seam edge halo / high-frequency discontinuity
    blended = blended * (1.0 - 0.18 * seam_ring) + np.array([155.0, 120.0, 110.0]) * (0.18 * seam_ring)
    return np.clip(blended, 0, 255).astype(np.uint8)


def _apply_replay_screen_artifact(
    frame: np.ndarray,
    size: int,
    phase: float,
    np_rng: np.random.Generator,
) -> np.ndarray:
    """Add screen bezel, periodic RGB moire grid, and diagonal specular glare."""
    arr = frame.astype(np.float32)
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)

    # Periodic RGB subpixel / moire interference pattern (strong FFT peaks)
    moire_r = 14.0 * np.sin(2.0 * math.pi * (xx / 6.0 + yy / 18.0) + phase)
    moire_g = 12.0 * np.sin(2.0 * math.pi * (xx / 6.0 - yy / 22.0) + phase + 0.7)
    moire_b = 14.0 * np.sin(2.0 * math.pi * (xx / 5.5 + yy / 15.0) + phase + 1.4)
    arr[:, :, 0] += moire_r
    arr[:, :, 1] += moire_g
    arr[:, :, 2] += moire_b

    # High-frequency horizontal scanlines
    scan = 6.5 * np.sin(2.0 * math.pi * yy / 3.0)
    arr += scan[:, :, None]

    # Diagonal specular glare band on screen glass
    glare_dist = np.abs((xx - size * 0.28) * 0.65 + (yy - size * 0.24) * 0.75)
    glare = 68.0 * np.exp(-(glare_dist / (size * 0.11)) ** 2)
    # Local bright hotspot
    hotspot = 52.0 * np.exp(-(((xx - size * 0.74) ** 2 + (yy - size * 0.22) ** 2) / (2.0 * (size * 0.10) ** 2)))
    arr += (glare + hotspot)[:, :, None]

    # Contrast compression & cool screen color temperature
    arr = arr * 0.90 + 16.0
    arr[:, :, 2] += 8.0

    # Dark screen bezel border (12px)
    bezel = 12
    bezel_color = np.array([18.0, 20.0, 24.0], dtype=np.float32)
    arr[:bezel, :, :] = bezel_color
    arr[-bezel:, :, :] = bezel_color
    arr[:, :bezel, :] = bezel_color
    arr[:, -bezel:, :] = bezel_color

    arr += np_rng.normal(0.0, 1.8, size=arr.shape).astype(np.float32)
    return np.clip(arr, 0, 255).astype(np.uint8)


def _apply_gan_smooth_artifact(frame: np.ndarray, size: int) -> np.ndarray:
    """Over-smooth skin region (suppressed high-frequency detail) + faint upsampling grid."""
    # Repeated bilateral + Gaussian smoothing inside face eliminates natural skin pores/noise
    smooth = cv2.bilateralFilter(frame, d=11, sigmaColor=55, sigmaSpace=55)
    smooth = cv2.GaussianBlur(smooth, (5, 5), 1.35).astype(np.float32)

    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    # Faint 2x upsampling checkerboard artifact typical of transposed conv GANs
    checker = (((xx.astype(int) % 2) * 2 - 1) * ((yy.astype(int) % 2) * 2 - 1)).astype(np.float32) * 1.8
    smooth += checker[:, :, None]

    # Blend heavily so background/face both look waxy and low-noise
    out = frame.astype(np.float32) * 0.15 + smooth * 0.85
    return np.clip(out, 0, 255).astype(np.uint8)


def generate_liveness_frames(
    subtype: str,
    rng: random.Random,
    np_rng: np.random.Generator,
    lighting: str = "normal",
    size: int = 256,
) -> list[np.ndarray]:
    """Generate 6 RGB frames for a given liveness subtype."""
    persona = _sample_persona(rng)
    frames: list[np.ndarray] = []

    if subtype == "genuine":
        blink_curve = [1.0, 0.92, 0.14, 0.18, 0.88, 1.0]
        base_dx = rng.uniform(-3.0, 3.0)
        base_dy = rng.uniform(-2.0, 2.0)
        step_dx = rng.uniform(0.6, 1.4) * rng.choice([-1, 1])
        step_dy = rng.uniform(0.3, 0.9) * rng.choice([-1, 1])
        tilt_step = rng.uniform(0.3, 0.6) * rng.choice([-1, 1])
        for i in range(6):
            frame = render_synthetic_face(
                persona=persona,
                size=size,
                dx=base_dx + i * step_dx,
                dy=base_dy + i * step_dy,
                tilt_deg=(i - 2.5) * tilt_step,
                eye_openness=blink_curve[i],
                lighting=lighting,
                np_rng=np_rng,
                add_sensor_noise=True,
                add_skin_texture=True,
            )
            frames.append(frame)

    elif subtype == "face_swap":
        donor = _sample_persona(rng)
        # Ensure donor skin differs noticeably from host persona
        donor.skin_rgb = (
            min(245, max(90, persona.skin_rgb[0] + rng.choice([-32, 32]))),
            min(220, max(75, persona.skin_rgb[1] + rng.choice([-24, 24]))),
            min(200, max(60, persona.skin_rgb[2] + rng.choice([-20, 20]))),
        )
        for i in range(6):
            host_f = render_synthetic_face(
                persona=persona,
                size=size,
                dx=i * 0.8,
                dy=i * 0.4,
                eye_openness=1.0,
                lighting=lighting,
                np_rng=np_rng,
            )
            donor_f = render_synthetic_face(
                persona=donor,
                size=size,
                dx=0.0,
                dy=0.0,
                eye_openness=1.0,
                lighting=lighting,
                np_rng=np_rng,
            )
            jitter_x = rng.randint(-3, 3)
            jitter_y = rng.randint(-2, 2)
            frames.append(_apply_face_swap_artifact(host_f, donor_f, size, jitter_x, jitter_y))

    elif subtype == "replay_screen":
        static_base = render_synthetic_face(
            persona=persona,
            size=size,
            dx=0.0,
            dy=0.0,
            eye_openness=1.0,  # no blink
            lighting=lighting,
            np_rng=np_rng,
        )
        for i in range(6):
            # Tiny handheld camera tremor + periodic moire + glare + bezel
            tx = rng.randint(-1, 1)
            ty = rng.randint(-1, 1)
            shifted = np.roll(static_base, shift=(ty, tx), axis=(0, 1))
            frames.append(_apply_replay_screen_artifact(shifted, size, phase=i * 0.45, np_rng=np_rng))

    elif subtype == "gan_smooth":
        for i in range(6):
            raw_f = render_synthetic_face(
                persona=persona,
                size=size,
                dx=i * 0.4,
                dy=0.0,
                eye_openness=0.95,  # unblinking
                lighting=lighting,
                np_rng=np_rng,
                add_sensor_noise=False,
                add_skin_texture=False,
            )
            frames.append(_apply_gan_smooth_artifact(raw_f, size))

    elif subtype == "static_photo":
        photo = render_synthetic_face(
            persona=persona,
            size=size,
            dx=0.0,
            dy=0.0,
            eye_openness=1.0,
            lighting=lighting,
            np_rng=np_rng,
            add_sensor_noise=True,
            add_skin_texture=True,
        )
        # Exactly identical static image across all 6 frames (zero blink, zero micro-motion)
        for _ in range(6):
            frames.append(photo.copy())
    else:
        raise ValueError(f"Unknown liveness subtype: {subtype}")

    return frames


def generate_liveness_dataset(
    out_dir: Path,
    rng: random.Random,
    np_rng: np.random.Generator,
) -> dict[str, Any]:
    """Generate 40 genuine + 40 fake multi-frame PNG samples + manifest.json."""
    out_dir.mkdir(parents=True, exist_ok=True)
    specs: list[tuple[int, str]] = [(0, "genuine")] * 40
    for fake_type in ("face_swap", "replay_screen", "gan_smooth", "static_photo"):
        specs.extend([(1, fake_type)] * 10)
    rng.shuffle(specs)

    samples_meta: list[dict[str, Any]] = []
    for idx, (label, subtype) in enumerate(specs):
        # Neutral sample folder names so detection can NEVER rely on filenames
        sample_id = f"liv_{idx:03d}"
        sample_dir = out_dir / sample_id
        sample_dir.mkdir(parents=True, exist_ok=True)
        lighting = rng.choice(LIGHTING_SEGMENTS)
        frames = generate_liveness_frames(subtype, rng, np_rng, lighting=lighting, size=256)
        frame_rel_paths: list[str] = []
        for f_idx, arr in enumerate(frames):
            rel = f"{sample_id}/frame_{f_idx}.png"
            Image.fromarray(arr, mode="RGB").save(out_dir / rel, format="PNG")
            frame_rel_paths.append(rel)

        samples_meta.append({
            "sample_id": sample_id,
            "label": label,
            "is_fake": bool(label == 1),
            "subtype": subtype,
            "lighting_segment": lighting,
            "frames": frame_rel_paths,
        })

    manifest = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "seed": SEED,
        "total_samples": len(samples_meta),
        "genuine_count": sum(1 for s in samples_meta if s["label"] == 0),
        "fake_count": sum(1 for s in samples_meta if s["label"] == 1),
        "subtypes": {
            st: sum(1 for s in samples_meta if s["subtype"] == st)
            for st in ("genuine", "face_swap", "replay_screen", "gan_smooth", "static_photo")
        },
        "samples": samples_meta,
    }
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    return manifest


# ---------------------------------------------------------------------------
# 2. Document Eval Set (30 clean + 30 tampered mock IDs + paired selfies)
# ---------------------------------------------------------------------------


def _render_id_card_image(
    name: str,
    dob: str,
    id_number: str,
    id_type: str,
    portrait_rgb: np.ndarray,
    np_rng: np.random.Generator,
    layout_jitter: bool = False,
    add_sensor_noise: bool = True,
) -> Image.Image:
    """Render an 800x500 synthetic mock ID card with crisp OCR-readable typography."""
    w, h = 800, 500
    # Subtle gradient card background
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    base = np.zeros((h, w, 3), dtype=np.float32)
    if id_type == "aadhaar":
        base[:, :, 0] = 242 - 8 * (xx / w)
        base[:, :, 1] = 244 - 6 * (yy / h)
        base[:, :, 2] = 248 - 10 * (xx / w)
        header_bg = (28, 68, 128)
        accent_bg = (218, 118, 42)
        title_text = "SYNTHETIC NATIONAL ID (MOCK)"
    else:
        base[:, :, 0] = 228 + 10 * (xx / w)
        base[:, :, 1] = 238 + 6 * (yy / h)
        base[:, :, 2] = 246 - 4 * (xx / w)
        header_bg = (32, 86, 118)
        accent_bg = (52, 132, 110)
        title_text = "SYNTHETIC TAX / PAN ID (MOCK)"

    # Subtle security micro-wave pattern
    wave = 3.0 * np.sin(xx / 18.0 + yy / 24.0)
    base += wave[:, :, None]
    card = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(card)

    # Header bar + accent stripe
    draw.rectangle([0, 0, w, 72], fill=header_bg)
    draw.rectangle([0, 72, w, 82], fill=accent_bg)
    draw.rectangle([10, 10, w - 10, h - 10], outline=(160, 170, 185), width=2)

    f_title = _load_font(26, bold=True)
    f_label = _load_font(20, bold=False)
    f_value = _load_font(26, bold=True)
    f_id = _load_font(32, bold=True)
    f_small = _load_font(14, bold=False)

    draw.text((28, 22), title_text, fill=(255, 255, 255), font=f_title)

    # Portrait box on the left
    px, py, pw, ph = 36, 115, 190, 230
    portrait_pil = Image.fromarray(portrait_rgb, mode="RGB").resize((pw, ph), Image.Resampling.BILINEAR)
    card.paste(portrait_pil, (px, py))
    draw.rectangle([px - 2, py - 2, px + pw + 2, py + ph + 2], outline=(90, 105, 125), width=2)

    # Text fields on the right (clean high-contrast dark ink for OCR)
    tx = 264
    jy = int(np_rng.integers(-6, 7)) if layout_jitter else 0
    jx = int(np_rng.integers(-8, 9)) if layout_jitter else 0

    draw.text((tx, 120), "NAME", fill=(90, 98, 112), font=f_label)
    draw.text((tx + jx, 146 + jy), name, fill=(18, 22, 30), font=f_value)

    draw.text((tx, 206), "DOB", fill=(90, 98, 112), font=f_label)
    draw.text((tx - jx, 232 - jy), dob, fill=(18, 22, 30), font=f_value)

    draw.text((tx, 294), "ID NUMBER", fill=(90, 98, 112), font=f_label)
    formatted_id = (
        f"{id_number[:4]} {id_number[4:8]} {id_number[8:]}"
        if id_type == "aadhaar" and len(id_number) == 12
        else id_number
    )
    draw.text((tx + jx, 322 + jy), formatted_id, fill=(12, 24, 52), font=f_id)

    # Bottom notice banner
    draw.line([(28, 430), (w - 28, 430)], fill=(185, 192, 204), width=2)
    draw.text(
        (28, 446),
        "SYNTHETIC PILOT DATA - MOCK IDENTITY CARD - NOT A GOVERNMENT DOCUMENT",
        fill=(105, 112, 126),
        font=f_small,
    )

    if add_sensor_noise:
        arr = np.asarray(card).astype(np.float32)
        arr += np_rng.normal(0.0, 2.1, size=arr.shape).astype(np.float32)
        card = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGB")

    return card


def _make_camera_exif(software: str = "Camera-ISP 1.0") -> bytes:
    exif = Image.Exif()
    exif[0x010F] = "MockCam"          # Make
    exif[0x0110] = "Pixel-Sim 7"      # Model
    exif[0x0131] = software           # Software
    exif[0x0132] = "2026:11:27 12:00:00"
    return exif.tobytes()


def _save_tampered_edited_text(
    card: Image.Image,
    out_path: Path,
    patched_name: str | None,
    patched_dob: str | None,
    np_rng: np.random.Generator,
) -> None:
    """Create genuine ELA + noise residual + OCR mismatch via differential JPEG recompression."""
    import io

    # Save base at lower JPEG quality (70)
    buf = io.BytesIO()
    card.save(buf, format="JPEG", quality=70)
    buf.seek(0)
    reloaded = Image.open(buf).convert("RGB")
    draw = ImageDraw.Draw(reloaded)

    f_value = _load_font(26, bold=True)
    if patched_name is not None:
        # Patch over name area with slightly off-tint clean patch + different noise
        draw.rectangle([260, 144, 760, 186], fill=(238, 241, 246))
        draw.text((264, 146), patched_name, fill=(10, 12, 18), font=f_value)
    if patched_dob is not None:
        draw.rectangle([260, 230, 560, 272], fill=(238, 241, 246))
        draw.text((264, 232), patched_dob, fill=(10, 12, 18), font=f_value)

    # Re-save final image at quality=97 so patched region exhibits strong ELA discrepancy
    reloaded.save(out_path, format="JPEG", quality=97, exif=_make_camera_exif())


def _save_tampered_swapped_photo(
    card: Image.Image,
    donor_portrait: np.ndarray,
    out_path: Path,
) -> None:
    """Splice donor portrait onto lower-quality card -> strong ELA spike + face mismatch."""
    import io

    buf = io.BytesIO()
    card.save(buf, format="JPEG", quality=68)
    buf.seek(0)
    reloaded = Image.open(buf).convert("RGB")

    px, py, pw, ph = 36, 115, 190, 230
    donor_pil = Image.fromarray(donor_portrait, mode="RGB").resize((pw, ph), Image.Resampling.BICUBIC)
    reloaded.paste(donor_pil, (px, py))
    reloaded.save(out_path, format="JPEG", quality=98, exif=_make_camera_exif())


def _save_tampered_ai_generated(
    card: Image.Image,
    out_path: Path,
) -> None:
    """Over-smooth card texture, zero sensor noise, and strip EXIF entirely."""
    arr = np.asarray(card)
    smooth = cv2.bilateralFilter(arr, d=13, sigmaColor=65, sigmaSpace=65)
    smooth = cv2.GaussianBlur(smooth, (3, 3), 0.9)
    # Strip EXIF intentionally (AI-generated image lacks camera EXIF)
    Image.fromarray(smooth, mode="RGB").save(out_path, format="JPEG", quality=95)


def generate_documents_dataset(
    out_dir: Path,
    rng: random.Random,
    np_rng: np.random.Generator,
) -> dict[str, Any]:
    """Generate 30 clean + 30 tampered mock ID cards with paired selfies and manifest.json."""
    out_dir.mkdir(parents=True, exist_ok=True)
    specs: list[tuple[int, str]] = [(0, "clean")] * 30
    for tamper_type in ("edited_text", "swapped_photo", "ai_generated", "bad_checksum", "exif_tampered"):
        specs.extend([(1, tamper_type)] * 6)
    rng.shuffle(specs)

    samples_meta: list[dict[str, Any]] = []
    for idx, (label, tamper_type) in enumerate(specs):
        sample_id = f"doc_{idx:03d}"
        sample_dir = out_dir / sample_id
        sample_dir.mkdir(parents=True, exist_ok=True)

        id_type = "aadhaar" if idx % 2 == 0 else "pan"
        first = rng.choice(FIRST_NAMES)
        last = rng.choice(LAST_NAMES)
        full_name = f"{first} {last}"
        dob = f"{rng.randint(1976, 2002):04d}-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}"

        if tamper_type == "bad_checksum":
            id_number = generate_invalid_aadhaar(rng) if id_type == "aadhaar" else generate_invalid_pan(rng)
        else:
            id_number = generate_valid_aadhaar(rng) if id_type == "aadhaar" else generate_valid_pan(rng)

        persona = _sample_persona(rng)
        # Paired selfie & matching ID portrait from the SAME persona
        selfie_rgb = render_synthetic_face(
            persona=persona,
            size=256,
            dx=rng.uniform(-2.0, 2.0),
            dy=rng.uniform(-1.5, 1.5),
            eye_openness=1.0,
            lighting="normal",
            np_rng=np_rng,
        )
        portrait_rgb = render_synthetic_face(
            persona=persona,
            size=256,
            dx=0.0,
            dy=0.0,
            eye_openness=1.0,
            lighting="normal",
            np_rng=np_rng,
        )

        selfie_rel = f"{sample_id}/selfie.png"
        doc_rel = f"{sample_id}/id_card.jpg"
        Image.fromarray(selfie_rgb, mode="RGB").save(out_dir / selfie_rel, format="PNG")

        card = _render_id_card_image(
            name=full_name,
            dob=dob,
            id_number=id_number,
            id_type=id_type,
            portrait_rgb=portrait_rgb,
            np_rng=np_rng,
            layout_jitter=(tamper_type == "ai_generated"),
            add_sensor_noise=(tamper_type != "ai_generated"),
        )

        expected_mismatch: dict[str, str] = {}
        if tamper_type == "clean":
            card.save(out_dir / doc_rel, format="JPEG", quality=92, exif=_make_camera_exif("Camera-ISP 1.0"))
        elif tamper_type == "edited_text":
            alt_first = rng.choice([n for n in FIRST_NAMES if n != first])
            patched_name = f"{alt_first} {last}"
            patched_dob = f"{int(dob[:4]) - 5:04d}-01-15"
            expected_mismatch = {"card_name": patched_name, "card_dob": patched_dob}
            _save_tampered_edited_text(card, out_dir / doc_rel, patched_name, patched_dob, np_rng)
        elif tamper_type == "swapped_photo":
            donor = _sample_persona(rng)
            donor.skin_rgb = (
                236 if persona.skin_rgb[0] < 185 else 135,
                195 if persona.skin_rgb[0] < 185 else 92,
                168 if persona.skin_rgb[0] < 185 else 62,
            )
            donor.shirt_rgb = (180, 48, 48) if persona.shirt_rgb[0] < 100 else (35, 65, 145)
            donor_portrait = render_synthetic_face(persona=donor, size=256, np_rng=np_rng)
            _save_tampered_swapped_photo(card, donor_portrait, out_dir / doc_rel)
        elif tamper_type == "ai_generated":
            _save_tampered_ai_generated(card, out_dir / doc_rel)
        elif tamper_type == "bad_checksum":
            card.save(out_dir / doc_rel, format="JPEG", quality=92, exif=_make_camera_exif("Camera-ISP 1.0"))
        elif tamper_type == "exif_tampered":
            sw = "Adobe Photoshop 25.0" if idx % 2 == 0 else "GIMP 2.10"
            card.save(out_dir / doc_rel, format="JPEG", quality=92, exif=_make_camera_exif(sw))

        samples_meta.append({
            "sample_id": sample_id,
            "name": full_name,
            "dob": dob,
            "id_number": id_number,
            "id_type": id_type,
            "doc_path": doc_rel,
            "selfie_path": selfie_rel,
            "label": label,
            "is_tampered": bool(label == 1),
            "tamper_type": tamper_type,
            "expected_mismatch": expected_mismatch,
        })

    manifest = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "seed": SEED,
        "total_samples": len(samples_meta),
        "clean_count": sum(1 for s in samples_meta if s["label"] == 0),
        "tampered_count": sum(1 for s in samples_meta if s["label"] == 1),
        "tamper_types": {
            tt: sum(1 for s in samples_meta if s["tamper_type"] == tt)
            for tt in ("clean", "edited_text", "swapped_photo", "ai_generated", "bad_checksum", "exif_tampered")
        },
        "samples": samples_meta,
    }
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    return manifest


# ---------------------------------------------------------------------------
# 3. ~500 Synthetic Application Records + 6 Planted Mule Rings
# ---------------------------------------------------------------------------


def _short_hash(prefix: str, raw: str) -> str:
    digest = hashlib.sha256(raw.encode("utf-8")).hexdigest()[:12]
    return f"{prefix}_{digest}"


def _mask_name(name: str) -> str:
    parts = name.split()
    return " ".join(p[0] + "*" * max(2, len(p) - 1) for p in parts)


def _mask_id(id_number: str) -> str:
    if len(id_number) <= 4:
        return "****"
    return "*" * (len(id_number) - 4) + id_number[-4:]


def _ip_subnet24(ip: str) -> str:
    parts = ip.split(".")
    if len(parts) == 4:
        return f"{parts[0]}.{parts[1]}.{parts[2]}.0/24"
    return ip


def generate_applications_500(
    out_path: Path,
    rng: random.Random,
) -> dict[str, Any]:
    """Generate 500 synthetic applications across 30 days with 6 planted mule rings."""
    records: list[dict[str, Any]] = []

    # 6 planted mule rings totaling 32 records: sizes 6, 5, 8, 4, 5, 4
    ring_specs = [
        {
            "ring_id": "ring_1",
            "size": 6,
            "window_minutes": 45,
            "shared_device": "dev_ring1_shared",
            "ip_base": "198.51.100",
            "fixed_ip": "198.51.100.14",
            "shared_phone": _short_hash("ph", "ring1_phone"),
            "shared_face": "fc_ring1",
            "shared_doc": "dt_ring1",
            "products": ["wallet", "loan"],
        },
        {
            "ring_id": "ring_2",
            "size": 5,
            "window_minutes": 180,
            "shared_device": "dev_ring2_shared",
            "ip_base": "203.0.113",
            "fixed_ip": None,
            "shared_phone": _short_hash("ph", "ring2_phone"),
            "shared_face": "fc_ring2",
            "shared_doc": "dt_ring2",
            "products": ["loan"],
        },
        {
            "ring_id": "ring_3",
            "size": 8,
            "window_minutes": 720,
            "shared_device": "dev_ring3_a",
            "alt_device": "dev_ring3_b",
            "ip_base": "192.0.2",
            "fixed_ip": "192.0.2.42",
            "shared_phone": _short_hash("ph", "ring3_phone"),
            "shared_face": "fc_ring3",
            "shared_doc": "dt_ring3",
            "products": ["savings_account", "wallet"],
        },
        {
            "ring_id": "ring_4",
            "size": 4,
            "window_minutes": 30,
            "shared_device": "dev_ring4_shared",
            "ip_base": "198.51.101",
            "fixed_ip": "198.51.101.88",
            "shared_phone": _short_hash("ph", "ring4_phone"),
            "shared_face": "fc_ring4",
            "shared_doc": "dt_ring4",
            "products": ["wallet"],
        },
        {
            "ring_id": "ring_5",
            "size": 5,
            "window_minutes": 1080,
            "shared_device": None,
            "ip_base": "203.0.114",
            "fixed_ip": None,
            "shared_phone": _short_hash("ph", "ring5_phone"),
            "shared_face": "fc_ring5",
            "shared_doc": "dt_ring5",
            "products": ["loan", "savings_account"],
        },
        {
            "ring_id": "ring_6",
            "size": 4,
            "window_minutes": 360,
            "shared_device": "dev_ring6_shared",
            "ip_base": "192.0.3",
            "fixed_ip": "192.0.3.19",
            "shared_phone": None,
            "shared_face": "fc_ring6",
            "shared_doc": "dt_ring6",
            "products": ["savings_account", "wallet"],
        },
    ]

    app_idx = 0
    # Generate 32 ring records
    for spec in ring_specs:
        ring_id = spec["ring_id"]
        for m in range(spec["size"]):
            app_idx += 1
            minutes_ago = rng.randint(2, spec["window_minutes"])
            created_at = ANCHOR_TIME - timedelta(minutes=minutes_ago)
            name = f"{rng.choice(FIRST_NAMES)} {rng.choice(LAST_NAMES)}"
            id_type = "pan" if m % 2 == 0 else "aadhaar"
            id_number = generate_valid_pan(rng) if id_type == "pan" else generate_valid_aadhaar(rng)

            if spec.get("alt_device") and m % 2 == 1:
                dev = spec["alt_device"]
            elif spec["shared_device"]:
                dev = spec["shared_device"]
            else:
                dev = f"dev_{ring_id}_{m}"

            ip_addr = spec["fixed_ip"] if spec["fixed_ip"] else f"{spec['ip_base']}.{20 + m}"
            phone_hash = (
                spec["shared_phone"]
                if (spec["shared_phone"] and m < max(2, spec["size"] - 1))
                else _short_hash("ph", f"{ring_id}_{m}")
            )
            face_cluster = spec["shared_face"] if m % 2 == 0 or spec["ring_id"] in ("ring_1", "ring_5", "ring_6") else f"fc_{ring_id}_{m}"
            doc_template = spec["shared_doc"] if m % 2 == 1 or spec["ring_id"] in ("ring_2", "ring_3", "ring_5") else f"dt_{ring_id}_{m}"

            p_fraud = round(rng.uniform(0.68, 0.94), 4)
            action = "human_review" if p_fraud < 0.85 else "reject"
            status = "open" if action == "human_review" else "pending_checker"

            records.append({
                "application_id": f"app_{app_idx:04d}",
                "case_id": f"case_{app_idx:04d}",
                "session_id": f"sess_{app_idx:04d}",
                "created_at": created_at.isoformat(),
                "product_type": rng.choice(spec["products"]),
                "applicant_name": name,
                "applicant_name_masked": _mask_name(name),
                "dob": f"{rng.randint(1980, 2001):04d}-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}",
                "id_type": id_type,
                "id_number_masked": _mask_id(id_number),
                "device_hash": dev,
                "ip_address": ip_addr,
                "ip_subnet": _ip_subnet24(ip_addr),
                "phone_hash": phone_hash,
                "face_cluster_id": face_cluster,
                "doc_template_hash": doc_template,
                "lighting_segment": rng.choice(LIGHTING_SEGMENTS),
                "device_class": rng.choice(["budget_android", "midrange_android", "desktop_web"]),
                "region": rng.choice(REGIONS),
                "ground_truth_label": 1,
                "is_ring_member": True,
                "planted_ring_id": ring_id,
                "baseline_risk_score": p_fraud,
                "decision_action": action,
                "status": status,
            })

    # Generate 15 benign shared-household pairs (30 records) + 438 unique background records = 468
    household_pairs = 15
    for pair_idx in range(household_pairs):
        shared_hh_ip = f"100.64.{10 + pair_idx // 20}.{10 + (pair_idx * 3) % 200}"
        shared_hh_dev = f"dev_household_{pair_idx:02d}" if pair_idx % 2 == 0 else None
        base_days = rng.uniform(2.0, 28.0)
        for member in range(2):
            app_idx += 1
            created_at = ANCHOR_TIME - timedelta(days=base_days, hours=member * rng.uniform(4.0, 36.0))
            name = f"{rng.choice(FIRST_NAMES)} {rng.choice(LAST_NAMES)}"
            id_type = "aadhaar" if app_idx % 2 == 0 else "pan"
            id_number = generate_valid_aadhaar(rng) if id_type == "aadhaar" else generate_valid_pan(rng)
            dev = shared_hh_dev if shared_hh_dev else f"dev_uniq_{app_idx:04d}"
            p_fraud = round(rng.uniform(0.06, 0.21), 4)
            records.append({
                "application_id": f"app_{app_idx:04d}",
                "case_id": f"case_{app_idx:04d}",
                "session_id": f"sess_{app_idx:04d}",
                "created_at": created_at.isoformat(),
                "product_type": rng.choice(PRODUCT_TYPES),
                "applicant_name": name,
                "applicant_name_masked": _mask_name(name),
                "dob": f"{rng.randint(1968, 2003):04d}-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}",
                "id_type": id_type,
                "id_number_masked": _mask_id(id_number),
                "device_hash": dev,
                "ip_address": shared_hh_ip,
                "ip_subnet": _ip_subnet24(shared_hh_ip),
                "phone_hash": _short_hash("ph", f"hh_{pair_idx}_{member}"),
                "face_cluster_id": f"fc_uniq_{app_idx:04d}",
                "doc_template_hash": f"dt_uniq_{app_idx:04d}",
                "lighting_segment": rng.choice(LIGHTING_SEGMENTS),
                "device_class": rng.choice(DEVICE_CLASSES),
                "region": rng.choice(REGIONS),
                "ground_truth_label": 0,
                "is_ring_member": False,
                "planted_ring_id": None,
                "baseline_risk_score": p_fraud,
                "decision_action": "approve",
                "status": "approved",
            })

    # Remaining 438 unique background records spanning 30 days
    remaining = 500 - len(records)
    for k in range(remaining):
        app_idx += 1
        minutes_ago = rng.randint(65, 30 * 24 * 60)
        created_at = ANCHOR_TIME - timedelta(minutes=minutes_ago)
        name = f"{rng.choice(FIRST_NAMES)} {rng.choice(LAST_NAMES)}"
        id_type = "aadhaar" if k % 2 == 0 else "pan"
        id_number = generate_valid_aadhaar(rng) if id_type == "aadhaar" else generate_valid_pan(rng)

        # ~7% isolated non-ring fraud/noise in background
        is_isolated_fraud = rng.random() < 0.07
        lighting = rng.choice(LIGHTING_SEGMENTS)
        if is_isolated_fraud:
            p_fraud = round(rng.uniform(0.58, 0.89), 4)
            action = "human_review" if p_fraud < 0.85 else "reject"
            status = "open" if action == "human_review" else "pending_checker"
        else:
            # Slightly higher borderline re-capture rate under low_light
            if lighting == "low_light" and rng.random() < 0.14:
                p_fraud = round(rng.uniform(0.26, 0.42), 4)
                action = "re-capture"
                status = "re_capture"
            else:
                p_fraud = round(rng.uniform(0.03, 0.22), 4)
                action = "approve"
                status = "approved"

        ip_addr = f"10.{(app_idx // 250) + 1}.{(app_idx * 7) % 250}.{(app_idx * 13) % 250 + 1}"
        records.append({
            "application_id": f"app_{app_idx:04d}",
            "case_id": f"case_{app_idx:04d}",
            "session_id": f"sess_{app_idx:04d}",
            "created_at": created_at.isoformat(),
            "product_type": rng.choice(PRODUCT_TYPES),
            "applicant_name": name,
            "applicant_name_masked": _mask_name(name),
            "dob": f"{rng.randint(1965, 2004):04d}-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}",
            "id_type": id_type,
            "id_number_masked": _mask_id(id_number),
            "device_hash": f"dev_uniq_{app_idx:04d}",
            "ip_address": ip_addr,
            "ip_subnet": _ip_subnet24(ip_addr),
            "phone_hash": _short_hash("ph", f"uniq_{app_idx:04d}"),
            "face_cluster_id": f"fc_uniq_{app_idx:04d}",
            "doc_template_hash": f"dt_uniq_{app_idx:04d}",
            "lighting_segment": lighting,
            "device_class": rng.choice(DEVICE_CLASSES),
            "region": rng.choice(REGIONS),
            "ground_truth_label": 1 if is_isolated_fraud else 0,
            "is_ring_member": False,
            "planted_ring_id": None,
            "baseline_risk_score": p_fraud,
            "decision_action": action,
            "status": status,
        })

    # Sort chronologically ascending for clean DB replay
    records.sort(key=lambda r: r["created_at"])

    payload = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "seed": SEED,
        "anchor_timestamp": ANCHOR_TIME.isoformat(),
        "total_records": len(records),
        "ring_count": len(ring_specs),
        "ring_record_count": sum(1 for r in records if r["is_ring_member"]),
        "rings": [
            {
                "ring_id": s["ring_id"],
                "size": s["size"],
                "shared_device": s["shared_device"],
                "fixed_ip": s["fixed_ip"],
                "ip_subnet": f"{s['ip_base']}.0/24",
            }
            for s in ring_specs
        ],
        "records": records,
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return payload


# ---------------------------------------------------------------------------
# 4. 3 Guided Demo Scenarios (demo_genuine, demo_forged_id, demo_mule_ring)
# ---------------------------------------------------------------------------


def generate_demo_scenarios(
    out_dir: Path,
    rng: random.Random,
    np_rng: np.random.Generator,
) -> dict[str, Any]:
    """Generate 3 deterministic guided demo scenarios with real media & payloads."""
    out_dir.mkdir(parents=True, exist_ok=True)
    scenarios_meta: list[dict[str, Any]] = []

    # --- Scenario 1: demo_genuine ---
    d1 = out_dir / "demo_genuine"
    (d1 / "frames").mkdir(parents=True, exist_ok=True)
    p1 = FacePersona(
        skin_rgb=(210, 162, 124),
        hair_rgb=(28, 24, 22),
        shirt_rgb=(45, 78, 120),
        bg_rgb=(214, 218, 224),
        face_width_scale=1.0,
        face_height_scale=1.0,
        eye_spacing_scale=1.0,
        nose_length_scale=1.0,
        smile_curve=1.0,
        hair_style=1,
    )
    blink_curve = [1.0, 0.92, 0.14, 0.18, 0.88, 1.0]
    frames1: list[str] = []
    for i in range(6):
        fr = render_synthetic_face(
            persona=p1,
            size=256,
            dx=-1.5 + i * 0.9,
            dy=-0.8 + i * 0.4,
            tilt_deg=(i - 2.5) * 0.4,
            eye_openness=blink_curve[i],
            lighting="normal",
            np_rng=np_rng,
        )
        rel = f"frames/frame_{i}.png"
        Image.fromarray(fr, mode="RGB").save(d1 / rel, format="PNG")
        frames1.append(rel)

    selfie1 = render_synthetic_face(persona=p1, size=256, np_rng=np_rng)
    Image.fromarray(selfie1, mode="RGB").save(d1 / "selfie.png", format="PNG")
    portrait1 = render_synthetic_face(persona=p1, size=256, np_rng=np_rng)

    pan1 = generate_valid_pan(rng)
    card1 = _render_id_card_image(
        name="Aarav Mehta",
        dob="1994-06-18",
        id_number=pan1,
        id_type="pan",
        portrait_rgb=portrait1,
        np_rng=np_rng,
    )
    card1.save(d1 / "id_card.jpg", format="JPEG", quality=92, exif=_make_camera_exif("Camera-ISP 1.0"))

    payload1 = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "scenario_id": "demo_genuine",
        "title": "Genuine Applicant",
        "description": "Live selfie with natural blink, matching valid PAN card, unique device & IP.",
        "expected_risk_band": "low",
        "highlights": [
            "Natural blink across frames 2-3 & sharp skin texture",
            "Valid PAN checksum & crisp OCR match",
            "Unique device & clean network history",
        ],
        "product_type": "savings_account",
        "applicant_name": "Aarav Mehta",
        "dob": "1994-06-18",
        "id_type": "pan",
        "id_number": pan1,
        "phone": "+919800001001",
        "device_id": "dev_demo_genuine_001",
        "ip_address": "10.240.12.18",
        "lighting_segment": "normal",
        "device_class": "midrange_android",
        "region": "west",
        "deterministic_test_mode": True,
        "selfie_path": "selfie.png",
        "id_image_path": "id_card.jpg",
        "frame_paths": frames1,
    }
    (d1 / "payload.json").write_text(json.dumps(payload1, indent=2), encoding="utf-8")
    scenarios_meta.append(payload1)

    # --- Scenario 2: demo_forged_id ---
    d2 = out_dir / "demo_forged_id"
    (d2 / "frames").mkdir(parents=True, exist_ok=True)
    p2 = FacePersona(
        skin_rgb=(190, 140, 102),
        hair_rgb=(38, 36, 40),
        shirt_rgb=(60, 105, 84),
        bg_rgb=(202, 212, 208),
        face_width_scale=0.96,
        face_height_scale=1.02,
        eye_spacing_scale=0.98,
        nose_length_scale=1.03,
        smile_curve=0.8,
        hair_style=0,
    )
    frames2: list[str] = []
    for i in range(6):
        fr = render_synthetic_face(
            persona=p2,
            size=256,
            dx=-1.0 + i * 0.8,
            dy=-0.5 + i * 0.35,
            tilt_deg=(i - 2.5) * 0.35,
            eye_openness=blink_curve[i],
            lighting="normal",
            np_rng=np_rng,
        )
        rel = f"frames/frame_{i}.png"
        Image.fromarray(fr, mode="RGB").save(d2 / rel, format="PNG")
        frames2.append(rel)

    selfie2 = render_synthetic_face(persona=p2, size=256, np_rng=np_rng)
    Image.fromarray(selfie2, mode="RGB").save(d2 / "selfie.png", format="PNG")
    portrait2 = render_synthetic_face(persona=p2, size=256, np_rng=np_rng)

    aadhaar2 = generate_valid_aadhaar(rng)
    card2 = _render_id_card_image(
        name="Priya Nair",
        dob="1991-09-12",
        id_number=aadhaar2,
        id_type="aadhaar",
        portrait_rgb=portrait2,
        np_rng=np_rng,
    )
    # Tamper with edited_text: patch name & DOB to mismatch applicant form + ELA anomaly
    _save_tampered_edited_text(
        card2,
        d2 / "id_card.jpg",
        patched_name="Riya Sharma",
        patched_dob="1985-02-04",
        np_rng=np_rng,
    )

    payload2 = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "scenario_id": "demo_forged_id",
        "title": "Forged ID with Mismatched Details",
        "description": "Genuine applicant selfie paired with a spliced/edited Aadhaar card causing ELA spike & OCR-vs-form mismatch.",
        "expected_risk_band": "medium",
        "highlights": [
            "ELA tamper spike on patched Name & DOB fields",
            "OCR discrepancy: Name & DOB differ from application form",
            "Genuine live selfie triggers forensic review rather than liveness rejection",
        ],
        "product_type": "savings_account",
        "applicant_name": "Priya Nair",
        "dob": "1991-09-12",
        "id_type": "aadhaar",
        "id_number": aadhaar2,
        "phone": "+919800002002",
        "device_id": "dev_demo_forged_002",
        "ip_address": "10.240.45.99",
        "lighting_segment": "normal",
        "device_class": "ios",
        "region": "south",
        "deterministic_test_mode": True,
        "selfie_path": "selfie.png",
        "id_image_path": "id_card.jpg",
        "frame_paths": frames2,
    }
    (d2 / "payload.json").write_text(json.dumps(payload2, indent=2), encoding="utf-8")
    scenarios_meta.append(payload2)

    # --- Scenario 3: demo_mule_ring ---
    d3 = out_dir / "demo_mule_ring"
    (d3 / "frames").mkdir(parents=True, exist_ok=True)
    frames3_arr = generate_liveness_frames("replay_screen", rng, np_rng, lighting="normal", size=256)
    frames3: list[str] = []
    for i, fr in enumerate(frames3_arr):
        rel = f"frames/frame_{i}.png"
        Image.fromarray(fr, mode="RGB").save(d3 / rel, format="PNG")
        frames3.append(rel)

    Image.fromarray(frames3_arr[0], mode="RGB").save(d3 / "selfie.png", format="PNG")
    p3 = _sample_persona(rng)
    portrait3 = render_synthetic_face(persona=p3, size=256, np_rng=np_rng)
    pan3 = generate_valid_pan(rng)
    card3 = _render_id_card_image(
        name="Vikram Kulkarni",
        dob="1988-11-22",
        id_number=pan3,
        id_type="pan",
        portrait_rgb=portrait3,
        np_rng=np_rng,
    )
    card3.save(d3 / "id_card.jpg", format="JPEG", quality=92, exif=_make_camera_exif("Adobe Photoshop 25.0"))

    payload3 = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "scenario_id": "demo_mule_ring",
        "title": "Deepfake / Replay on Shared Mule-Ring Device",
        "description": "Screen-replay presentation attack submitted from a device & IP shared across planted ring_1 in the 500-record dataset.",
        "expected_risk_band": "high",
        "highlights": [
            "Screen replay moire, glare, bezel & missing blink",
            "High 1h/24h velocity on shared device dev_ring1_shared & IP 198.51.100.14",
            "Linked to planted mule ring_1 cluster in network graph",
        ],
        "product_type": "loan",
        "applicant_name": "Vikram Kulkarni",
        "dob": "1988-11-22",
        "id_type": "pan",
        "id_number": pan3,
        "phone": "+919800003003",
        "device_id": "dev_ring1_shared",
        "ip_address": "198.51.100.14",
        "lighting_segment": "normal",
        "device_class": "budget_android",
        "region": "north",
        "deterministic_test_mode": True,
        "selfie_path": "selfie.png",
        "id_image_path": "id_card.jpg",
        "frame_paths": frames3,
    }
    (d3 / "payload.json").write_text(json.dumps(payload3, indent=2), encoding="utf-8")
    scenarios_meta.append(payload3)

    manifest = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "seed": SEED,
        "scenarios": scenarios_meta,
    }
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    return manifest


def mirror_samples_to_fixtures(samples_dir: Path, fixtures_dir: Path) -> None:
    """Copy data/samples/ identically into tests/fixtures/."""
    if fixtures_dir.exists():
        shutil.rmtree(fixtures_dir)
    shutil.copytree(samples_dir, fixtures_dir)


def generate_all(
    samples_dir: Path = SAMPLES_DIR,
    fixtures_dir: Path = FIXTURES_DIR,
) -> dict[str, Any]:
    """Run all seeded generators and mirror into tests/fixtures/."""
    random.seed(SEED)
    np.random.seed(SEED)
    rng = random.Random(SEED)
    np_rng = np.random.default_rng(SEED)

    if samples_dir.exists():
        shutil.rmtree(samples_dir)
    samples_dir.mkdir(parents=True, exist_ok=True)

    liveness_manifest = generate_liveness_dataset(samples_dir / "liveness", rng, np_rng)
    docs_manifest = generate_documents_dataset(samples_dir / "documents", rng, np_rng)
    apps_payload = generate_applications_500(samples_dir / "applications_500.json", rng)
    demos_manifest = generate_demo_scenarios(samples_dir / "demos", rng, np_rng)

    mirror_samples_to_fixtures(samples_dir, fixtures_dir)

    summary = {
        "synthetic": True,
        "dataset_notice": DATASET_NOTICE,
        "liveness_total": liveness_manifest["total_samples"],
        "liveness_genuine": liveness_manifest["genuine_count"],
        "liveness_fake": liveness_manifest["fake_count"],
        "documents_total": docs_manifest["total_samples"],
        "documents_clean": docs_manifest["clean_count"],
        "documents_tampered": docs_manifest["tampered_count"],
        "applications_total": apps_payload["total_records"],
        "ring_count": apps_payload["ring_count"],
        "ring_record_count": apps_payload["ring_record_count"],
        "demo_scenarios": len(demos_manifest["scenarios"]),
    }
    return summary


if __name__ == "__main__":
    result = generate_all()
    print(json.dumps(result, indent=2))
