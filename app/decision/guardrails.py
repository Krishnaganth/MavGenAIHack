"""Deterministic hard-rule guardrails evaluated alongside learned fusion (R4)."""

from __future__ import annotations

from typing import Any, Optional

from pydantic import BaseModel, ConfigDict, Field

from app.contracts.schemas import DecisionAction, FeatureVector, Policy, PolicyRule

ACTION_SEVERITY: dict[DecisionAction, int] = {
    DecisionAction.APPROVE: 0,
    DecisionAction.RE_CAPTURE: 1,
    DecisionAction.LIVE_AGENT_CALL: 2,
    DecisionAction.HUMAN_REVIEW: 3,
    DecisionAction.REJECT: 4,
}


class GuardrailResult(BaseModel):
    """Structured outcome from evaluating deterministic BFSI guardrails."""

    model_config = ConfigDict(extra="forbid")

    triggered_rules: list[str] = Field(default_factory=list)
    reasons: list[str] = Field(default_factory=list)
    block_approve: bool = False
    forced_action: Optional[DecisionAction] = None
    min_action: Optional[DecisionAction] = None
    max_action: Optional[DecisionAction] = None
    recommended_next_step: Optional[str] = None


def _extract_signal_detail(fv: FeatureVector, detector_name: str, key: str, default: Any = None) -> Any:
    for sig in fv.raw_signals:
        if sig.detector_name == detector_name or detector_name in sig.detector_name:
            if key in sig.details:
                return sig.details[key]
    return default


def _eval_policy_rule(fv: FeatureVector, rule: PolicyRule) -> bool:
    if not rule.enabled:
        return False
    if not hasattr(fv, rule.feature):
        return False
    raw_val = getattr(fv, rule.feature)
    if isinstance(raw_val, bool):
        val = 1.0 if raw_val else 0.0
    elif isinstance(raw_val, (int, float)):
        val = float(raw_val)
    else:
        return False

    thr = float(rule.threshold)
    op = rule.operator
    if op == "gt":
        return val > thr
    if op == "gte":
        return val >= thr
    if op == "lt":
        return val < thr
    if op == "lte":
        return val <= thr
    if op == "eq":
        return abs(val - thr) < 1e-9
    if op == "neq":
        return abs(val - thr) >= 1e-9
    return False


def _max_severity_action(a: Optional[DecisionAction], b: Optional[DecisionAction]) -> Optional[DecisionAction]:
    if a is None:
        return b
    if b is None:
        return a
    return a if ACTION_SEVERITY[a] >= ACTION_SEVERITY[b] else b


