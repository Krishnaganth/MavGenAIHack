"""Pluggable R1/R2 biometric & document forensics detectors for SentinelKYC."""

from app.detectors.document import (
    DocumentForensicsDetector,
    normalize_dob,
    validate_aadhaar_verhoeff,
    validate_id_number,
    validate_pan_number,
    verhoeff_compute_digit,
)
from app.detectors.face_match import FaceMatchDetector
from app.detectors.liveness import LivenessDetector
from app.detectors.registry import (
    DEFAULT_MODELS_DIR,
    DetectorRegistry,
    get_default_registry,
    is_onnxruntime_available,
    load_manifest,
)

__all__ = [
    "DEFAULT_MODELS_DIR",
    "DetectorRegistry",
    "DocumentForensicsDetector",
    "FaceMatchDetector",
    "LivenessDetector",
    "get_default_registry",
    "is_onnxruntime_available",
    "load_manifest",
    "normalize_dob",
    "validate_aadhaar_verhoeff",
    "validate_id_number",
    "validate_pan_number",
    "verhoeff_compute_digit",
]
