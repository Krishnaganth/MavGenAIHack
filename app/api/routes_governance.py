"""Business KPIs, Model Card, Audit Log, Fairness/Drift, Webhooks & Retention routes."""

from __future__ import annotations

import json
import os
import threading
import uuid
from datetime import datetime
from typing import Any, Optional

import httpx
from fastapi import APIRouter, HTTPException, Query, Request, status
from pydantic import BaseModel, ConfigDict, Field

from app.api.pii import mask_log_payload, redact_pii_text
from app.contracts.schemas import (
    AuditLogEntry,
    BusinessAssumptions,
    BusinessMetrics,
    DriftAlert,
    FairnessDriftResponse,
    ModelCard,
    RetentionConfig,
    SegmentFairnessMetric,
    WebhookConfig,
    utc_now,
)
from app.learning.retrainer import ensure_champion_registered

router = APIRouter(tags=["governance"])


class WebhookCreatePayload(BaseModel):
    """Accepts either a full WebhookConfig or a minimal creation payload."""

    model_config = ConfigDict(extra="ignore")

    webhook_id: Optional[str] = None
    url: str = Field(..., min_length=1)
    events: list[str] = Field(default_factory=lambda: ["reject", "high_risk", "ring_detected"])
    enabled: bool = True
    secret: Optional[str] = None
    secret_masked: Optional[str] = None
    created_at: Optional[datetime] = None


def dispatch_webhooks(
    repo: Any,
    event_type: str,
    payload: dict[str, Any],
) -> int:
    """Non-blocking, PII-safe webhook trigger for high-risk / reject / ring events."""
    webhooks = repo.list_webhooks()
    matched = [
        wh for wh in webhooks
        if wh.enabled and (not wh.events or event_type in wh.events)
    ]
    if not matched:
        return 0

    safe_payload = mask_log_payload(payload)
    live_delivery = os.environ.get("SENTINEL_ENABLE_LIVE_WEBHOOKS", "").strip() == "1"

    for wh in matched:
        repo.append_audit_log(
            event_type="webhook_dispatched",
            actor_id="webhook_dispatcher",
            actor_role="system",
            entity_type="webhook",
            entity_id=wh.webhook_id,
            summary=f"Dispatched '{event_type}' webhook notification to {wh.url}.",
            details={
                "webhook_id": wh.webhook_id,
                "event": event_type,
                "url": wh.url,
                "live_delivery": live_delivery,
                "payload": safe_payload,
            },
        )
        if live_delivery and wh.url.startswith(("http://", "https://")):
            def _post(target_url: str, body: dict[str, Any]) -> None:
                try:
                    with httpx.Client(timeout=0.5) as client:
                        client.post(target_url, json=body)
                except Exception:  # noqa: BLE001
                    pass

            threading.Thread(
                target=_post,
                args=(wh.url, {"event": event_type, "data": safe_payload}),
                daemon=True,
            ).start()

    return len(matched)


