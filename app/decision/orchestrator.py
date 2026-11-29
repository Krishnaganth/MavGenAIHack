"""End-to-end R1 -> R2 -> R3 -> R4 SessionOrchestrator for SentinelKYC."""

from __future__ import annotations

import base64
import hashlib
import time
import uuid
from datetime import timedelta
from pathlib import Path
from typing import Any, Optional

from app.contracts.detector_interface import DetectorInput
from app.contracts.schemas import (
    Case,
    CasePriority,
    CaseStatus,
    Decision,
    DecisionAction,
    FeatureVector,
    SessionSubmitRequest,
    SessionSubmitResponse,
    SignalResult,
    utc_now,
)
from app.db.repository import Repository
from app.decision.attribution import compute_exact_shapley
from app.decision.explainer import build_rationale, maybe_generate_llm_narrative
from app.decision.fusion import DEFAULT_CHAMPION_PATH, FusionModel, build_feature_vector
from app.decision.guardrails import evaluate_guardrails
from app.decision.policy import select_policy_action
from app.detectors.registry import DEFAULT_MODELS_DIR, DetectorRegistry, get_default_registry
from app.graph.link_analysis import LinkAnalyzer
from app.graph.velocity import compute_velocity, ip_to_subnet24


def _decode_b64(raw: Optional[str]) -> Optional[bytes]:
    if not raw:
        return None
    s = raw.strip()
    if "," in s and s.startswith("data:"):
        _, s = s.split(",", 1)
    try:
        return base64.b64decode(s)
    except Exception:  # noqa: BLE001
        return None


def _short_hash(prefix: str, raw: str) -> str:
    if raw.startswith(f"{prefix}_"):
        return raw
    digest = hashlib.sha256(raw.encode("utf-8")).hexdigest()[:12]
    return f"{prefix}_{digest}"


def _mask_name(name: str) -> str:
    parts = (name or "").split()
    if not parts:
        return "***"
    return " ".join(p[0] + "*" * max(2, len(p) - 1) for p in parts)


def _mask_tail(val: str, keep: int = 4) -> str:
    s = (val or "").strip()
    if len(s) <= keep:
        return "*" * max(4, len(s))
    return "*" * (len(s) - keep) + s[-keep:]


def _mask_dob(dob: str) -> str:
    s = (dob or "").strip()
    if len(s) >= 2:
        return f"****-**-{s[-2:]}"
    return "****-**-**"


def _action_to_case_status(action: DecisionAction) -> CaseStatus:
    if action == DecisionAction.APPROVE:
        return CaseStatus.APPROVED
    if action == DecisionAction.RE_CAPTURE:
        return CaseStatus.RE_CAPTURE
    if action == DecisionAction.REJECT:
        return CaseStatus.PENDING_CHECKER
    return CaseStatus.OPEN


def _compute_priority(p_fraud: float, action: DecisionAction) -> CasePriority:
    if p_fraud >= 0.85 or action == DecisionAction.REJECT:
        return CasePriority.CRITICAL
    if p_fraud >= 0.65 or action == DecisionAction.HUMAN_REVIEW:
        return CasePriority.HIGH
    if p_fraud >= 0.30 or action in (DecisionAction.RE_CAPTURE, DecisionAction.LIVE_AGENT_CALL):
        return CasePriority.MEDIUM
    return CasePriority.LOW


