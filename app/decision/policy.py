"""Product-aware, cost-aware adaptive decision policy engine (R4).

Supports savings_account, loan, and wallet product profiles from SQLite policies,
plus a documented telecom_sim extension preset. Combines probability thresholds,
expected-cost minimization over ProductCostMatrix, next-best-informative-step
routing, uncertainty escalation, and hard-rule guardrails.
"""

from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

from app.contracts.schemas import (
    DecisionAction,
    FeatureVector,
    Policy,
    PolicyThresholds,
    ProductCostMatrix,
    ProductType,
)
from app.decision.guardrails import ACTION_SEVERITY, GuardrailResult

# Documented extension profile (not yet a ProductType enum member until pilot expansion)
TELECOM_SIM_EXTENSION_PROFILE: dict[str, object] = {
    "profile_name": "telecom_sim",
    "description": (
        "Extension profile for Telecom SIM eKYC / SIM-swap prevention: tight velocity/ring "
        "thresholds, low false-reject cost, fast re-capture for low-light selfies."
    ),
    "thresholds": {
        "approve_below": 0.28,
        "recapture_below": 0.48,
        "live_agent_below": 0.68,
        "human_review_below": 0.84,
        "uncertainty_escalation_threshold": 0.24,
    },
    "cost_weights": {
        "missed_fraud": 25000.0,
        "false_reject": 900.0,
        "manual_review": 95.0,
        "recapture": 20.0,
        "live_agent_call": 140.0,
    },
}


class PolicyDecisionResult(BaseModel):
    """Output of adaptive cost-aware policy evaluation."""

    model_config = ConfigDict(extra="forbid")

    action: DecisionAction
    shadow_would_have_done: Optional[DecisionAction] = None
    next_best_step: str
    expected_costs: dict[str, float] = Field(default_factory=dict)
    cost_optimal_action: DecisionAction
    policy_version: str


def compute_expected_costs(
    *,
    p_fraud: float,
    uncertainty: float,
    fv: FeatureVector,
    cost_weights: ProductCostMatrix,
) -> dict[str, float]:
    """Compute illustrative expected INR cost for each of the 5 candidate actions."""
    p = min(1.0, max(0.0, float(p_fraud)))
    u = min(1.0, max(0.0, float(uncertainty)))

    # 1. Approve: bears full missed_fraud risk
    c_approve = p * cost_weights.missed_fraud

    # 2. Reject: bears full false_reject lost LTV
    c_reject = (1.0 - p) * cost_weights.false_reject

    # 3. Human review: fixed review cost + small residual error
    c_human_review = (
        cost_weights.manual_review
        + 0.04 * p * cost_weights.missed_fraud
        + 0.03 * (1.0 - p) * cost_weights.false_reject
    )

    # 4. Live agent call (V-CIP): higher ops cost than passive review, resolves high uncertainty
    vcip_residual_fraud = 0.06 if p < 0.70 else 0.14
    c_live_agent = (
        cost_weights.live_agent_call
        + vcip_residual_fraud * p * cost_weights.missed_fraud * (1.0 - 0.35 * u)
        + 0.02 * (1.0 - p) * cost_weights.false_reject
    )

    # 5. Re-capture: cheap informative step when signal issue is capture/liveness noise;
    #    ineffective when primary risk is graph ring or hard forgery.
    non_capture_risk = max(
        fv.propagated_neighbor_risk if fv.ring_cluster_size >= 3 else 0.0,
        fv.doc_tamper_score if fv.doc_tamper_score >= 0.75 else 0.0,
    )
    capture_ambiguity = max(
        1.0 - fv.sharpness_score,
        1.0 if 0.30 <= fv.deepfake_prob <= 0.68 else 0.0,
        u,
    )
    recapture_residual_fraud = (0.08 + 0.55 * non_capture_risk) * (1.0 - 0.25 * min(1.0, capture_ambiguity))
    c_recapture = (
        cost_weights.recapture
        + recapture_residual_fraud * p * cost_weights.missed_fraud
        + 0.04 * (1.0 - p) * cost_weights.false_reject
    )

    return {
        DecisionAction.APPROVE.value: round(c_approve, 2),
        DecisionAction.RE_CAPTURE.value: round(c_recapture, 2),
        DecisionAction.LIVE_AGENT_CALL.value: round(c_live_agent, 2),
        DecisionAction.HUMAN_REVIEW.value: round(c_human_review, 2),
        DecisionAction.REJECT.value: round(c_reject, 2),
    }


