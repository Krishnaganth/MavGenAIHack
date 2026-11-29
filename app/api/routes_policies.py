"""Product-aware Policy Console routes (list, propose, maker-checker approve, simulate)."""

from __future__ import annotations

from typing import Optional

import numpy as np
from fastapi import APIRouter, HTTPException, Query, Request, status

from app.contracts.schemas import (
    DecisionAction,
    FeatureVector,
    Policy,
    PolicyApprovalRequest,
    PolicySimulationRequest,
    PolicySimulationResponse,
    PolicyStatus,
    PolicyUpdateRequest,
    ProductType,
    utc_now,
)
from app.decision.attribution import feature_vector_to_array
from app.learning.retrainer import get_cached_base_datasets

router = APIRouter(prefix="/api/policies", tags=["policies"])


def _next_policy_version(repo, product_type: ProductType) -> str:
    existing = {p.version for p in repo.list_policies(product_type=product_type)}
    idx = len(existing) + 1
    while f"v{idx}_{product_type.value}" in existing:
        idx += 1
    return f"v{idx}_{product_type.value}"


@router.get("", response_model=list[Policy])
def list_policies(
    request: Request,
    product_type: Optional[ProductType] = Query(default=None),
) -> list[Policy]:
    """List active, pending-approval, and archived policies across products."""
    return request.app.state.repo.list_policies(product_type=product_type)


@router.post("", response_model=Policy, status_code=status.HTTP_201_CREATED)
def propose_policy(req: PolicyUpdateRequest, request: Request) -> Policy:
    """Propose a new product-specific policy version in pending_approval status."""
    created_by = req.created_by.strip()
    if not created_by:
        raise HTTPException(status_code=400, detail="created_by must not be blank.")

    repo = request.app.state.repo
    version = _next_policy_version(repo, req.product_type)
    policy = Policy(
        version=version,
        product_type=req.product_type,
        thresholds=req.thresholds,
        cost_weights=req.cost_weights,
        rules=req.rules,
        status=PolicyStatus.PENDING_APPROVAL,
        shadow_mode=req.shadow_mode,
        extension_notes=(
            req.notes
            if req.notes
            else "Telecom SIM onboarding can be added as an additional ProductType policy profile."
        ),
        created_by=created_by,
        created_at=utc_now(),
    )
    return repo.save_policy(policy)


@router.post("/{version}/approve", response_model=Policy)
def approve_or_reject_policy(
    version: str,
    req: PolicyApprovalRequest,
    request: Request,
) -> Policy:
    """Maker-checker second-approver confirmation/rejection for a pending policy version."""
    repo = request.app.state.repo
    policy = repo.get_policy(version)
    if policy is None:
        raise HTTPException(status_code=404, detail=f"Policy version '{version}' not found.")

    approved_by = req.approved_by.strip()
    if not approved_by:
        raise HTTPException(
            status_code=400,
            detail="Maker-checker violation: approved_by must not be blank.",
        )

    if policy.status != PolicyStatus.PENDING_APPROVAL:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Policy '{version}' is in status '{policy.status.value}', "
                "expected 'pending_approval'."
            ),
        )

    if approved_by == policy.created_by.strip():
        raise HTTPException(
            status_code=400,
            detail="Maker-checker violation: approved_by must differ from created_by.",
        )

    if req.decision == "approve":
        return repo.activate_policy(version, approved_by)

    rejected_policy = policy.model_copy(
        update={
            "status": PolicyStatus.ARCHIVED,
            "approved_by": approved_by,
            "approved_at": utc_now(),
        }
    )
    with repo.db.connection() as conn:
        conn.execute(
            """
            UPDATE policies
            SET status = 'archived', approved_by = ?, approved_at = ?, policy_json = ?
            WHERE version = ?
            """,
            (
                approved_by,
                rejected_policy.approved_at.isoformat() if rejected_policy.approved_at else None,
                rejected_policy.model_dump_json(),
                version,
            ),
        )
    repo.append_audit_log(
        event_type="policy_rejected",
        actor_id=approved_by,
        actor_role="fraud_risk_manager",
        entity_type="policy",
        entity_id=version,
        summary=f"Pending policy {version} rejected by {approved_by}.",
        details={
            "created_by": policy.created_by,
            "approved_by": approved_by,
            "notes": req.notes,
        },
    )
    return rejected_policy


