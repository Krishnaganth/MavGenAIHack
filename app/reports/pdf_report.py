"""Compliance-grade ReportLab PDF audit report generator for SentinelKYC."""

from __future__ import annotations

from io import BytesIO
from typing import Any, Optional
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from app.api.pii import redact_pii_text
from app.contracts.schemas import Case, DetectorMode, Report


def _safe_str(val: Any, default: str = "N/A") -> str:
    if val is None or val == "":
        return default
    return redact_pii_text(str(val))


def _p(text: Any, style: ParagraphStyle, default: str = "N/A") -> Paragraph:
    return Paragraph(escape(_safe_str(text, default=default)), style)


def _styled_table(
    data: list[list[Any]],
    col_widths: list[float],
    *,
    header_bg: colors.Color = colors.HexColor("#0F172A"),
    stripe_bg: colors.Color = colors.HexColor("#F8FAFC"),
) -> Table:
    tbl = Table(data, colWidths=col_widths, repeatRows=1)
    style_cmds: list[tuple[Any, ...]] = [
        ("BACKGROUND", (0, 0), (-1, 0), header_bg),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 8),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    for row_idx in range(1, len(data)):
        if row_idx % 2 == 0:
            style_cmds.append(("BACKGROUND", (0, row_idx), (-1, row_idx), stripe_bg))
    tbl.setStyle(TableStyle(style_cmds))
    return tbl