def _next_best_step_for_action(
    action: DecisionAction,
    fv: FeatureVector,
    guardrails: GuardrailResult,
    discrepancies: list[str],
) -> str:
    if guardrails.recommended_next_step and action in (
        DecisionAction.RE_CAPTURE,
        DecisionAction.HUMAN_REVIEW,
        DecisionAction.REJECT,
    ):
        return guardrails.recommended_next_step

    if action == DecisionAction.APPROVE:
        return "Proceed to instant digital onboarding completion."
    if action == DecisionAction.RE_CAPTURE:
        if fv.sharpness_score < 0.45 or not fv.blink_detected:
            return "Request fresh selfie/video liveness challenge in brighter, steady lighting."
        if fv.face_similarity < 0.60:
            return "Prompt applicant to re-capture clear ID card portrait and centered selfie."
        return "Issue randomized liveness challenge to resolve borderline biometric signal."
    if action == DecisionAction.LIVE_AGENT_CALL:
        if fv.product_type == ProductType.LOAN:
            return "Route to V-CIP live video agent call for high-value loan identity confirmation."
        return "Initiate live video agent call to verify identity and resolve moderate-risk uncertainty."
    if action == DecisionAction.HUMAN_REVIEW:
        if fv.ring_cluster_size >= 3 or fv.propagated_neighbor_risk >= 0.45:
            return "Queue for KYC fraud analyst review with linked mule-ring graph inspection."
        if discrepancies:
            return f"Queue for analyst review of document discrepancies ({'; '.join(discrepancies[:2])})."
        return "Queue for KYC analyst manual inspection of evidence and signals."
    return "Hold onboarding and submit rejection for second-approver maker-checker confirmation."


