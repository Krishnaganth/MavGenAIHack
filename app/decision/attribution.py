"""Exact Coalition Shapley per-signal attribution over the 7 SentinelKYC signal groups (R4)."""

from __future__ import annotations

import math
from typing import Callable

import numpy as np

from app.contracts.schemas import AttributionDirection, FeatureVector, SignalAttribution

FEATURE_NAMES: tuple[str, ...] = (
    # Group 0: liveness_deepfake
    "liveness_score",
    "deepfake_prob",
    "replay_score",
    "blink_detected",
    "sharpness_score",
    "moire_score",
    "frame_consistency",
    # Group 1: document_forensics
    "doc_tamper_score",
    "exif_anomaly_score",
    "ocr_layout_score",
    "ai_generated_doc_score",
    # Group 2: id_cross_check
    "id_format_valid",
    "name_match_score",
    "dob_match",
    "id_num_match",
    # Group 3: face_match
    "face_similarity",
    # Group 4: velocity
    "device_velocity_1h",
    "ip_velocity_24h",
    "phone_velocity_7d",
    # Group 5: graph_mule_ring
    "shared_entity_count",
    "ring_cluster_size",
    # Group 6: neighbor_risk
    "propagated_neighbor_risk",
)

SIGNAL_GROUPS: tuple[tuple[str, tuple[str, ...], str], ...] = (
    (
        "liveness_deepfake",
        (
            "liveness_score",
            "deepfake_prob",
            "replay_score",
            "blink_detected",
            "sharpness_score",
            "moire_score",
            "frame_consistency",
        ),
        "deepfake_prob",
    ),
    (
        "document_forensics",
        (
            "doc_tamper_score",
            "exif_anomaly_score",
            "ocr_layout_score",
            "ai_generated_doc_score",
        ),
        "doc_tamper_score",
    ),
    (
        "id_cross_check",
        ("id_format_valid", "name_match_score", "dob_match", "id_num_match"),
        "id_format_valid",
    ),
    (
        "face_match",
        ("face_similarity",),
        "face_similarity",
    ),
    (
        "velocity",
        ("device_velocity_1h", "ip_velocity_24h", "phone_velocity_7d"),
        "device_velocity_1h",
    ),
    (
        "graph_mule_ring",
        ("shared_entity_count", "ring_cluster_size"),
        "ring_cluster_size",
    ),
    (
        "neighbor_risk",
        ("propagated_neighbor_risk",),
        "propagated_neighbor_risk",
    ),
)

DEFAULT_BASELINE_VALUES: dict[str, float] = {
    "liveness_score": 0.90,
    "deepfake_prob": 0.08,
    "replay_score": 0.06,
    "blink_detected": 1.0,
    "sharpness_score": 0.78,
    "moire_score": 0.04,
    "frame_consistency": 0.94,
    "doc_tamper_score": 0.07,
    "exif_anomaly_score": 0.05,
    "ocr_layout_score": 0.92,
    "ai_generated_doc_score": 0.12,
    "id_format_valid": 1.0,
    "name_match_score": 1.0,
    "dob_match": 1.0,
    "id_num_match": 1.0,
    "face_similarity": 0.88,
    "device_velocity_1h": 1.0,
    "ip_velocity_24h": 1.0,
    "phone_velocity_7d": 1.0,
    "shared_entity_count": 0.0,
    "ring_cluster_size": 1.0,
    "propagated_neighbor_risk": 0.06,
}

_FEATURE_INDEX: dict[str, int] = {name: idx for idx, name in enumerate(FEATURE_NAMES)}
_GROUP_INDICES: tuple[tuple[str, tuple[int, ...], str], ...] = tuple(
    (gname, tuple(_FEATURE_INDEX[f] for f in feats), rep)
    for gname, feats, rep in SIGNAL_GROUPS
)


def feature_vector_to_array(fv: FeatureVector) -> np.ndarray:
    """Convert a FeatureVector into a canonical 1D float64 array matching FEATURE_NAMES."""
    vals: list[float] = []
    for fname in FEATURE_NAMES:
        raw = getattr(fv, fname)
        if isinstance(raw, bool):
            vals.append(1.0 if raw else 0.0)
        else:
            vals.append(float(raw))
    return np.asarray(vals, dtype=np.float64)


def default_baseline_array() -> np.ndarray:
    """Return canonical clean-applicant baseline array."""
    return np.asarray([DEFAULT_BASELINE_VALUES[f] for f in FEATURE_NAMES], dtype=np.float64)