def evaluate_guardrails(
    fv: FeatureVector,
    policy: Optional[Policy] = None,
    *,
    p_fraud: Optional[float] = None,
    confirmed_fraud_neighbors: Optional[int] = None,
) -> GuardrailResult:
    """Evaluate fixed BFSI hard rules + policy-configured deterministic rules."""
    triggered: list[str] = []
    reasons: list[str] = []
    block_approve = False
    forced_action: Optional[DecisionAction] = None
    min_action: Optional[DecisionAction] = None
    max_action: Optional[DecisionAction] = None
    next_steps: list[str] = []

    # Pull optional diagnostic metadata from raw_signals
    frame_count = _extract_signal_detail(fv, "liveness", "frame_count", None)
    liveness_face_detected = _extract_signal_detail(fv, "liveness", "face_detected", True)
    selfie_face_detected = _extract_signal_detail(fv, "face_match", "selfie_face_detected", True)
    if confirmed_fraud_neighbors is None:
        confirmed_fraud_neighbors = int(
            _extract_signal_detail(fv, "graph_link", "confirmed_fraud_neighbors", 0) or 0
        )

    # 1. Unreadable capture / missing face -> re-capture
    unreadable_capture = (
        (frame_count is not None and int(frame_count) == 0)
        or fv.sharpness_score <= 0.03
        or (
            liveness_face_detected is False
            and selfie_face_detected is False
            and fv.sharpness_score < 0.25
        )
    )
    if unreadable_capture:
        triggered.append("GR-UNREADABLE-CAPTURE")
        reasons.append("No clear face or decodable capture frames detected; re-capture required.")
        block_approve = True
        forced_action = DecisionAction.RE_CAPTURE
        next_steps.append("Prompt applicant to re-capture selfie/video in clear lighting.")

    # 2. Invalid Aadhaar Verhoeff checksum or invalid PAN format -> blocks auto-approve
    if not fv.id_format_valid:
        triggered.append("GR-ID-FORMAT")
        reasons.append("Invalid ID format or Aadhaar Verhoeff checksum failed; auto-approval blocked.")
        block_approve = True
        min_action = _max_severity_action(min_action, DecisionAction.HUMAN_REVIEW)
        next_steps.append("Verify ID number and document authenticity via human review or re-capture.")

    # 3. Confirmed mule-ring neighbors or extreme ring contagion -> escalate >= human_review
    severe_ring = (
        confirmed_fraud_neighbors >= 2
        or (fv.propagated_neighbor_risk >= 0.75 and fv.ring_cluster_size >= 3)
    )
    if severe_ring:
        triggered.append("GR-MULE-RING")
        reasons.append(
            f"Mule-ring contagion guardrail triggered (cluster_size={fv.ring_cluster_size}, "
            f"neighbor_risk={fv.propagated_neighbor_risk:.2f}, confirmed_neighbors={confirmed_fraud_neighbors})."
        )
        block_approve = True
        min_action = _max_severity_action(min_action, DecisionAction.HUMAN_REVIEW)
        next_steps.append("Escalate to fraud analyst with linked mule-ring cluster graph.")

    # 4. Severe document forgery + form mismatch or face mismatch -> escalate >= human_review / reject
    severe_doc_forgery = fv.doc_tamper_score >= 0.80 or fv.ai_generated_doc_score >= 0.80
    has_cross_mismatch = (
        not fv.dob_match
        or not fv.id_num_match
        or fv.name_match_score < 0.80
        or fv.face_similarity < 0.45
    )
    if severe_doc_forgery and has_cross_mismatch:
        triggered.append("GR-DOC-FORGERY-MISMATCH")
        reasons.append(
            f"Severe document forgery (tamper={fv.doc_tamper_score:.2f}, ai={fv.ai_generated_doc_score:.2f}) "
            "combined with form/face discrepancy."
        )
        block_approve = True
        target = (
            DecisionAction.REJECT
            if (fv.doc_tamper_score >= 0.88 or (not fv.dob_match and not fv.id_num_match))
            else DecisionAction.HUMAN_REVIEW
        )
        min_action = _max_severity_action(min_action, target)
        next_steps.append("Escalate forged document and cross-check discrepancies for rejection/maker-checker.")

    # 4b. Standalone ID-vs-form cross-check mismatch (even on untampered IDs) -> block auto-approve
    cross_check_mismatch = (
        not fv.dob_match
        or not fv.id_num_match
        or fv.name_match_score < 0.75
    )
    if cross_check_mismatch:
        triggered.append("GR-CROSS-CHECK-MISMATCH")
        block_approve = True
        if fv.ocr_layout_score < 0.25:
            reasons.append(
                f"ID OCR layout unreadable/incomplete (ocr_layout={fv.ocr_layout_score:.2f}) with "
                "unverified form cross-check; re-capture required."
            )
            min_action = _max_severity_action(min_action, DecisionAction.RE_CAPTURE)
            next_steps.append("Prompt applicant to re-capture a clear, readable photo of the ID document.")
        else:
            reasons.append(
                f"Applicant form details do not match ID card (name_match={fv.name_match_score:.2f}, "
                f"dob_match={fv.dob_match}, id_num_match={fv.id_num_match}); auto-approval blocked."
            )
            min_action = _max_severity_action(min_action, DecisionAction.HUMAN_REVIEW)
            next_steps.append("Escalate ID-vs-form identity discrepancy for KYC analyst review.")

    # 5. Evaluate any policy-defined PolicyRule objects
    if policy is not None:
        for rule in policy.rules:
            if _eval_policy_rule(fv, rule):
                if rule.rule_id not in triggered:
                    triggered.append(rule.rule_id)
                    reasons.append(f"{rule.name}: {rule.description}")
                if rule.action != DecisionAction.APPROVE:
                    block_approve = True
                min_action = _max_severity_action(min_action, rule.action)

    # 6. Borderline liveness protection (R1):
    # When 0.35 <= deepfake_prob <= 0.65 (or borderline liveness) without hard doc forgery or fraud ring,
    # protect genuine customers by recommending/forcing re-capture (challenge) instead of reject.
    borderline_deepfake = 0.35 <= fv.deepfake_prob <= 0.65
    borderline_liveness = 0.35 <= (1.0 - fv.liveness_score) <= 0.65
    approve_cutoff = policy.thresholds.approve_below if policy is not None else 0.25
    onnx_spoof = _extract_signal_detail(fv, "liveness", "onnx_spoof_prob", None)
    clean_synthetic_onnx_baseline = (
        onnx_spoof is not None
        and float(onnx_spoof) >= 0.85
        and fv.sharpness_score >= 0.80
        and fv.frame_consistency >= 0.90
        and fv.moire_score < 0.15
        and fv.replay_score < 0.45
    )
    fusion_allows_approve = p_fraud is not None and p_fraud < approve_cutoff
    is_genuinely_borderline = (
        (borderline_deepfake or borderline_liveness)
        and not fusion_allows_approve
        and not clean_synthetic_onnx_baseline
    )
    no_hard_forgery_or_ring = (
        not severe_doc_forgery
        and not severe_ring
        and fv.doc_tamper_score < 0.70
        and fv.ai_generated_doc_score < 0.75
        and fv.dob_match
        and fv.id_num_match
        and fv.name_match_score >= 0.75
        and fv.face_similarity >= 0.45
        and fv.propagated_neighbor_risk < 0.65
        and not (fv.ring_cluster_size >= 3 and fv.shared_entity_count >= 2)
    )
    if is_genuinely_borderline and no_hard_forgery_or_ring and not unreadable_capture:
        triggered.append("GR-BORDERLINE-LIVENESS")
        reasons.append(
            f"Borderline liveness/deepfake signal (deepfake_prob={fv.deepfake_prob:.2f}, "
            f"liveness={fv.liveness_score:.2f}) without hard forgery or ring; routing to re-capture challenge."
        )
        block_approve = True
        # Prevent hard rejection; if no higher non-reject escalation forced, route to re-capture
        max_action = (
            DecisionAction.HUMAN_REVIEW
            if (
                min_action is not None
                and ACTION_SEVERITY[min_action] >= ACTION_SEVERITY[DecisionAction.HUMAN_REVIEW]
            )
            else DecisionAction.RE_CAPTURE
        )
        if min_action is None or ACTION_SEVERITY[min_action] < ACTION_SEVERITY[DecisionAction.HUMAN_REVIEW]:
            forced_action = DecisionAction.RE_CAPTURE
        next_steps.append("Issue randomized liveness challenge / re-capture before rejection.")

    recommended_next_step = next_steps[0] if next_steps else None
    return GuardrailResult(
        triggered_rules=triggered,
        reasons=reasons,
        block_approve=block_approve,
        forced_action=forced_action,
        min_action=min_action,
        max_action=max_action,
        recommended_next_step=recommended_next_step,
    )
