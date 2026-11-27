"""Structured-signal rationale & analyst escalation summary builder (R4).

Offline local template engine by default. Optional external LLM narrative polish
is strictly gated behind SENTINEL_LLM_API_KEY or OPENAI_API_KEY and receives
structured signals only — it never influences or overrides the decision.
"""

from __future__ import annotations

import os
from typing import Optional

import httpx

from app.contracts.schemas import (
    AttributionDirection,
    DecisionAction,
    FeatureVector,
    Policy,
    SignalAttribution,
    SignalResult,
)
from app.decision.guardrails import GuardrailResult

_ACTION_LABELS: dict[DecisionAction, str] = {
    DecisionAction.APPROVE: "Auto-Approve",
    DecisionAction.RE_CAPTURE: "Re-Capture / Liveness Challenge",
    DecisionAction.LIVE_AGENT_CALL: "Live Video Agent Call (V-CIP)",
    DecisionAction.HUMAN_REVIEW: "KYC Analyst Human Review",
    DecisionAction.REJECT: "Reject (Subject to Maker-Checker)",
}


def build_rationale(
    *,
    fv: FeatureVector,
    p_fraud: float,
    uncertainty: float,
    action: DecisionAction,
    attributions: list[SignalAttribution],
    guardrails: GuardrailResult,
    policy: Policy,
    discrepancies: list[str],
    next_best_step: str,
) -> str:
    """Build deterministic natural-language rationale strictly from structured signals."""
    parts: list[str] = [
        f"Decision '{_ACTION_LABELS.get(action, action.value)}' selected for {fv.product_type.value} "
        f"(policy {policy.version}): calibrated fraud probability p={p_fraud:.3f} (uncertainty={uncertainty:.3f})."
    ]

    if guardrails.triggered_rules:
        parts.append(
            "Guardrails triggered [" + ", ".join(guardrails.triggered_rules) + "]: "
            + " ".join(guardrails.reasons[:2])
        )

    top_pos = [
        a for a in sorted(attributions, key=lambda x: abs(x.shapley_value), reverse=True)
        if a.direction == AttributionDirection.RISK_INCREASING
    ][:3]
    if top_pos:
        drivers = "; ".join(f"{a.signal_group} (+{a.shapley_value:.3f})" for a in top_pos)
        parts.append(f"Primary risk drivers: {drivers}.")
    else:
        top_neg = [
            a for a in sorted(attributions, key=lambda x: x.shapley_value)
            if a.direction == AttributionDirection.RISK_DECREASING
        ][:2]
        if top_neg:
            mitigants = "; ".join(f"{a.signal_group} ({a.shapley_value:+.3f})" for a in top_neg)
            parts.append(f"Risk-reducing signals: {mitigants}.")

    if discrepancies:
        parts.append("Cross-check discrepancies: " + "; ".join(discrepancies[:4]) + ".")

    parts.append(f"Next step: {next_best_step}")
    return " ".join(parts)


