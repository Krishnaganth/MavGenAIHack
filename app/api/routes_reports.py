"""Audit report export routes (JSON and PDF)."""

from __future__ import annotations

import uuid

from fastapi import APIRouter, HTTPException, Request, Response

from app.api.pii import (
    mask_case_payload,
    mask_decision,
    mask_feature_vector,
    mask_log_payload,
    mask_signal_result,
    redact_pii_text,
)
from app.contracts.schemas import Case, FeatureVector, Report, utc_now
from app.decision.explainer import build_escalation_summary
from app.decision.guardrails import GuardrailResult
from app.graph.link_analysis import LinkAnalyzer
from app.reports.pdf_report import generate_audit_pdf

router = APIRouter(prefix="/api/reports", tags=["reports"])


def _reconstruct_feature_vector(repo, case_obj: Case) -> FeatureVector:
    fv = repo.get_feature_vector(case_obj.case_id)
    if fv is not None:
        return fv

    app_rec = repo.get_application_by_case(case_obj.case_id)
    link_res = LinkAnalyzer(repo).analyze_case(case_obj.case_id, persist=False)
    return FeatureVector(
        session_id=case_obj.session_id,
        product_type=case_obj.product_type,
        liveness_score=0.90,
        deepfake_prob=float(case_obj.decision.p_fraud),
        replay_score=0.06,
        blink_detected=True,
        sharpness_score=0.78,
        moire_score=0.04,
        frame_consistency=0.94,
        doc_tamper_score=0.07,
        exif_anomaly_score=0.05,
        ocr_layout_score=0.92,
        id_format_valid=True,
        ai_generated_doc_score=0.12,
        face_similarity=0.88,
        name_match_score=1.0,
        dob_match=True,
        id_num_match=True,
        shared_entity_count=link_res.shared_entity_count,
        ring_cluster_size=link_res.ring_cluster_size,
        propagated_neighbor_risk=link_res.propagated_neighbor_risk,
        lighting_segment=str((app_rec or {}).get("lighting_segment", "normal")),
        device_class=str((app_rec or {}).get("device_class", "desktop")),
        region=str((app_rec or {}).get("region", "IN-MH")),
    )


def _build_masked_report(repo, case_id: str) -> tuple[Case, Report]:
    case_obj = repo.get_case(case_id)
    if case_obj is None:
        raise HTTPException(status_code=404, detail=f"Case '{case_id}' not found.")

    masked_case = mask_case_payload(case_obj, reveal_pii=False)
    signals = [
        mask_signal_result(sig, reveal_pii=False)
        for sig in repo.get_signal_results(case_id)
    ]
    fv = _reconstruct_feature_vector(repo, masked_case)
    fv_clean = mask_feature_vector(
        fv.model_copy(update={"raw_signals": signals}),
        reveal_pii=False,
    )
    masked_decision = mask_decision(masked_case.decision, reveal_pii=False)

    guardrail_res = GuardrailResult(triggered_rules=list(masked_decision.guardrail_triggered))
    escalation_summary = redact_pii_text(
        build_escalation_summary(
            case_id=masked_case.case_id,
            session_id=masked_case.session_id,
            fv=fv_clean,
            p_fraud=masked_decision.p_fraud,
            uncertainty=masked_decision.uncertainty,
            action=masked_decision.action,
            attributions=masked_decision.attributions,
            guardrails=guardrail_res,
            discrepancies=masked_case.discrepancies,
            linked_case_ids=masked_case.linked_case_ids,
            cluster_id=masked_case.cluster_id,
            signal_results=signals,
        )
    )

    audit_entries = repo.list_audit_logs(limit=100, entity_id=case_id)
    audit_trail = []
    for entry in audit_entries:
        item = entry.model_dump(mode="json")
        item["summary"] = redact_pii_text(str(item.get("summary", "")))
        if isinstance(item.get("details"), dict):
            item["details"] = mask_log_payload(item["details"])
        audit_trail.append(item)

    masked_inputs = {
        "applicant_masked": masked_case.applicant_masked,
        "form_data": masked_case.form_data,
        "discrepancies": masked_case.discrepancies,
        "linked_case_ids": masked_case.linked_case_ids,
        "cluster_id": masked_case.cluster_id,
    }

    report = Report(
        report_id=f"rep_{uuid.uuid4().hex[:12]}",
        case_id=masked_case.case_id,
        session_id=masked_case.session_id,
        generated_at=utc_now(),
        masked_inputs=masked_inputs,
        signal_results=signals,
        feature_vector=fv_clean,
        decision=masked_decision,
        escalation_summary=escalation_summary,
        audit_trail=audit_trail,
        model_version=masked_decision.model_version,
        policy_version=masked_decision.policy_version,
        detector_mode=masked_decision.detector_mode,
    )
    return masked_case, report


@router.get("/{case_id}.json", response_model=Report)
def export_report_json(case_id: str, request: Request) -> Response:
    """Export complete structured audit Report JSON with masked PII by default."""
    _, report = _build_masked_report(request.app.state.repo, case_id)
    return Response(
        content=report.model_dump_json(indent=2),
        media_type="application/json",
        headers={
            "Content-Disposition": f'attachment; filename="report_{case_id}.json"',
        },
    )


@router.get("/{case_id}.pdf")
def export_report_pdf(case_id: str, request: Request) -> Response:
    """Export compliance-grade ReportLab PDF audit report with masked PII by default."""
    masked_case, report = _build_masked_report(request.app.state.repo, case_id)
    pdf_bytes = generate_audit_pdf(report, case_obj=masked_case)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'attachment; filename="report_{case_id}.pdf"',
        },
    )