def generate_audit_pdf(
    report: Report,
    *,
    case_obj: Optional[Case] = None,
) -> bytes:
    """Render a multi-section compliance-grade PDF audit report with masked PII."""
    buf = BytesIO()
    doc = SimpleDocTemplate(
        buf,
        pagesize=A4,
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=14 * mm,
        bottomMargin=14 * mm,
        title=f"SentinelKYC Audit Report - {report.case_id}",
        author="SentinelKYC Audit Engine",
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "SentinelTitle",
        parent=styles["Heading1"],
        fontSize=15,
        leading=18,
        textColor=colors.HexColor("#0F172A"),
        spaceAfter=4,
    )
    section_style = ParagraphStyle(
        "SentinelSection",
        parent=styles["Heading2"],
        fontSize=10.5,
        leading=13,
        textColor=colors.HexColor("#1E293B"),
        spaceBefore=8,
        spaceAfter=4,
    )
    body_style = ParagraphStyle(
        "SentinelBody",
        parent=styles["Normal"],
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor("#1E293B"),
    )
    cell_style = ParagraphStyle(
        "SentinelCell",
        parent=styles["Normal"],
        fontSize=7.8,
        leading=10,
        textColor=colors.HexColor("#0F172A"),
    )
    cell_bold = ParagraphStyle(
        "SentinelCellBold",
        parent=cell_style,
        fontName="Helvetica-Bold",
    )
    banner_style = ParagraphStyle(
        "SentinelBanner",
        parent=styles["Normal"],
        fontSize=8,
        leading=10.5,
        textColor=colors.HexColor("#7C2D12"),
        fontName="Helvetica-Bold",
    )

    page_w = A4[0] - 28 * mm
    elements: list[Any] = []

    # 1. Synthetic Pilot Prototype Disclaimer Banner
    disclaimer_text = (
        f"SYNTHETIC PILOT PROTOTYPE — {report.synthetic_disclaimer} "
        "All applicant PII is masked by default."
    )
    banner_tbl = Table([[_p(disclaimer_text, banner_style)]], colWidths=[page_w])
    banner_tbl.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#FFF7ED")),
                ("BOX", (0, 0), (-1, -1), 0.8, colors.HexColor("#EA580C")),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    elements.append(banner_tbl)
    elements.append(Spacer(1, 6))

    elements.append(_p(f"SentinelKYC Compliance Audit Report: {report.case_id}", title_style))
    if report.detector_mode == DetectorMode.HEURISTIC_ONLY:
        elements.append(
            _p(
                "Detector Mode Notice: Running in Heuristic Mode (local ONNX artifacts unavailable or fallback active).",
                banner_style,
            )
        )
    elements.append(Spacer(1, 4))

    # 2. Case & Audit Metadata
    dec = report.decision
    product_val = case_obj.product_type.value if case_obj else report.feature_vector.product_type.value
    status_val = case_obj.status.value if case_obj else "N/A"
    priority_val = case_obj.priority.value if case_obj else "N/A"
    created_val = case_obj.created_at.isoformat() if case_obj else "N/A"

    elements.append(_p("1. Case & Model Metadata", section_style))
    meta_rows = [
        [_p("Field", cell_bold), _p("Value", cell_bold), _p("Field", cell_bold), _p("Value", cell_bold)],
        [_p("Case ID", cell_bold), _p(report.case_id, cell_style), _p("Session ID", cell_bold), _p(report.session_id, cell_style)],
        [_p("Report ID", cell_bold), _p(report.report_id, cell_style), _p("Product Type", cell_bold), _p(product_val, cell_style)],
        [_p("Case Status", cell_bold), _p(status_val, cell_style), _p("Priority", cell_bold), _p(priority_val, cell_style)],
        [_p("Created At (UTC)", cell_bold), _p(created_val, cell_style), _p("Generated At (UTC)", cell_bold), _p(report.generated_at.isoformat(), cell_style)],
        [_p("Model Version", cell_bold), _p(report.model_version, cell_style), _p("Policy Version", cell_bold), _p(report.policy_version, cell_style)],
        [_p("Detector Mode", cell_bold), _p(report.detector_mode.value, cell_style), _p("Decision Latency", cell_bold), _p(f"{dec.latency_ms:.2f} ms", cell_style)],
    ]
    elements.append(
        _styled_table(
            meta_rows,
            [page_w * 0.18, page_w * 0.32, page_w * 0.18, page_w * 0.32],
        )
    )

    # 3. Masked Applicant PII Summary
    elements.append(_p("2. Masked Applicant PII Summary", section_style))
    masked_app = (
        (case_obj.applicant_masked if case_obj else None)
        or report.masked_inputs.get("applicant_masked")
        or {}
    )
    if masked_app:
        pii_rows = [[_p("Attribute", cell_bold), _p("Masked Value", cell_bold)]]
        for k, v in masked_app.items():
            pii_rows.append([_p(k, cell_bold), _p(v, cell_style)])
    else:
        pii_rows = [
            [_p("Attribute", cell_bold), _p("Masked Value", cell_bold)],
            [_p("applicant_masked", cell_bold), _p("No masked applicant metadata recorded.", cell_style)],
        ]
    elements.append(_styled_table(pii_rows, [page_w * 0.30, page_w * 0.70]))

    # 4. Risk Decision Box
    elements.append(_p("3. Risk Decision & Policy Routing", section_style))
    guardrails_str = ", ".join(dec.guardrail_triggered) if dec.guardrail_triggered else "None"
    shadow_str = dec.shadow_would_have_done.value if dec.shadow_would_have_done else "Disabled"
    dec_rows = [
        [_p("Metric / Field", cell_bold), _p("Value", cell_bold), _p("Metric / Field", cell_bold), _p("Value", cell_bold)],
        [_p("p_fraud", cell_bold), _p(f"{dec.p_fraud:.4f}", cell_style), _p("Uncertainty", cell_bold), _p(f"{dec.uncertainty:.4f}", cell_style)],
        [_p("Calibrated Score", cell_bold), _p(f"{dec.calibrated_score:.4f}", cell_style), _p("Selected Action", cell_bold), _p(dec.action.value.upper(), cell_bold)],
        [_p("Guardrails Triggered", cell_bold), _p(guardrails_str, cell_style), _p("Shadow Mode Would-Do", cell_bold), _p(shadow_str, cell_style)],
        [_p("Next Best Step", cell_bold), _p(dec.next_best_step, cell_style), _p("Decision ID", cell_bold), _p(dec.decision_id, cell_style)],
    ]
    elements.append(
        _styled_table(
            dec_rows,
            [page_w * 0.20, page_w * 0.30, page_w * 0.20, page_w * 0.30],
            header_bg=colors.HexColor("#1E3A8A"),
        )
    )
    elements.append(Spacer(1, 4))
    elements.append(_p(f"Decision Rationale: {_safe_str(dec.rationale)}", body_style))
    if dec.llm_narrative:
        elements.append(Spacer(1, 2))
        elements.append(_p(f"Optional Narrative: {_safe_str(dec.llm_narrative)}", body_style))

    # 5. Exact Coalition Shapley Attributions
    elements.append(_p("4. Exact Coalition Shapley Attributions", section_style))
    shap_rows = [
        [
            _p("Signal Group", cell_bold),
            _p("Representative Feature", cell_bold),
            _p("Shapley", cell_bold),
            _p("Direction", cell_bold),
            _p("Explanation", cell_bold),
        ]
    ]
    if dec.attributions:
        sorted_atts = sorted(dec.attributions, key=lambda a: abs(a.shapley_value), reverse=True)
        for att in sorted_atts:
            shap_rows.append(
                [
                    _p(att.signal_group, cell_style),
                    _p(att.feature_name, cell_style),
                    _p(f"{att.shapley_value:+.4f}", cell_style),
                    _p(att.direction.value, cell_style),
                    _p(att.explanation, cell_style),
                ]
            )
    else:
        shap_rows.append(
            [
                _p("N/A", cell_style),
                _p("N/A", cell_style),
                _p("0.0000", cell_style),
                _p("neutral", cell_style),
                _p("No per-signal Shapley attributions persisted for this seeded record.", cell_style),
            ]
        )
    elements.append(
        _styled_table(
            shap_rows,
            [page_w * 0.16, page_w * 0.17, page_w * 0.10, page_w * 0.15, page_w * 0.42],
        )
    )

    # 6. Detector Signals, Discrepancies & Graph Linkage
    elements.append(_p("5. Detector Signal Breakdown & Network Linkage", section_style))
    sig_rows = [
        [
            _p("Detector", cell_bold),
            _p("Category", cell_bold),
            _p("Score", cell_bold),
            _p("Conf.", cell_bold),
            _p("Mode", cell_bold),
            _p("Key Findings", cell_bold),
        ]
    ]
    if report.signal_results:
        for sig in report.signal_results:
            reasons_txt = "; ".join(sig.reasons[:3]) if sig.reasons else "Nominal"
            sig_rows.append(
                [
                    _p(sig.detector_name, cell_style),
                    _p(sig.category.value, cell_style),
                    _p(f"{sig.score:.3f}", cell_style),
                    _p(f"{sig.confidence:.2f}", cell_style),
                    _p(sig.detector_mode.value, cell_style),
                    _p(reasons_txt, cell_style),
                ]
            )
    else:
        fv = report.feature_vector
        sig_rows.append(
            [
                _p("feature_vector_summary", cell_style),
                _p("summary", cell_style),
                _p(f"{dec.p_fraud:.3f}", cell_style),
                _p("-", cell_style),
                _p(report.detector_mode.value, cell_style),
                _p(
                    f"liveness={fv.liveness_score:.2f}, deepfake={fv.deepfake_prob:.2f}, "
                    f"doc_tamper={fv.doc_tamper_score:.2f}, neighbor_risk={fv.propagated_neighbor_risk:.2f}",
                    cell_style,
                ),
            ]
        )
    elements.append(
        _styled_table(
            sig_rows,
            [page_w * 0.21, page_w * 0.13, page_w * 0.08, page_w * 0.08, page_w * 0.16, page_w * 0.34],
        )
    )
    elements.append(Spacer(1, 4))

    discrepancies = (
        (case_obj.discrepancies if case_obj else None)
        or report.masked_inputs.get("discrepancies")
        or []
    )
    linked_cases = (
        (case_obj.linked_case_ids if case_obj else None)
        or report.masked_inputs.get("linked_case_ids")
        or []
    )
    cluster_id = (
        case_obj.cluster_id if case_obj else report.masked_inputs.get("cluster_id")
    )
    elements.append(
        _p(
            f"Cross-Check Discrepancies: {'; '.join(str(d) for d in discrepancies) if discrepancies else 'None detected'}",
            body_style,
        )
    )
    linked_preview = ", ".join(str(c) for c in linked_cases[:12])
    if len(linked_cases) > 12:
        linked_preview += f" (+{len(linked_cases) - 12} more)"
    elements.append(
        _p(
            f"Graph Cluster & Linkage: cluster_id={cluster_id or 'None'} | "
            f"linked_cases ({len(linked_cases)}): {linked_preview or 'None'}",
            body_style,
        )
    )

    # 7. Analyst Escalation Summary, Maker-Checker & Audit Trail
    elements.append(_p("6. Analyst Escalation Summary, Maker-Checker & Audit Trail", section_style))
    for line in _safe_str(report.escalation_summary).splitlines():
        if line.strip():
            elements.append(_p(line.strip(), body_style))
    elements.append(Spacer(1, 4))

    if case_obj is not None:
        mc_rows = [
            [
                _p("Maker Actor", cell_bold),
                _p("Maker Action", cell_bold),
                _p("Checker Actor", cell_bold),
                _p("Checker Action", cell_bold),
                _p("Override", cell_bold),
                _p("GT Label", cell_bold),
            ],
            [
                _p(case_obj.maker_by or "Pending", cell_style),
                _p(case_obj.maker_action or "None", cell_style),
                _p(case_obj.checker_by or "Pending", cell_style),
                _p(case_obj.checker_action or "None", cell_style),
                _p("Yes" if case_obj.override_recorded else "No", cell_style),
                _p(str(case_obj.ground_truth_label) if case_obj.ground_truth_label is not None else "Unlabeled", cell_style),
            ],
        ]
        elements.append(
            _styled_table(
                mc_rows,
                [page_w * 0.18, page_w * 0.16, page_w * 0.18, page_w * 0.16, page_w * 0.14, page_w * 0.18],
            )
        )
        elements.append(Spacer(1, 5))

    audit_rows = [
        [
            _p("Timestamp (UTC)", cell_bold),
            _p("Event Type", cell_bold),
            _p("Actor", cell_bold),
            _p("Summary", cell_bold),
        ]
    ]
    for entry in (report.audit_trail or [])[:12]:
        audit_rows.append(
            [
                _p(entry.get("timestamp"), cell_style),
                _p(entry.get("event_type"), cell_style),
                _p(entry.get("actor_id"), cell_style),
                _p(entry.get("summary"), cell_style),
            ]
        )
    if len(audit_rows) == 1:
        audit_rows.append(
            [
                _p("-", cell_style),
                _p("-", cell_style),
                _p("-", cell_style),
                _p("No case-specific audit events recorded yet.", cell_style),
            ]
        )
    elements.append(
        _styled_table(
            audit_rows,
            [page_w * 0.24, page_w * 0.18, page_w * 0.16, page_w * 0.42],
        )
    )

    doc.build(elements)
    return buf.getvalue()