def _format_group_explanation(
    group_name: str,
    fv: FeatureVector,
    shapley_val: float,
) -> str:
    effect = (
        f"increased risk by +{shapley_val:.3f}"
        if shapley_val > 1e-4
        else (f"reduced risk by {shapley_val:.3f}" if shapley_val < -1e-4 else "had neutral risk impact")
    )
    if group_name == "liveness_deepfake":
        return (
            f"Liveness/deepfake signals (liveness={fv.liveness_score:.2f}, deepfake={fv.deepfake_prob:.2f}, "
            f"replay={fv.replay_score:.2f}, blink={fv.blink_detected}) {effect}."
        )
    if group_name == "document_forensics":
        return (
            f"Document forensics (tamper={fv.doc_tamper_score:.2f}, exif={fv.exif_anomaly_score:.2f}, "
            f"ai_doc={fv.ai_generated_doc_score:.2f}) {effect}."
        )
    if group_name == "id_cross_check":
        return (
            f"ID format & cross-check (id_valid={fv.id_format_valid}, name={fv.name_match_score:.2f}, "
            f"dob_match={fv.dob_match}, id_match={fv.id_num_match}) {effect}."
        )
    if group_name == "face_match":
        return f"ID-to-selfie face similarity ({fv.face_similarity:.2f}) {effect}."
    if group_name == "velocity":
        return (
            f"Entity velocity (device_1h={fv.device_velocity_1h}, ip_24h={fv.ip_velocity_24h}, "
            f"phone_7d={fv.phone_velocity_7d}) {effect}."
        )
    if group_name == "graph_mule_ring":
        return (
            f"Mule-ring linkage (shared_entities={fv.shared_entity_count}, "
            f"cluster_size={fv.ring_cluster_size}) {effect}."
        )
    if group_name == "neighbor_risk":
        return f"Propagated ring neighbor risk ({fv.propagated_neighbor_risk:.2f}) {effect}."
    return f"{group_name} {effect}."


def compute_exact_shapley(
    fv: FeatureVector,
    predict_fn: Callable[[np.ndarray], np.ndarray],
    baseline: np.ndarray | None = None,
) -> tuple[list[SignalAttribution], float]:
    """Compute exact Coalition Shapley values over all 7 signal groups (2^7 = 128 coalitions).

    Guarantees exact efficiency: sum(a.shapley_value for a in attributions) == p_fraud - baseline_pred.
    Returns (attributions, baseline_pred).
    """
    x = feature_vector_to_array(fv)
    b = default_baseline_array() if baseline is None else np.asarray(baseline, dtype=np.float64)
    if x.shape != b.shape:
        raise ValueError(f"Feature vector shape {x.shape} != baseline shape {b.shape}")

    m = len(_GROUP_INDICES)
    n_coalitions = 1 << m

    # Build all 2^M coalition inputs in a single vectorized matrix
    X_coal = np.tile(b, (n_coalitions, 1))
    for mask in range(n_coalitions):
        for g_idx in range(m):
            if (mask >> g_idx) & 1:
                feat_idxs = _GROUP_INDICES[g_idx][1]
                for fi in feat_idxs:
                    X_coal[mask, fi] = x[fi]

    v = np.asarray(predict_fn(X_coal), dtype=np.float64).reshape(-1)
    if v.shape[0] != n_coalitions:
        raise RuntimeError(f"Expected {n_coalitions} coalition predictions, got {v.shape[0]}")

    baseline_pred = float(v[0])
    fact_m = float(math.factorial(m))
    weights = [
        float(math.factorial(k) * math.factorial(m - 1 - k)) / fact_m
        for k in range(m)
    ]

    attributions: list[SignalAttribution] = []
    for g_idx, (g_name, feat_idxs, default_rep) in enumerate(_GROUP_INDICES):
        bit = 1 << g_idx
        phi = 0.0
        for mask in range(n_coalitions):
            if mask & bit:
                continue
            k = mask.bit_count()
            phi += weights[k] * float(v[mask | bit] - v[mask])

        # Select representative feature in group with largest absolute deviation from baseline
        rep_feature = default_rep
        best_dev = -1.0
        for fi in feat_idxs:
            dev = abs(float(x[fi] - b[fi]))
            if dev > best_dev:
                best_dev = dev
                rep_feature = FEATURE_NAMES[fi]

        if phi > 1e-4:
            direction = AttributionDirection.RISK_INCREASING
        elif phi < -1e-4:
            direction = AttributionDirection.RISK_DECREASING
        else:
            direction = AttributionDirection.NEUTRAL

        attributions.append(
            SignalAttribution(
                signal_group=g_name,
                feature_name=rep_feature,
                shapley_value=float(phi),
                direction=direction,
                explanation=_format_group_explanation(g_name, fv, float(phi)),
            )
        )

    return attributions, baseline_pred