def select_policy_action(
    *,
    fv: FeatureVector,
    p_fraud: float,
    uncertainty: float,
    policy: Policy,
    guardrails: GuardrailResult,
    discrepancies: list[str] | None = None,
    shadow_mode_override: bool = False,
) -> PolicyDecisionResult:
    """Select adaptive action among all 5 actions using thresholds, cost matrix, and guardrails."""
    discrepancies = discrepancies or []
    t: PolicyThresholds = policy.thresholds
    w: ProductCostMatrix = policy.cost_weights

    expected_costs = compute_expected_costs(
        p_fraud=p_fraud,
        uncertainty=uncertainty,
        fv=fv,
        cost_weights=w,
    )
    cost_optimal_key = min(expected_costs, key=lambda k: expected_costs[k])
    cost_optimal_action = DecisionAction(cost_optimal_key)

    # 1. Product threshold band
    if p_fraud < t.approve_below:
        action = DecisionAction.APPROVE
    elif p_fraud < t.recapture_below:
        action = DecisionAction.RE_CAPTURE
    elif p_fraud < t.live_agent_below:
        action = DecisionAction.LIVE_AGENT_CALL
    elif p_fraud < t.human_review_below:
        action = DecisionAction.HUMAN_REVIEW
    else:
        action = DecisionAction.REJECT

    # 2. Next-best-informative-step & uncertainty adaptation
    high_uncertainty = uncertainty >= t.uncertainty_escalation_threshold
    noisy_or_borderline_capture = (
        (0.30 <= fv.deepfake_prob <= 0.68)
        or fv.sharpness_score < 0.45
        or (not fv.blink_detected and fv.liveness_score < 0.72)
    )
    ring_or_doc_risk = (
        fv.propagated_neighbor_risk >= 0.50
        or (fv.ring_cluster_size >= 3 and fv.shared_entity_count >= 2)
        or fv.doc_tamper_score >= 0.65
        or not fv.dob_match
        or not fv.id_num_match
    )

    if action == DecisionAction.APPROVE and high_uncertainty:
        if noisy_or_borderline_capture:
            action = DecisionAction.RE_CAPTURE
        elif fv.product_type == ProductType.LOAN or p_fraud >= max(0.10, t.approve_below * 0.65):
            action = DecisionAction.LIVE_AGENT_CALL

    elif action == DecisionAction.RE_CAPTURE:
        # If risk stems from mule ring / doc tampering rather than noisy capture, escalate past re-capture
        if ring_or_doc_risk and not noisy_or_borderline_capture:
            action = (
                DecisionAction.HUMAN_REVIEW
                if fv.ring_cluster_size >= 3 or fv.doc_tamper_score >= 0.70
                else DecisionAction.LIVE_AGENT_CALL
            )
        elif fv.product_type == ProductType.LOAN and high_uncertainty and p_fraud >= 0.25:
            action = DecisionAction.LIVE_AGENT_CALL

    elif action == DecisionAction.LIVE_AGENT_CALL:
        # If capture itself is borderline/blurry without doc/ring fraud, cheap re-capture first
        if noisy_or_borderline_capture and not ring_or_doc_risk and p_fraud < t.live_agent_below - 0.05:
            action = DecisionAction.RE_CAPTURE

    elif action == DecisionAction.REJECT and high_uncertainty and p_fraud < min(0.92, t.human_review_below + 0.06):
        # High uncertainty just above reject cutoff -> prefer human review before hard reject
        action = DecisionAction.HUMAN_REVIEW

    # 3. Cost-matrix sensitivity adjustment near boundaries or extreme cost ratios.
    #    Keep approve_below authoritative for low-uncertainty genuine sessions under baseline
    #    cost ratios; only override APPROVE when missed_fraud risk sharply exceeds false_reject LTV.
    if action == DecisionAction.APPROVE and (
        (
            p_fraud >= t.approve_below * 0.70
            and expected_costs[DecisionAction.APPROVE.value]
            > max(expected_costs[DecisionAction.HUMAN_REVIEW.value] * 1.6, w.false_reject * 8.0)
        )
        or expected_costs[DecisionAction.APPROVE.value]
        > max(expected_costs[DecisionAction.HUMAN_REVIEW.value] * 1.6, w.false_reject * 12.0)
    ):
        action = DecisionAction.LIVE_AGENT_CALL if fv.product_type == ProductType.LOAN else DecisionAction.HUMAN_REVIEW
    elif (
        action == DecisionAction.HUMAN_REVIEW
        and expected_costs[DecisionAction.REJECT.value] < expected_costs[DecisionAction.HUMAN_REVIEW.value] * 0.75
        and p_fraud >= max(t.live_agent_below, t.human_review_below - 0.06)
    ):
        action = DecisionAction.REJECT
    elif action == DecisionAction.REJECT and expected_costs[DecisionAction.REJECT.value] > expected_costs[DecisionAction.HUMAN_REVIEW.value] * 1.6 and p_fraud < 0.93:
        action = DecisionAction.HUMAN_REVIEW

    # 4. Deterministic hard-rule guardrails (authoritative safety bounds)
    if guardrails.block_approve and action == DecisionAction.APPROVE:
        action = DecisionAction.RE_CAPTURE

    if guardrails.min_action is not None:
        if ACTION_SEVERITY[action] < ACTION_SEVERITY[guardrails.min_action]:
            action = guardrails.min_action

    if guardrails.forced_action is not None:
        # Forced re-capture applies unless a higher non-reject review escalation was mandated
        if guardrails.min_action is None or ACTION_SEVERITY[guardrails.min_action] < ACTION_SEVERITY[DecisionAction.HUMAN_REVIEW]:
            action = guardrails.forced_action

    if guardrails.max_action is not None:
        if ACTION_SEVERITY[action] > ACTION_SEVERITY[guardrails.max_action]:
            action = guardrails.max_action

    next_step = _next_best_step_for_action(action, fv, guardrails, discrepancies)

    shadow_enabled = bool(policy.shadow_mode or shadow_mode_override)
    if shadow_enabled:
        return PolicyDecisionResult(
            action=DecisionAction.APPROVE,
            shadow_would_have_done=action,
            next_best_step=f"[Shadow Mode — would have done {action.value}] {next_step}",
            expected_costs=expected_costs,
            cost_optimal_action=cost_optimal_action,
            policy_version=policy.version,
        )

    return PolicyDecisionResult(
        action=action,
        shadow_would_have_done=None,
        next_best_step=next_step,
        expected_costs=expected_costs,
        cost_optimal_action=cost_optimal_action,
        policy_version=policy.version,
    )