def build_escalation_summary(
    *,
    case_id: str,
    session_id: str,
    fv: FeatureVector,
    p_fraud: float,
    uncertainty: float,
    action: DecisionAction,
    attributions: list[SignalAttribution],
    guardrails: GuardrailResult,
    discrepancies: list[str],
    linked_case_ids: list[str],
    cluster_id: Optional[str],
    signal_results: list[SignalResult],
) -> str:
    """Build an analyst-ready structured escalation summary for queue & audit PDF/JSON."""
    lines: list[str] = [
        f"Case {case_id} (Session {session_id}) | Product: {fv.product_type.value} | Action: {action.value}",
        f"Risk Score: p(fraud)={p_fraud:.3f}, Uncertainty={uncertainty:.3f}",
        (
            f"Biometrics: liveness={fv.liveness_score:.2f}, deepfake={fv.deepfake_prob:.2f}, "
            f"replay={fv.replay_score:.2f}, blink={fv.blink_detected}, face_sim={fv.face_similarity:.2f}"
        ),
        (
            f"Document: tamper={fv.doc_tamper_score:.2f}, ai_doc={fv.ai_generated_doc_score:.2f}, "
            f"id_valid={fv.id_format_valid}, name_match={fv.name_match_score:.2f}, "
            f"dob_match={fv.dob_match}, id_match={fv.id_num_match}"
        ),
        (
            f"Network/Graph: dev_1h={fv.device_velocity_1h}, ip_24h={fv.ip_velocity_24h}, "
            f"phone_7d={fv.phone_velocity_7d}, shared_entities={fv.shared_entity_count}, "
            f"cluster_size={fv.ring_cluster_size}, neighbor_risk={fv.propagated_neighbor_risk:.2f}"
        ),
    ]
    if cluster_id or linked_case_ids:
        lines.append(
            f"Linkage: cluster={cluster_id or 'none'}, linked_cases={len(linked_case_ids)} "
            f"({', '.join(linked_case_ids[:6])}{'...' if len(linked_case_ids) > 6 else ''})"
        )
    if guardrails.triggered_rules:
        lines.append("Guardrails: " + ", ".join(guardrails.triggered_rules))
    if discrepancies:
        lines.append("Discrepancies: " + "; ".join(discrepancies))

    ranked = sorted(attributions, key=lambda a: abs(a.shapley_value), reverse=True)[:4]
    if ranked:
        lines.append(
            "Top Shapley Attributions: "
            + ", ".join(f"{a.signal_group}={a.shapley_value:+.3f}" for a in ranked)
        )

    det_reasons: list[str] = []
    for sig in signal_results:
        for r in sig.reasons[:2]:
            if r not in det_reasons:
                det_reasons.append(f"[{sig.detector_name}] {r}")
    if det_reasons:
        lines.append("Key Detector Findings: " + " | ".join(det_reasons[:5]))

    return "\n".join(lines)


def maybe_generate_llm_narrative(
    *,
    fv: FeatureVector,
    p_fraud: float,
    uncertainty: float,
    action: DecisionAction,
    attributions: list[SignalAttribution],
    guardrails: GuardrailResult,
    discrepancies: list[str],
) -> Optional[str]:
    """Optionally polish explanation using an external LLM ONLY if API key env var is set.

    Strictly operates on structured signal numbers/strings; never decides outcomes.
    Returns None in offline mode (default).
    """
    api_key = (
        os.environ.get("SENTINEL_LLM_API_KEY", "").strip()
        or os.environ.get("OPENAI_API_KEY", "").strip()
    )
    if not api_key:
        return None

    base_url = os.environ.get("SENTINEL_LLM_BASE_URL", "https://api.openai.com/v1").rstrip("/")
    model = os.environ.get("SENTINEL_LLM_MODEL", "gpt-4o-mini")

    structured_facts = {
        "product_type": fv.product_type.value,
        "p_fraud": round(p_fraud, 4),
        "uncertainty": round(uncertainty, 4),
        "selected_action": action.value,
        "guardrails": guardrails.triggered_rules,
        "discrepancies": discrepancies,
        "top_attributions": [
            {
                "group": a.signal_group,
                "shapley": round(a.shapley_value, 4),
                "direction": a.direction.value,
            }
            for a in sorted(attributions, key=lambda x: abs(x.shapley_value), reverse=True)[:5]
        ],
    }

    prompt = (
        "Summarize this already-decided KYC risk screening result in 2-3 concise, "
        "audit-ready sentences for a BFSI fraud analyst. Do not alter the action or "
        f"invent facts. Structured signals: {structured_facts}"
    )

    try:
        with httpx.Client(timeout=6.0) as client:
            resp = client.post(
                f"{base_url}/chat/completions",
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": model,
                    "messages": [
                        {"role": "system", "content": "You are a BFSI compliance & fraud audit writer."},
                        {"role": "user", "content": prompt},
                    ],
                    "temperature": 0.2,
                    "max_tokens": 180,
                },
            )
            if resp.status_code == 200:
                data = resp.json()
                text = data.get("choices", [{}])[0].get("message", {}).get("content", "").strip()
                return text or None
    except Exception:  # noqa: BLE001
        return None
    return None
