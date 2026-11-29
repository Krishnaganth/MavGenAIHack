"""KYC Analyst Queue, Case Detail, Feedback, and Maker-Checker routes."""

from __future__ import annotations

import logging
from typing import Any, Optional

from fastapi import APIRouter, Header, HTTPException, Query, Request

from app.api.pii import (
    is_pii_reveal_authorized,
    mask_case_payload,
    mask_log_payload,
    mask_signal_result,
)
from app.contracts.schemas import (
    Case,
    CaseActionResponse,
    CaseListResponse,
    CasePriority,
    CaseStatus,
    DecisionAction,
    FeedbackRequest,
    MakerCheckerRequest,
    ProductType,
)
from app.graph.link_analysis import LinkAnalyzer

logger = logging.getLogger("sentinel_kyc.api.cases")

router = APIRouter(prefix="/api/cases", tags=["cases"])


def _effective_role(
    role_param: Optional[str],
    x_user_role: Optional[str],
) -> Optional[str]:
    for candidate in (x_user_role, role_param):
        if candidate is not None and candidate.strip():
            return candidate.strip()
    return None


@router.get("", response_model=CaseListResponse)
def list_cases_queue(
    request: Request,
    status: Optional[CaseStatus] = Query(default=None),
    priority: Optional[CasePriority] = Query(default=None),
    product_type: Optional[ProductType] = Query(default=None),
    cluster_id: Optional[str] = Query(default=None),
    action: Optional[DecisionAction] = Query(default=None),
    limit: int = Query(default=50, ge=1, le=500),
    offset: int = Query(default=0, ge=0),
    reveal_pii: bool = Query(default=False),
    role: Optional[str] = Query(default=None),
    x_user_role: Optional[str] = Header(default=None, alias="X-User-Role"),
) -> CaseListResponse:
    """Return priority/SLA-sorted Analyst Queue with masked PII by default."""
    repo = request.app.state.repo
    eff_role = _effective_role(role, x_user_role)
    allow_reveal = is_pii_reveal_authorized(reveal_pii, user_role=eff_role)

    clauses: list[str] = []
    params: list[Any] = []
    if status is not None:
        clauses.append("status = ?")
        params.append(status.value)
    if priority is not None:
        clauses.append("priority = ?")
        params.append(priority.value)
    if product_type is not None:
        clauses.append("product_type = ?")
        params.append(product_type.value)
    if cluster_id is not None:
        clauses.append("cluster_id = ?")
        params.append(cluster_id)
    if action is not None:
        clauses.append("action = ?")
        params.append(action.value)

    where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    order_sql = (
        "ORDER BY CASE priority "
        "WHEN 'critical' THEN 0 "
        "WHEN 'high' THEN 1 "
        "WHEN 'medium' THEN 2 "
        "ELSE 3 END ASC, "
        "sla_deadline ASC, "
        "created_at DESC"
    )

    with repo.db.connection() as conn:
        total_row = conn.execute(
            f"SELECT COUNT(*) AS cnt FROM cases {where_sql}",
            tuple(params),
        ).fetchone()
        total = int(total_row["cnt"]) if total_row else 0
        rows = conn.execute(
            f"SELECT * FROM cases {where_sql} {order_sql} LIMIT ? OFFSET ?",
            tuple(params + [limit, offset]),
        ).fetchall()

    cases: list[Case] = []
    for row in rows:
        case_obj = repo._row_to_case(row)
        raw_app = repo.get_application_by_case(case_obj.case_id) if allow_reveal else None
        cases.append(
            mask_case_payload(
                case_obj,
                reveal_pii=allow_reveal,
                raw_application=raw_app,
                user_role=eff_role,
            )
        )

    return CaseListResponse(cases=cases, total=total, pii_masked=not allow_reveal)