def _compute_business_metrics(
    repo: Any,
    fusion_model: Any,
    assumptions: BusinessAssumptions,
) -> BusinessMetrics:
    champ_rec = ensure_champion_registered(repo, fusion_model)
    champ_snap = champ_rec["metrics"]

    with repo.db.connection() as conn:
        case_rows = conn.execute(
            "SELECT action, p_fraud, ground_truth_label, decision_json, is_seeded FROM cases"
        ).fetchall()

    total_cases = len(case_rows)
    if total_cases > 0:
        manual_cnt = sum(
            1 for r in case_rows if r["action"] in ("human_review", "live_agent_call")
        )
        sentinel_manual_rate = manual_cnt / total_cases
        gt_frauds = [
            r for r in case_rows if r["ground_truth_label"] == 1
        ]
        fraud_rate = (len(gt_frauds) / total_cases) if gt_frauds else 0.08
    else:
        sentinel_manual_rate = 0.08
        fraud_rate = 0.08

    fraud_rate = min(0.50, max(0.01, float(fraud_rate)))

    live_lats: list[float] = []
    all_lats: list[float] = []
    for r in case_rows:
        try:
            dec = json.loads(r["decision_json"])
            lat = float(dec.get("latency_ms", 0.0))
            if lat > 0:
                all_lats.append(lat)
                if not r["is_seeded"]:
                    live_lats.append(lat)
        except Exception:  # noqa: BLE001
            continue
    chosen_lats = live_lats if live_lats else all_lats
    sentinel_avg_sec = (
        round((sum(chosen_lats) / len(chosen_lats)) / 1000.0, 3)
        if chosen_lats
        else 0.15
    )

    sentinel_catch_rate = float(champ_snap.recall)
    sentinel_frr = float(champ_snap.false_reject_rate)

    n = float(assumptions.monthly_applications)
    fraud_volume = n * fraud_rate
    genuine_volume = n * (1.0 - fraud_rate)

    base_fraud_loss = fraud_volume * (1.0 - assumptions.baseline_fraud_catch_rate) * assumptions.avg_fraud_loss_inr
    base_review_cost = n * assumptions.baseline_manual_review_rate * assumptions.manual_review_cost_inr
    base_fr_cost = genuine_volume * assumptions.baseline_false_reject_rate * assumptions.false_reject_lost_ltv_inr
    base_total_cost = base_fraud_loss + base_review_cost + base_fr_cost

    sent_fraud_loss = fraud_volume * (1.0 - sentinel_catch_rate) * assumptions.avg_fraud_loss_inr
    sent_review_cost = n * sentinel_manual_rate * assumptions.manual_review_cost_inr
    sent_fr_cost = genuine_volume * sentinel_frr * assumptions.false_reject_lost_ltv_inr
    sent_total_cost = sent_fraud_loss + sent_review_cost + sent_fr_cost

    baseline_dict = {
        "fraud_catch_rate": round(assumptions.baseline_fraud_catch_rate, 4),
        "false_reject_rate": round(assumptions.baseline_false_reject_rate, 4),
        "manual_review_rate": round(assumptions.baseline_manual_review_rate, 4),
        "avg_decision_sec": round(assumptions.baseline_avg_decision_sec, 3),
        "monthly_fraud_loss_inr": round(base_fraud_loss, 2),
        "monthly_review_cost_inr": round(base_review_cost, 2),
        "monthly_false_reject_cost_inr": round(base_fr_cost, 2),
        "total_monthly_cost_inr": round(base_total_cost, 2),
    }
    sentinel_dict = {
        "fraud_catch_rate": round(sentinel_catch_rate, 4),
        "false_reject_rate": round(sentinel_frr, 4),
        "manual_review_rate": round(sentinel_manual_rate, 4),
        "avg_decision_sec": round(sentinel_avg_sec, 3),
        "monthly_fraud_loss_inr": round(sent_fraud_loss, 2),
        "monthly_review_cost_inr": round(sent_review_cost, 2),
        "monthly_false_reject_cost_inr": round(sent_fr_cost, 2),
        "total_monthly_cost_inr": round(sent_total_cost, 2),
    }
    delta_dict = {
        "monthly_net_savings_inr": round(base_total_cost - sent_total_cost, 2),
        "fraud_catch_rate_gain": round(sentinel_catch_rate - assumptions.baseline_fraud_catch_rate, 4),
        "false_reject_rate_reduction": round(assumptions.baseline_false_reject_rate - sentinel_frr, 4),
        "manual_review_rate_reduction": round(assumptions.baseline_manual_review_rate - sentinel_manual_rate, 4),
        "decision_speedup_x": round(
            assumptions.baseline_avg_decision_sec / max(0.01, sentinel_avg_sec), 2
        ),
    }

    return BusinessMetrics(
        assumptions=assumptions,
        baseline=baseline_dict,
        sentinel_system=sentinel_dict,
        delta=delta_dict,
    )


@router.get("/api/business/metrics", response_model=BusinessMetrics)
def get_business_metrics(request: Request) -> BusinessMetrics:
    """Return baseline vs SentinelKYC KPIs using current editable BusinessAssumptions."""
    repo = request.app.state.repo
    assumptions = repo.get_business_assumptions()
    return _compute_business_metrics(repo, request.app.state.fusion_model, assumptions)


@router.put("/api/business/assumptions", response_model=BusinessMetrics)
def update_business_assumptions(
    assumptions: BusinessAssumptions,
    request: Request,
) -> BusinessMetrics:
    """Persist updated illustrative business assumptions and recompute BusinessMetrics."""
    repo = request.app.state.repo
    saved = repo.save_business_assumptions(assumptions)
    repo.append_audit_log(
        event_type="business_assumptions_updated",
        actor_id="fraud_risk_manager",
        actor_role="fraud_risk_manager",
        entity_type="business_assumptions",
        entity_id="default",
        summary="Updated illustrative business ROI assumptions.",
        details=saved.model_dump(mode="json"),
    )
    return _compute_business_metrics(repo, request.app.state.fusion_model, saved)