class SessionOrchestrator:
    """Coordinates R1 detectors, R2 doc/face checks, R3 velocity/graph, and R4 fusion/policy."""

    def __init__(
        self,
        *,
        repo: Optional[Repository] = None,
        registry: Optional[DetectorRegistry] = None,
        fusion_model: Optional[FusionModel] = None,
        models_dir: Path = DEFAULT_MODELS_DIR,
        champion_path: Path = DEFAULT_CHAMPION_PATH,
    ) -> None:
        self.repo = repo if repo is not None else Repository()
        self.registry = registry if registry is not None else get_default_registry(models_dir=models_dir)
        self.fusion_model = (
            fusion_model
            if fusion_model is not None
            else FusionModel(model_path=champion_path, repo=self.repo, models_dir=models_dir)
        )

    def screen_session(self, request: SessionSubmitRequest) -> SessionSubmitResponse:
        """Execute full real-time KYC screening pipeline and persist Case/Decision/Signals."""
        t0 = time.perf_counter()
        now = utc_now()

        session_id = request.session_id or f"sess_{uuid.uuid4().hex[:12]}"
        case_id = f"case_{uuid.uuid4().hex[:12]}"
        application_id = f"app_{uuid.uuid4().hex[:12]}"

        selfie_bytes = _decode_b64(request.selfie_b64)
        id_image_bytes = _decode_b64(request.id_image_b64)
        video_frames = [
            b for b in (_decode_b64(item) for item in request.video_frames_b64) if b is not None
        ]

        det_input = DetectorInput(
            session_id=session_id,
            product_type=request.product_type,
            selfie_bytes=selfie_bytes,
            video_frames=video_frames,
            id_image_bytes=id_image_bytes,
            form_data={
                "applicant_name": request.applicant_name,
                "dob": request.dob,
                "id_type": request.id_type,
                "id_number": request.id_number,
                "phone": request.phone,
            },
            challenge_id=request.challenge_id,
            challenge_response=request.challenge_response,
            deterministic_test_mode=request.deterministic_test_mode,
            context={
                "device_id": request.device_id,
                "ip_address": request.ip_address,
                "lighting_segment": request.lighting_segment,
                "device_class": request.device_class,
                "region": request.region,
            },
        )

        # 1. R1 + R2 pluggable detectors
        signals: list[SignalResult] = self.registry.run_all(det_input)

        # 2. R3 velocity & graph link analysis
        device_hash = request.device_id.strip()
        phone_hash = _short_hash("ph", request.phone.strip())
        face_cluster_id = f"fc_{session_id}"
        doc_template_hash = f"dt_{session_id}"

        vel_t0 = time.perf_counter()
        vel_res = compute_velocity(
            self.repo,
            device_hash=device_hash,
            ip_address=request.ip_address.strip(),
            phone_hash=phone_hash,
            as_of=now,
            exclude_session_id=session_id,
            include_self=True,
        )
        vel_ms = round((time.perf_counter() - vel_t0) * 1000.0, 2)
        signals.append(vel_res.to_signal_result(latency_ms=vel_ms))

        extra_rec = {
            "application_id": application_id,
            "case_id": case_id,
            "session_id": session_id,
            "created_at": now.isoformat(),
            "product_type": request.product_type.value,
            "applicant_name": request.applicant_name,
            "applicant_name_masked": _mask_name(request.applicant_name),
            "dob": request.dob,
            "id_type": request.id_type,
            "id_number_masked": _mask_tail(request.id_number, 4),
            "device_hash": device_hash,
            "ip_address": request.ip_address.strip(),
            "ip_subnet": ip_to_subnet24(request.ip_address),
            "phone_hash": phone_hash,
            "face_cluster_id": face_cluster_id,
            "doc_template_hash": doc_template_hash,
            "lighting_segment": request.lighting_segment,
            "device_class": request.device_class,
            "region": request.region,
            "ground_truth_label": None,
            "is_ring_member": 0,
            "planted_ring_id": None,
        }

        link_t0 = time.perf_counter()
        analyzer = LinkAnalyzer(self.repo)
        link_res = analyzer.analyze_case(case_id, extra_record=extra_rec, persist=False)
        link_ms = round((time.perf_counter() - link_t0) * 1000.0, 2)
        signals.append(link_res.to_signal_result(latency_ms=link_ms))

        # Count confirmed-fraud (clamped_label == 1) neighbors for GR-MULE-RING
        overrides = self.repo.get_node_risk_overrides()
        confirmed_fraud_neighbors = sum(
            1 for nb in link_res.linked_case_ids if overrides.get(nb, {}).get("clamped_label") == 1
        )

        # 3. Assemble FeatureVector
        fv = build_feature_vector(
            session_id=session_id,
            product_type=request.product_type,
            signals=signals,
            velocity=vel_res,
            link_result=link_res,
            lighting_segment=request.lighting_segment,
            device_class=request.device_class,
            region=request.region,
        )

        # 4. Active policy + Fusion + Guardrails + Exact Shapley + Cost Policy + Explainer
        policy = self.repo.get_active_policy(request.product_type)
        p_fraud, calibrated_score, uncertainty = self.fusion_model.predict(fv)
        guardrails = evaluate_guardrails(
            fv,
            policy=policy,
            p_fraud=p_fraud,
            confirmed_fraud_neighbors=confirmed_fraud_neighbors,
        )
        attributions, _ = compute_exact_shapley(
            fv,
            self.fusion_model.predict_proba_batch,
            baseline=self.fusion_model.baseline_vector,
        )

        discrepancies: list[str] = []
        ela_heatmap_b64: Optional[str] = None
        for sig in signals:
            if sig.detector_name.startswith("document") and isinstance(sig.details.get("discrepancies"), list):
                discrepancies = [str(d) for d in sig.details["discrepancies"]]
            if "ela_heatmap_b64" in sig.artifacts:
                ela_heatmap_b64 = sig.artifacts["ela_heatmap_b64"]

        policy_res = select_policy_action(
            fv=fv,
            p_fraud=p_fraud,
            uncertainty=uncertainty,
            policy=policy,
            guardrails=guardrails,
            discrepancies=discrepancies,
            shadow_mode_override=request.shadow_mode,
        )

        rationale = build_rationale(
            fv=fv,
            p_fraud=p_fraud,
            uncertainty=uncertainty,
            action=policy_res.action,
            attributions=attributions,
            guardrails=guardrails,
            policy=policy,
            discrepancies=discrepancies,
            next_best_step=policy_res.next_best_step,
        )
        llm_narrative = maybe_generate_llm_narrative(
            fv=fv,
            p_fraud=p_fraud,
            uncertainty=uncertainty,
            action=policy_res.action,
            attributions=attributions,
            guardrails=guardrails,
            discrepancies=discrepancies,
        )

        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        detector_mode = self.registry.overall_mode()

        decision = Decision(
            decision_id=f"dec_{uuid.uuid4().hex[:12]}",
            session_id=session_id,
            case_id=case_id,
            p_fraud=p_fraud,
            uncertainty=uncertainty,
            calibrated_score=calibrated_score,
            action=policy_res.action,
            guardrail_triggered=guardrails.triggered_rules,
            next_best_step=policy_res.next_best_step,
            attributions=attributions,
            rationale=rationale,
            llm_narrative=llm_narrative,
            model_version=self.fusion_model.model_version,
            policy_version=policy_res.policy_version,
            detector_mode=detector_mode,
            shadow_would_have_done=policy_res.shadow_would_have_done,
            latency_ms=latency_ms,
            timestamp=now,
        )

        priority = _compute_priority(p_fraud, decision.action)
        sla_hours = 2 if priority in (CasePriority.CRITICAL, CasePriority.HIGH) else 24
        case_status = _action_to_case_status(decision.action)

        applicant_masked = {
            "name": _mask_name(request.applicant_name),
            "dob": _mask_dob(request.dob),
            "id_type": request.id_type,
            "id_number": _mask_tail(request.id_number, 4),
            "phone": _mask_tail(request.phone, 4),
            "device_hash": device_hash,
            "ip_address": request.ip_address.strip(),
        }
        artifacts: dict[str, Any] = {
            "synthetic": True,
            "expected_costs": policy_res.expected_costs,
            "cost_optimal_action": policy_res.cost_optimal_action.value,
        }
        if ela_heatmap_b64:
            artifacts["ela_heatmap_b64"] = ela_heatmap_b64

        case_obj = Case(
            case_id=case_id,
            session_id=session_id,
            created_at=now,
            product_type=request.product_type,
            status=case_status,
            priority=priority,
            sla_deadline=now + timedelta(hours=sla_hours),
            applicant_masked=applicant_masked,
            form_data={
                "product_type": request.product_type.value,
                "id_type": request.id_type,
                "lighting_segment": request.lighting_segment,
                "device_class": request.device_class,
                "region": request.region,
                "deterministic_test_mode": request.deterministic_test_mode,
            },
            discrepancies=discrepancies,
            decision=decision,
            linked_case_ids=link_res.linked_case_ids,
            cluster_id=link_res.cluster_id,
            artifacts=artifacts,
        )

        # 5. Persist application, case, signals, graph propagation, and immutable audit log
        self.repo.save_application(
            application_id=application_id,
            case_id=case_id,
            session_id=session_id,
            product_type=request.product_type.value,
            applicant_name=request.applicant_name,
            applicant_name_masked=applicant_masked["name"],
            dob=request.dob,
            id_type=request.id_type,
            id_number_masked=applicant_masked["id_number"],
            device_hash=device_hash,
            ip_address=request.ip_address.strip(),
            phone_hash=phone_hash,
            face_cluster_id=face_cluster_id,
            doc_template_hash=doc_template_hash,
            lighting_segment=request.lighting_segment,
            device_class=request.device_class,
            region=request.region,
            created_at=now,
            metadata={"synthetic": True, "challenge_id": request.challenge_id},
        )
        self.repo.save_case(case_obj, signal_results=signals, feature_vector=fv, is_seeded=False)
        analyzer.compute_propagated_risk(persist=True)
        self.repo.append_audit_log(
            event_type="session_screened",
            actor_id="sentinel_orchestrator",
            actor_role="system",
            entity_type="case",
            entity_id=case_id,
            summary=(
                f"Screened session {session_id}: p_fraud={p_fraud:.3f}, "
                f"action={decision.action.value}, mode={detector_mode.value}."
            ),
            details={
                "session_id": session_id,
                "p_fraud": p_fraud,
                "uncertainty": uncertainty,
                "action": decision.action.value,
                "shadow_would_have_done": (
                    decision.shadow_would_have_done.value
                    if decision.shadow_would_have_done
                    else None
                ),
                "guardrails": guardrails.triggered_rules,
                "model_version": decision.model_version,
                "policy_version": decision.policy_version,
                "latency_ms": latency_ms,
            },
        )

        return SessionSubmitResponse(
            session_id=session_id,
            case_id=case_id,
            decision=decision,
            feature_vector=fv,
            signal_results=signals,
            discrepancies=discrepancies,
            case_status=case_status,
            linked_case_ids=link_res.linked_case_ids,
            cluster_id=link_res.cluster_id,
        )

    def rescore_case(self, case_id: str, *, persist: bool = True) -> Optional[Case]:
        """Re-score an existing persisted case using latest graph propagation, fusion model, and policy."""
        case = self.repo.get_case(case_id)
        if case is None:
            return None

        fv = self.repo.get_feature_vector(case_id)
        app_rec = self.repo.get_application_by_case(case_id)
        analyzer = LinkAnalyzer(self.repo)
        link_res = analyzer.analyze_case(case_id, persist=False)
        overrides = self.repo.get_node_risk_overrides()
        confirmed_fraud_neighbors = sum(
            1 for nb in link_res.linked_case_ids if overrides.get(nb, {}).get("clamped_label") == 1
        )

        if fv is None:
            # Reconstruct minimal FeatureVector for seeded cases lacking saved FeatureVector
            fv = FeatureVector(
                session_id=case.session_id,
                product_type=case.product_type,
                liveness_score=0.90,
                deepfake_prob=0.08,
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
                region=str((app_rec or {}).get("region", "north")),
            )
        else:
            fv = fv.model_copy(
                update={
                    "shared_entity_count": link_res.shared_entity_count,
                    "ring_cluster_size": link_res.ring_cluster_size,
                    "propagated_neighbor_risk": link_res.propagated_neighbor_risk,
                }
            )

        policy = self.repo.get_active_policy(case.product_type)
        p_fraud, calibrated_score, uncertainty = self.fusion_model.predict(fv)
        guardrails = evaluate_guardrails(
            fv,
            policy=policy,
            p_fraud=p_fraud,
            confirmed_fraud_neighbors=confirmed_fraud_neighbors,
        )
        attributions, _ = compute_exact_shapley(
            fv,
            self.fusion_model.predict_proba_batch,
            baseline=self.fusion_model.baseline_vector,
        )
        policy_res = select_policy_action(
            fv=fv,
            p_fraud=p_fraud,
            uncertainty=uncertainty,
            policy=policy,
            guardrails=guardrails,
            discrepancies=case.discrepancies,
        )
        rationale = build_rationale(
            fv=fv,
            p_fraud=p_fraud,
            uncertainty=uncertainty,
            action=policy_res.action,
            attributions=attributions,
            guardrails=guardrails,
            policy=policy,
            discrepancies=case.discrepancies,
            next_best_step=policy_res.next_best_step,
        )

        new_decision = case.decision.model_copy(
            update={
                "p_fraud": p_fraud,
                "calibrated_score": calibrated_score,
                "uncertainty": uncertainty,
                "action": policy_res.action,
                "guardrail_triggered": guardrails.triggered_rules,
                "next_best_step": policy_res.next_best_step,
                "attributions": attributions,
                "rationale": rationale,
                "model_version": self.fusion_model.model_version,
                "policy_version": policy_res.policy_version,
                "timestamp": utc_now(),
            }
        )

        updated_case = case.model_copy(
            update={
                "decision": new_decision,
                "linked_case_ids": link_res.linked_case_ids,
                "cluster_id": link_res.cluster_id,
                "priority": _compute_priority(p_fraud, new_decision.action),
            }
        )
        if persist:
            self.repo.save_case(updated_case, feature_vector=fv)
        return updated_case