@router.get("/{case_id}", response_model=Case)
def get_case_detail(
    case_id: str,
    request: Request,
    reveal_pii: bool = Query(default=False),
    role: Optional[str] = Query(default=None),
    x_user_role: Optional[str] = Header(default=None, alias="X-User-Role"),
) -> Case:
    """Return full case details with side-by-side evidence artifacts & signal breakdowns."""
    repo = request.app.state.repo
    case_obj = repo.get_case(case_id)
    if case_obj is None:
        raise HTTPException(status_code=404, detail=f"Case '{case_id}' not found.")

    eff_role = _effective_role(role, x_user_role)
    allow_reveal = is_pii_reveal_authorized(reveal_pii, user_role=eff_role)

    signals = repo.get_signal_results(case_id)
    masked_signals = [
        mask_signal_result(s, reveal_pii=allow_reveal).model_dump(mode="json")
        for s in signals
    ]
    fv = repo.get_feature_vector(case_id)

    artifacts = dict(case_obj.artifacts or {})
    artifacts["signal_results"] = masked_signals
    if fv is not None:
        artifacts["feature_vector"] = fv.model_dump(mode="json", exclude={"raw_signals"})

    enriched = case_obj.model_copy(update={"artifacts": artifacts})
    raw_app = repo.get_application_by_case(case_id) if allow_reveal else None
    return mask_case_payload(
        enriched,
        reveal_pii=allow_reveal,
        raw_application=raw_app,
        user_role=eff_role,
    )


@router.post("/{case_id}/feedback", response_model=CaseActionResponse)
def submit_case_feedback(
    case_id: str,
    feedback: FeedbackRequest,
    request: Request,
) -> CaseActionResponse:
    """Record analyst decision, ground-truth label, override flag, and neighbor propagation."""
    repo = request.app.state.repo
    case_obj = repo.get_case(case_id)
    if case_obj is None:
        raise HTTPException(status_code=404, detail=f"Case '{case_id}' not found.")

    logger.info(
        "Recording analyst feedback: %s",
        mask_log_payload(
            {
                "case_id": case_id,
                "analyst_id": feedback.analyst_id,
                "action": feedback.action,
                "override_agent": feedback.override_agent,
            }
        ),
    )

    repo.record_feedback(
        case_id=case_id,
        feedback=feedback,
        previous_action=case_obj.decision.action.value,
        previous_p_fraud=case_obj.decision.p_fraud,
    )

    requires_checker = False
    if feedback.action == "reject":
        new_status = CaseStatus.PENDING_CHECKER
        requires_checker = True
        msg = "Rejection recorded by maker; awaiting second-approver checker confirmation."
    elif feedback.action == "approve":
        new_status = CaseStatus.APPROVED
        msg = "Case approved by KYC analyst."
    elif feedback.action == "re_capture":
        new_status = CaseStatus.RE_CAPTURE
        msg = "Case routed for applicant re-capture."
    else:
        new_status = CaseStatus.OPEN
        msg = "Case escalated for further fraud investigation."

    override_recorded = bool(
        case_obj.override_recorded
        or feedback.override_agent
        or (feedback.action != case_obj.decision.action.value)
    )
    gt_label = (
        feedback.ground_truth_label
        if feedback.ground_truth_label is not None
        else case_obj.ground_truth_label
    )

    updated = case_obj.model_copy(
        update={
            "status": new_status,
            "maker_action": feedback.action,
            "maker_by": feedback.analyst_id,
            "override_recorded": override_recorded,
            "ground_truth_label": gt_label,
        }
    )
    repo.save_case(updated)

    propagated_case_ids: list[str] = []
    prop_label: Optional[int] = None
    if feedback.ground_truth_label in (0, 1):
        prop_label = int(feedback.ground_truth_label)
    elif feedback.action == "reject":
        prop_label = 1
    elif feedback.action == "approve":
        prop_label = 0

    if prop_label is not None:
        propagated_case_ids = LinkAnalyzer(repo).apply_feedback_propagation(case_id, prop_label)
        orchestrator = getattr(request.app.state, "orchestrator", None)
        if orchestrator is not None and propagated_case_ids:
            shifted_records: list[dict[str, Any]] = []
            for peer_cid in propagated_case_ids[:25]:
                if peer_cid == case_id:
                    continue
                before_peer = repo.get_case(peer_cid)
                if before_peer is None:
                    continue
                before_p = before_peer.decision.p_fraud
                before_act = before_peer.decision.action.value
                after_peer = orchestrator.rescore_case(peer_cid, persist=True)
                if after_peer is None:
                    continue
                after_p = after_peer.decision.p_fraud
                delta = round(after_p - before_p, 4)
                if abs(delta) >= 0.01:
                    shifted_records.append(
                        {
                            "case_id": peer_cid,
                            "source_case_id": case_id,
                            "cluster_id": after_peer.cluster_id,
                            "before_p_fraud": before_p,
                            "after_p_fraud": after_p,
                            "delta": delta,
                            "before_action": before_act,
                            "after_action": after_peer.decision.action.value,
                            "propagated_neighbor_risk": round(
                                float(repo.get_case_propagated_risk(peer_cid) or 0.0), 4
                            ),
                            "reason": (
                                f"Analyst feedback ({feedback.action}, label={prop_label}) on {case_id} "
                                "propagated across linked cluster"
                            ),
                        }
                    )

            if shifted_records:
                shifted_records.sort(key=lambda x: float(x["delta"]), reverse=(prop_label == 1))
                best_shift = shifted_records[0]
                repo.append_audit_log(
                    event_type="feedback_propagation",
                    actor_id=feedback.analyst_id,
                    actor_role="kyc_analyst",
                    entity_type="case",
                    entity_id=best_shift["case_id"],
                    summary=(
                        f"Neighbor risk propagation from {case_id} shifted {best_shift['case_id']} "
                        f"p_fraud {best_shift['before_p_fraud']:.3f} -> {best_shift['after_p_fraud']:.3f} "
                        f"({best_shift['delta']:+.3f})."
                    ),
                    details={
                        "source_case_id": case_id,
                        "propagated_label": prop_label,
                        "shifted_cases": shifted_records[:10],
                        "example_shifted_case": best_shift,
                    },
                )

    final_case = repo.get_case(case_id) or updated
    return CaseActionResponse(
        case=mask_case_payload(final_case, reveal_pii=False),
        message=msg,
        requires_checker=requires_checker,
        propagated_case_ids=propagated_case_ids,
    )