@router.get("/api/governance/model-card", response_model=ModelCard)
def get_model_card(request: Request) -> ModelCard:
    """Return structured ModelCard for active champion fusion model and detector pipeline."""
    repo = request.app.state.repo
    registry = request.app.state.registry
    fusion_model = request.app.state.fusion_model

    champ_rec = ensure_champion_registered(repo, fusion_model, registry=registry)
    eval_snap = champ_rec["metrics"]
    det_mode = registry.overall_mode()

    return ModelCard(
        model_name="SentinelKYC Multimodal Fraud Fusion & Policy Engine",
        model_version=eval_snap.model_version,
        purpose=(
            "Real-time calibrated fraud probability and uncertainty scoring for BFSI digital "
            "onboarding across savings_account, loan, and wallet products."
        ),
        architecture=(
            "Hybrid LogisticRegression + HistGradientBoosting soft-voting ensemble calibrated with "
            "5-fold sigmoid CalibratedClassifierCV, 5-bootstrap epistemic uncertainty estimator, "
            "Bayesian log-odds graph contagion layer, and exact 2^7 Coalition Shapley attribution."
        ),
        training_data_summary=(
            "Synthetic offline pilot datasets: >=40+40 liveness sequences (genuine/deepfake/replay/"
            "low-light), >=30+30 ID documents (clean/tampered/AI-generated/mismatched), and 500 "
            "synthetic applications with 6 planted mule-ring clusters plus analyst feedback overrides."
        ),
        eval_metrics=eval_snap,
        detector_mode=det_mode,
        known_limits=[
            "Trained and evaluated exclusively on synthetic pilot data and deterministic fixtures.",
            "Falls back to heuristic_only signal scoring when local ONNX model files are absent.",
            "OCR cross-checks primarily target Indian PAN/Aadhaar Latin-script layouts.",
            "Fairness segment metrics reflect synthetic lighting/device/region distributions.",
        ],
        failure_modes=[
            "Severe motion blur or extreme low-light captures increase re-capture routing.",
            "Unseen adversarial deepfake generators may require live V-CIP agent escalation.",
            "Isolated fraud rings using completely unlinked devices, IPs, phones, and faces bypass graph links.",
        ],
        ethical_and_privacy_notes=[
            "PII is masked by default in API responses, UI views, PDF/JSON reports, and structured logs.",
            "Automated hard rejections require two-person maker-checker confirmation.",
            "Policy updates require separate maker proposal and checker approval.",
            "All decisions and overrides are recorded in an append-only SHA-256 hash-chained audit log.",
        ],
        regulatory_context_note=(
            "Prototype aligned with RBI Master Direction on KYC (V-CIP) human-oversight and auditability "
            "principles and India DPDP Act data-minimization safeguards. Not production-certified."
        ),
        updated_at=utc_now(),
    )


@router.get("/api/governance/audit-log", response_model=list[AuditLogEntry])
def get_audit_log(
    request: Request,
    limit: int = Query(default=100, ge=1, le=1000),
    entity_id: Optional[str] = Query(default=None),
) -> list[AuditLogEntry]:
    """Return PII-redacted immutable audit log entries."""
    repo = request.app.state.repo
    entries = repo.list_audit_logs(limit=limit, entity_id=entity_id)
    redacted: list[AuditLogEntry] = []
    for entry in entries:
        redacted.append(
            entry.model_copy(
                update={
                    "summary": redact_pii_text(entry.summary),
                    "details": mask_log_payload(entry.details or {}),
                }
            )
        )
    return redacted