@router.post("/simulate", response_model=PolicySimulationResponse)
def simulate_policy(req: PolicySimulationRequest, request: Request) -> PolicySimulationResponse:
    """Evaluate proposed thresholds & cost weights over the labeled evaluation dataset."""
    repo = request.app.state.repo
    fusion_model = request.app.state.fusion_model

    bundle = get_cached_base_datasets(registry=getattr(request.app.state, "registry", None))
    X_rows: list[np.ndarray] = [bundle["X_eval"]]
    y_parts: list[np.ndarray] = [bundle["y_eval"]]

    # Include any labeled live cases from SQLite
    with repo.db.connection() as conn:
        live_labeled = conn.execute(
            """
            SELECT feature_vector_json, ground_truth_label
            FROM cases
            WHERE is_seeded = 0 AND ground_truth_label IN (0, 1) AND feature_vector_json IS NOT NULL
            """
        ).fetchall()
    if live_labeled:
        extra_x = []
        extra_y = []
        for r in live_labeled:
            fv = FeatureVector.model_validate_json(r["feature_vector_json"])
            extra_x.append(feature_vector_to_array(fv))
            extra_y.append(int(r["ground_truth_label"]))
        X_rows.append(np.vstack(extra_x))
        y_parts.append(np.asarray(extra_y, dtype=int))

    X_sim = np.vstack(X_rows)
    y_sim = np.concatenate(y_parts)
    probs = fusion_model.predict_proba_batch(X_sim)

    t = req.thresholds
    w = req.cost_weights
    total_count = int(len(y_sim))
    pos_total = int(np.sum(y_sim == 1))
    neg_total = int(np.sum(y_sim == 0))

    fraud_caught = 0
    false_rejects = 0
    manual_reviews = 0
    net_cost = 0.0

    for p, lbl in zip(probs, y_sim):
        pf = float(p)
        y = int(lbl)
        if pf < t.approve_below:
            action = DecisionAction.APPROVE
        elif pf < t.recapture_below:
            action = DecisionAction.RE_CAPTURE
        elif pf < t.live_agent_below:
            action = DecisionAction.LIVE_AGENT_CALL
        elif pf < t.human_review_below:
            action = DecisionAction.HUMAN_REVIEW
        else:
            action = DecisionAction.REJECT

        if y == 1 and action != DecisionAction.APPROVE:
            fraud_caught += 1
        if y == 0 and action == DecisionAction.REJECT:
            false_rejects += 1
        if action in (DecisionAction.HUMAN_REVIEW, DecisionAction.LIVE_AGENT_CALL):
            manual_reviews += 1

        if action == DecisionAction.APPROVE:
            if y == 1:
                net_cost += w.missed_fraud
        elif action == DecisionAction.RE_CAPTURE:
            net_cost += w.recapture
            if y == 1:
                net_cost += 0.15 * w.missed_fraud
        elif action == DecisionAction.LIVE_AGENT_CALL:
            net_cost += w.live_agent_call
            if y == 1:
                net_cost += 0.06 * w.missed_fraud
        elif action == DecisionAction.HUMAN_REVIEW:
            net_cost += w.manual_review
            if y == 1:
                net_cost += 0.04 * w.missed_fraud
        else:  # REJECT
            if y == 0:
                net_cost += w.false_reject

    return PolicySimulationResponse(
        fraud_caught_rate=round(fraud_caught / max(1, pos_total), 4),
        false_reject_rate=round(false_rejects / max(1, neg_total), 4),
        manual_review_rate=round(manual_reviews / max(1, total_count), 4),
        expected_net_cost=round(float(net_cost), 2),
        evaluated_count=total_count,
    )