@router.post("/{case_id}/checker", response_model=CaseActionResponse)
def maker_checker_action(
    case_id: str,
    checker_req: MakerCheckerRequest,
    request: Request,
    x_user_role: Optional[str] = Header(default=None, alias="X-User-Role"),
) -> CaseActionResponse:
    """Second-approver confirmation or return for maker-checker controlled rejections."""
    if x_user_role is not None and x_user_role.strip().lower() == "applicant":
        raise HTTPException(
            status_code=400,
            detail="Maker-checker violation: applicant role cannot perform checker actions.",
        )
    if checker_req.role != "checker":
        raise HTTPException(
            status_code=400,
            detail="Maker-checker violation: role must be 'checker'.",
        )

    actor_id = checker_req.actor_id.strip()
    if not actor_id:
        raise HTTPException(
            status_code=400,
            detail="Maker-checker violation: actor_id must not be blank.",
        )

    repo = request.app.state.repo
    case_obj = repo.get_case(case_id)
    if case_obj is None:
        raise HTTPException(status_code=404, detail=f"Case '{case_id}' not found.")

    if case_obj.status != CaseStatus.PENDING_CHECKER:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Maker-checker violation: case '{case_id}' is in status "
                f"'{case_obj.status.value}', expected 'pending_checker'."
            ),
        )

    maker_by = (case_obj.maker_by or "").strip()
    if maker_by and actor_id == maker_by:
        raise HTTPException(
            status_code=400,
            detail="Maker-checker violation: checker actor_id must differ from maker_by.",
        )

    if checker_req.decision == "confirm":
        new_status = CaseStatus.REJECTED
        msg = f"Rejection confirmed by checker {actor_id}."
    elif checker_req.decision == "return":
        new_status = CaseStatus.OPEN
        msg = f"Case returned to queue by checker {actor_id}."
    else:
        new_status = CaseStatus.APPROVED
        msg = f"Maker rejection overturned (approved) by checker {actor_id}."

    updated = case_obj.model_copy(
        update={
            "status": new_status,
            "checker_action": checker_req.decision,
            "checker_by": actor_id,
        }
    )
    repo.save_case(updated)
    repo.append_audit_log(
        event_type="maker_checker_decision",
        actor_id=actor_id,
        actor_role="compliance_auditor" if checker_req.role == "checker" else "kyc_analyst",
        entity_type="case",
        entity_id=case_id,
        summary=msg,
        details={**checker_req.model_dump(), "actor_id": actor_id},
    )

    return CaseActionResponse(
        case=mask_case_payload(updated, reveal_pii=False),
        message=msg,
        requires_checker=False,
        propagated_case_ids=[],
    )