@router.get("/api/governance/fairness-drift", response_model=FairnessDriftResponse)
def get_fairness_drift(request: Request) -> FairnessDriftResponse:
    """Compute segment fairness rates (lighting, device_class, region) and drift alerts."""
    repo = request.app.state.repo
    with repo.db.connection() as conn:
        rows = conn.execute(
            """
            SELECT c.case_id, c.p_fraud, c.action, c.ground_truth_label, c.is_seeded, c.created_at,
                   a.lighting_segment, a.device_class, a.region
            FROM cases c
            LEFT JOIN applications a ON c.case_id = a.case_id
            ORDER BY c.created_at DESC
            """
        ).fetchall()

    records = [dict(r) for r in rows]
    axes: list[tuple[str, str]] = [
        ("lighting", "lighting_segment"),
        ("device_class", "device_class"),
        ("region", "region"),
    ]

    segments: list[SegmentFairnessMetric] = []
    alerts: list[DriftAlert] = []

    for axis_name, col_name in axes:
        buckets: dict[str, list[dict[str, Any]]] = {}
        for rec in records:
            val = str(rec.get(col_name) or "unknown").strip() or "unknown"
            buckets.setdefault(val, []).append(rec)

        axis_frrs: dict[str, float] = {}
        axis_metrics: list[SegmentFairnessMetric] = []
        for seg_val in sorted(buckets.keys()):
            items = buckets[seg_val]
            cnt = len(items)
            approvals = sum(1 for it in items if it["action"] == "approve")
            genuine_items = [
                it for it in items
                if it["ground_truth_label"] == 0
                or (it["ground_truth_label"] is None and float(it["p_fraud"]) < 0.50)
            ]
            # Friction / false-reject on genuine applicants (re-capture, review, or reject)
            false_rejs = sum(1 for it in genuine_items if it["action"] != "approve")
            frr = round(false_rejs / max(1, len(genuine_items)), 4)
            app_rate = round(approvals / max(1, cnt), 4)
            avg_pf = round(sum(float(it["p_fraud"]) for it in items) / max(1, cnt), 4)
            axis_frrs[seg_val] = frr
            axis_metrics.append(
                SegmentFairnessMetric(
                    segment_axis=axis_name,  # type: ignore[arg-type]
                    segment_value=seg_val,
                    sample_count=cnt,
                    false_reject_rate=frr,
                    approval_rate=app_rate,
                    avg_p_fraud=avg_pf,
                    alert=False,
                )
            )

        if len(axis_frrs) >= 2:
            max_seg = max(axis_frrs, key=lambda k: axis_frrs[k])
            min_seg = min(axis_frrs, key=lambda k: axis_frrs[k])
            gap = round(axis_frrs[max_seg] - axis_frrs[min_seg], 4)
            if gap >= 0.05:
                for idx, m in enumerate(axis_metrics):
                    if m.segment_value == max_seg:
                        axis_metrics[idx] = m.model_copy(update={"alert": True})
                alerts.append(
                    DriftAlert(
                        alert_id=f"alert_fair_{axis_name}",
                        alert_type="fairness_gap",
                        severity="warning" if gap < 0.15 else "critical",
                        message=(
                            f"False-reject / friction disparity on '{axis_name}': "
                            f"{max_seg} ({axis_frrs[max_seg]:.1%}) vs {min_seg} ({axis_frrs[min_seg]:.1%})."
                        ),
                        metric_value=gap,
                        threshold=0.05,
                    )
                )

        segments.extend(axis_metrics)

    seeded = [r for r in records if r["is_seeded"] == 1]
    live = [r for r in records if r["is_seeded"] == 0]
    baseline_pool = seeded if seeded else records
    recent_pool = live if len(live) >= 3 else records[:50]

    baseline_mean = (
        round(sum(float(r["p_fraud"]) for r in baseline_pool) / len(baseline_pool), 4)
        if baseline_pool
        else 0.0
    )
    current_mean = (
        round(sum(float(r["p_fraud"]) for r in recent_pool) / len(recent_pool), 4)
        if recent_pool
        else 0.0
    )
    recent_fraud_cnt = sum(
        1
        for r in recent_pool
        if float(r["p_fraud"]) >= 0.50
        or r["action"] in ("reject", "human_review")
        or r["ground_truth_label"] == 1
    )
    recent_fraud_rate = (
        round(recent_fraud_cnt / len(recent_pool), 4)
        if recent_pool
        else 0.0
    )

    score_drift = round(abs(current_mean - baseline_mean), 4)
    if score_drift >= 0.08:
        alerts.append(
            DriftAlert(
                alert_id="alert_score_drift",
                alert_type="score_drift",
                severity="critical" if score_drift >= 0.15 else "warning",
                message=(
                    f"Mean p_fraud shifted from baseline {baseline_mean:.3f} to "
                    f"recent {current_mean:.3f} (delta={current_mean - baseline_mean:+.3f})."
                ),
                metric_value=score_drift,
                threshold=0.08,
            )
        )

    if recent_fraud_rate >= 0.25:
        alerts.append(
            DriftAlert(
                alert_id="alert_fraud_spike",
                alert_type="fraud_spike",
                severity="critical" if recent_fraud_rate >= 0.40 else "warning",
                message=(
                    f"Recent high-risk / fraud rate reached {recent_fraud_rate:.1%} "
                    f"across {len(recent_pool)} recent sessions."
                ),
                metric_value=recent_fraud_rate,
                threshold=0.25,
            )
        )

    return FairnessDriftResponse(
        segments=segments,
        alerts=alerts,
        current_mean_p_fraud=current_mean,
        baseline_mean_p_fraud=baseline_mean,
        recent_fraud_rate=recent_fraud_rate,
        checked_at=utc_now(),
    )


@router.get("/api/webhooks", response_model=list[WebhookConfig])
def list_webhooks(request: Request) -> list[WebhookConfig]:
    """List configured outbound webhook integrations."""
    return request.app.state.repo.list_webhooks()


@router.post("/api/webhooks", response_model=WebhookConfig, status_code=status.HTTP_201_CREATED)
def create_webhook(payload: WebhookCreatePayload, request: Request) -> WebhookConfig:
    """Register a new outbound webhook integration (secret masked before storage)."""
    repo = request.app.state.repo
    wh_id = (payload.webhook_id or "").strip() or f"wh_{uuid.uuid4().hex[:10]}"

    secret_masked = payload.secret_masked
    if not secret_masked and payload.secret:
        s = payload.secret.strip()
        secret_masked = ("****" + s[-4:]) if len(s) > 4 else "****"

    wh = WebhookConfig(
        webhook_id=wh_id,
        url=payload.url.strip(),
        events=list(payload.events or ["reject", "high_risk", "ring_detected"]),
        enabled=bool(payload.enabled),
        secret_masked=secret_masked,
        created_at=payload.created_at or utc_now(),
    )
    saved = repo.save_webhook(wh)
    repo.append_audit_log(
        event_type="webhook_created",
        actor_id="fraud_risk_manager",
        actor_role="fraud_risk_manager",
        entity_type="webhook",
        entity_id=saved.webhook_id,
        summary=f"Registered webhook {saved.webhook_id} for events {saved.events}.",
        details={"webhook_id": saved.webhook_id, "url": saved.url, "events": saved.events},
    )
    return saved


@router.delete("/api/webhooks/{webhook_id}")
def delete_webhook(webhook_id: str, request: Request) -> dict[str, Any]:
    """Delete an outbound webhook integration."""
    repo = request.app.state.repo
    deleted = repo.delete_webhook(webhook_id)
    if not deleted:
        raise HTTPException(status_code=404, detail=f"Webhook '{webhook_id}' not found.")
    repo.append_audit_log(
        event_type="webhook_deleted",
        actor_id="fraud_risk_manager",
        actor_role="fraud_risk_manager",
        entity_type="webhook",
        entity_id=webhook_id,
        summary=f"Deleted webhook {webhook_id}.",
        details={"webhook_id": webhook_id},
    )
    return {"deleted": True, "webhook_id": webhook_id}


@router.get("/api/governance/retention", response_model=RetentionConfig)
def get_retention(request: Request) -> RetentionConfig:
    """Return current PII & audit log retention configuration."""
    return request.app.state.repo.get_retention_config()


@router.put("/api/governance/retention", response_model=RetentionConfig)
def update_retention(cfg: RetentionConfig, request: Request) -> RetentionConfig:
    """Update PII & audit log retention configuration and record audit entry."""
    repo = request.app.state.repo
    saved = repo.save_retention_config(cfg)
    repo.append_audit_log(
        event_type="retention_config_updated",
        actor_id=saved.updated_by,
        actor_role="compliance_auditor",
        entity_type="retention_config",
        entity_id="default",
        summary=(
            f"Updated retention policy: raw_pii={saved.raw_pii_retention_days}d, "
            f"audit_log={saved.audit_log_retention_days}d, mask_ui={saved.mask_pii_in_ui}."
        ),
        details=saved.model_dump(mode="json"),
    )
    return saved
