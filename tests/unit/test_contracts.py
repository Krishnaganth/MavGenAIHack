"""Unit tests for SentinelKYC shared Pydantic v2 contracts and BaseDetector."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone

import pytest
from pydantic import ValidationError

from app.contracts import (
    AttributionDirection,
    AuditLogEntry,
    BaseDetector,
    BusinessAssumptions,
    BusinessMetrics,
    Case,
    CaseActionResponse,
    CaseListResponse,
    CasePriority,
    CaseStatus,
    ChallengePrompt,
    Decision,
    DecisionAction,
    DemoScenario,
    DetectorCategory,
    DetectorInput,
    DetectorMode,
    DetectorProtocol,
    DriftAlert,
    EvalMetricsSnapshot,
    FairnessDriftResponse,
    FeatureVector,
    FeedbackRequest,
    GraphEdge,
    GraphNode,
    GraphResponse,
    LearningMetrics,
    MakerCheckerRequest,
    ModelCard,
    Policy,
    PolicyApprovalRequest,
    PolicyRule,
    PolicySimulationRequest,
    PolicySimulationResponse,
    PolicyStatus,
    PolicyThresholds,
    PolicyUpdateRequest,
    ProductCostMatrix,
    ProductType,
    Report,
    RetentionConfig,
    RetrainResponse,
    SegmentFairnessMetric,
    SessionSubmitRequest,
    SessionSubmitResponse,
    SignalAttribution,
    SignalResult,
    SystemStatus,
    UserRole,
    WebhookConfig,
)


def _sample_signal() -> SignalResult:
    return SignalResult(
        detector_name="liveness_onnx_v1",
        category=DetectorCategory.LIVENESS,
        score=0.18,
        confidence=0.91,
        reasons=["Natural blink detected", "Sharp facial texture"],
        details={"blink_count": 2, "blur_laplacian": 182.4},
        detector_mode=DetectorMode.PRETRAINED_HEURISTIC,
        latency_ms=42.5,
        artifacts={"ela_heatmap_b64": "ZmFrZV9iNjQ="},
    )


def _sample_feature_vector(session_id: str = "sess_001") -> FeatureVector:
    return FeatureVector(
        session_id=session_id,
        product_type=ProductType.SAVINGS_ACCOUNT,
        liveness_score=0.88,
        deepfake_prob=0.12,
        replay_score=0.09,
        blink_detected=True,
        sharpness_score=0.84,
        moire_score=0.05,
        frame_consistency=0.92,
        doc_tamper_score=0.07,
        exif_anomaly_score=0.10,
        ocr_layout_score=0.93,
        id_format_valid=True,
        ai_generated_doc_score=0.04,
        face_similarity=0.89,
        name_match_score=0.96,
        dob_match=True,
        id_num_match=True,
        device_velocity_1h=1,
        ip_velocity_24h=1,
        phone_velocity_7d=1,
        shared_entity_count=0,
        ring_cluster_size=1,
        propagated_neighbor_risk=0.05,
        lighting_segment="normal",
        device_class="mobile_mid",
        region="IN-MH",
        missing_signal_count=0,
        raw_signals=[_sample_signal()],
    )


def _sample_decision(
    session_id: str = "sess_001", case_id: str = "case_001"
) -> Decision:
    return Decision(
        decision_id="dec_001",
        session_id=session_id,
        case_id=case_id,
        p_fraud=0.14,
        uncertainty=0.08,
        calibrated_score=0.14,
        action=DecisionAction.APPROVE,
        guardrail_triggered=[],
        next_best_step="Proceed to account activation",
        attributions=[
            SignalAttribution(
                signal_group="liveness",
                feature_name="deepfake_prob",
                shapley_value=-0.12,
                direction=AttributionDirection.RISK_DECREASING,
                explanation="Low deepfake probability reduced overall fraud risk.",
            )
        ],
        rationale="All biometric, document, and network signals within low-risk bounds.",
        llm_narrative=None,
        model_version="fusion_v1.0",
        policy_version="savings_v1.0",
        detector_mode=DetectorMode.PRETRAINED_HEURISTIC,
        shadow_would_have_done=None,
        latency_ms=115.2,
    )


def _sample_policy() -> Policy:
    return Policy(
        version="savings_v1.0",
        product_type=ProductType.SAVINGS_ACCOUNT,
        thresholds=PolicyThresholds(
            approve_below=0.25,
            recapture_below=0.45,
            live_agent_below=0.65,
            human_review_below=0.85,
            uncertainty_escalation_threshold=0.25,
        ),
        cost_weights=ProductCostMatrix(
            missed_fraud=45000.0,
            false_reject=3200.0,
            manual_review=180.0,
            recapture=40.0,
            live_agent_call=250.0,
        ),
        rules=[
            PolicyRule(
                rule_id="GR-01",
                name="Invalid ID Checksum",
                description="Escalate when Aadhaar Verhoeff or PAN format fails.",
                feature="id_format_valid",
                operator="eq",
                threshold=0.0,
                action=DecisionAction.HUMAN_REVIEW,
            )
        ],
        status=PolicyStatus.ACTIVE,
        created_by="risk_lead_1",
        approved_by="cco_1",
    )


def _sample_eval_snapshot(version: str = "fusion_v1.0") -> EvalMetricsSnapshot:
    return EvalMetricsSnapshot(
        model_version=version,
        auc=0.91,
        precision=0.88,
        recall=0.86,
        false_reject_rate=0.04,
        accuracy=0.89,
        eval_sample_count=140,
    )


def test_enums_cover_expected_values() -> None:
    assert {m.value for m in DetectorMode} == {
        "pretrained+heuristic",
        "heuristic_only",
        "mock_disabled",
    }
    assert {p.value for p in ProductType} == {"savings_account", "loan", "wallet"}
    assert {a.value for a in DecisionAction} == {
        "approve",
        "re-capture",
        "live_agent_call",
        "human_review",
        "reject",
    }
    assert {s.value for s in CaseStatus} == {
        "open",
        "pending_checker",
        "approved",
        "rejected",
        "re_capture",
        "resolved",
    }
    assert {s.value for s in PolicyStatus} == {
        "active",
        "pending_approval",
        "archived",
    }
    assert {c.value for c in DetectorCategory} == {
        "liveness",
        "document",
        "cross_check",
        "device_network",
        "behavioral",
    }
    assert {r.value for r in UserRole} == {
        "applicant",
        "kyc_analyst",
        "fraud_risk_manager",
        "compliance_auditor",
        "model_risk",
    }
    assert {p.value for p in CasePriority} == {"low", "medium", "high", "critical"}


def test_bounds_validation_on_probability_and_score_fields() -> None:
    # Boundary 0.0 and 1.0 are valid
    sig_min = SignalResult(
        detector_name="d",
        category=DetectorCategory.DOCUMENT,
        score=0.0,
        confidence=1.0,
    )
    assert sig_min.score == 0.0
    assert sig_min.confidence == 1.0

    # Out-of-bounds score and confidence rejected
    with pytest.raises(ValidationError):
        SignalResult(
            detector_name="d",
            category=DetectorCategory.DOCUMENT,
            score=1.01,
            confidence=0.5,
        )
    with pytest.raises(ValidationError):
        SignalResult(
            detector_name="d",
            category=DetectorCategory.DOCUMENT,
            score=0.5,
            confidence=-0.01,
        )

    # FeatureVector [0, 1] and non-negative integer constraints
    fv = _sample_feature_vector()
    with pytest.raises(ValidationError):
        FeatureVector(**{**fv.model_dump(), "deepfake_prob": 1.2})
    with pytest.raises(ValidationError):
        FeatureVector(**{**fv.model_dump(), "propagated_neighbor_risk": -0.1})
    with pytest.raises(ValidationError):
        FeatureVector(**{**fv.model_dump(), "device_velocity_1h": -1})

    # Decision [0, 1] bounds
    dec = _sample_decision()
    with pytest.raises(ValidationError):
        Decision(**{**dec.model_dump(), "p_fraud": 1.5})
    with pytest.raises(ValidationError):
        Decision(**{**dec.model_dump(), "uncertainty": -0.2})
    with pytest.raises(ValidationError):
        Decision(**{**dec.model_dump(), "calibrated_score": 1.05})


def test_policy_thresholds_ordering_and_cost_validation() -> None:
    with pytest.raises(ValidationError):
        PolicyThresholds(
            approve_below=0.50,
            recapture_below=0.40,
            live_agent_below=0.65,
            human_review_below=0.85,
        )
    with pytest.raises(ValidationError):
        ProductCostMatrix(
            missed_fraud=-100.0,
            false_reject=100.0,
            manual_review=50.0,
            recapture=10.0,
            live_agent_call=20.0,
        )


def test_extra_fields_forbidden() -> None:
    with pytest.raises(ValidationError):
        SignalResult(
            detector_name="d",
            category=DetectorCategory.LIVENESS,
            score=0.1,
            confidence=0.9,
            unexpected_field="nope",  # type: ignore[call-arg]
        )


def test_core_and_api_contracts_roundtrip_serialization() -> None:
    now = datetime.now(timezone.utc)
    sig = _sample_signal()
    fv = _sample_feature_vector()
    policy = _sample_policy()
    dec = _sample_decision()
    case = Case(
        case_id="case_001",
        session_id="sess_001",
        product_type=ProductType.SAVINGS_ACCOUNT,
        status=CaseStatus.OPEN,
        priority=CasePriority.LOW,
        sla_deadline=now + timedelta(hours=4),
        applicant_masked={"name": "A*** K***", "pan": "ABCDE****F"},
        form_data={"product_type": "savings_account"},
        discrepancies=[],
        decision=dec,
        linked_case_ids=["case_002"],
        cluster_id=None,
    )
    report = Report(
        report_id="rep_001",
        case_id="case_001",
        session_id="sess_001",
        masked_inputs={"name": "A*** K***"},
        signal_results=[sig],
        feature_vector=fv,
        decision=dec,
        escalation_summary="Low risk; auto-approved under savings_v1.0.",
        audit_trail=[{"event": "decision_created", "actor": "orchestrator"}],
        model_version="fusion_v1.0",
        policy_version="savings_v1.0",
        detector_mode=DetectorMode.PRETRAINED_HEURISTIC,
    )

    eval_before = _sample_eval_snapshot("fusion_v1.0")
    eval_after = _sample_eval_snapshot("fusion_v1.1")

    models = [
        sig,
        fv,
        policy,
        dec,
        case,
        report,
        ChallengePrompt(
            challenge_id="ch_1",
            challenge_type="blink",
            prompt_text="Please blink twice.",
            expected_answer="blink_2",
            deterministic_token="det_blink_ok",
            expires_at=now + timedelta(minutes=5),
        ),
        SessionSubmitRequest(
            product_type=ProductType.LOAN,
            applicant_name="Aarav Mehta",
            dob="1992-05-14",
            id_type="pan",
            id_number="ABCDE1234F",
            phone="+919876543210",
            device_id="dev_123",
            ip_address="203.0.113.10",
        ),
        SessionSubmitResponse(
            session_id="sess_001",
            case_id="case_001",
            decision=dec,
            feature_vector=fv,
            signal_results=[sig],
            case_status=CaseStatus.APPROVED,
        ),
        FeedbackRequest(
            analyst_id="analyst_1",
            action="reject",
            ground_truth_label=1,
            reason="Confirmed shared mule device",
            override_agent=True,
        ),
        MakerCheckerRequest(
            actor_id="checker_1",
            role="checker",
            decision="confirm",
            notes="Verified linked ring evidence",
        ),
        CaseActionResponse(
            case=case,
            message="Pending checker confirmation",
            requires_checker=True,
            propagated_case_ids=["case_002"],
        ),
        CaseListResponse(cases=[case], total=1, pii_masked=True),
        LearningMetrics(
            current_model_version="fusion_v1.1",
            champion_auc=0.91,
            previous_auc=0.88,
            before_metrics=eval_before,
            after_metrics=eval_after,
            total_feedback_count=12,
            override_count=3,
            champion_promoted=True,
            history=[eval_before, eval_after],
        ),
        RetrainResponse(
            promoted=True,
            candidate_version="fusion_v1.1",
            champion_version="fusion_v1.0",
            candidate_metrics=eval_after,
            champion_metrics=eval_before,
            reason="Candidate AUC improved on held-out split",
        ),
        ModelCard(
            model_name="SentinelKYC Fusion",
            model_version="fusion_v1.1",
            purpose="Explainable identity fraud scoring for synthetic pilot",
            architecture="Calibrated logistic/GBM fusion + exact Shapley",
            training_data_summary="Synthetic ~500 records + seeded media eval set",
            eval_metrics=eval_after,
            detector_mode=DetectorMode.PRETRAINED_HEURISTIC,
            known_limits=["Synthetic pilot data only"],
            failure_modes=["Extreme low light may trigger re-capture"],
            ethical_and_privacy_notes=["PII masked by default"],
            regulatory_context_note="RBI V-CIP / DPDP / AML design inputs; no certification claimed.",
        ),
        GraphResponse(
            nodes=[
                GraphNode(
                    node_id="case_001",
                    node_type="case",
                    label="Case 001",
                    risk_score=0.82,
                    cluster_id="ring_1",
                    suspicious=True,
                )
            ],
            edges=[
                GraphEdge(
                    source="case_001",
                    target="dev_shared_1",
                    edge_type="USED_DEVICE",
                    weight=1.0,
                )
            ],
            suspicious_clusters=[{"cluster_id": "ring_1", "size": 5}],
            total_cases=1,
            total_clusters=1,
        ),
        BusinessMetrics(
            assumptions=BusinessAssumptions(),
            baseline={"manual_review_rate": 0.28},
            sentinel_system={"manual_review_rate": 0.11},
            delta={"manual_review_rate": -0.17},
        ),
        FairnessDriftResponse(
            segments=[
                SegmentFairnessMetric(
                    segment_axis="lighting",
                    segment_value="low_light",
                    sample_count=25,
                    false_reject_rate=0.04,
                    approval_rate=0.80,
                    avg_p_fraud=0.22,
                    alert=False,
                )
            ],
            alerts=[
                DriftAlert(
                    alert_id="alt_1",
                    alert_type="score_drift",
                    severity="info",
                    message="Within nominal drift bounds",
                    metric_value=0.02,
                    threshold=0.10,
                )
            ],
            current_mean_p_fraud=0.24,
            baseline_mean_p_fraud=0.22,
            recent_fraud_rate=0.15,
        ),
        WebhookConfig(
            webhook_id="wh_1",
            url="https://example.invalid/webhook",
            events=["case.rejected"],
            enabled=True,
        ),
        RetentionConfig(),
        SystemStatus(
            status="ok",
            detector_mode=DetectorMode.PRETRAINED_HEURISTIC,
            models_loaded={"yunet": True, "mobilefacenet": True},
            active_model_version="fusion_v1.1",
            active_policies={"savings_account": "savings_v1.0"},
            total_cases=1,
            pending_cases=0,
            avg_latency_ms=112.0,
        ),
        DemoScenario(
            scenario_id="genuine_applicant",
            title="Genuine Applicant",
            description="Clean live selfie, valid PAN, consistent details.",
            product_type=ProductType.SAVINGS_ACCOUNT,
            expected_risk_band="low",
            highlights=["Low deepfake score", "Clean ELA"],
        ),
        PolicySimulationRequest(
            product_type=ProductType.LOAN,
            thresholds=policy.thresholds,
            cost_weights=policy.cost_weights,
        ),
        PolicySimulationResponse(
            fraud_caught_rate=0.90,
            false_reject_rate=0.04,
            manual_review_rate=0.12,
            expected_net_cost=125000.0,
            evaluated_count=100,
        ),
        PolicyUpdateRequest(
            product_type=ProductType.WALLET,
            thresholds=policy.thresholds,
            cost_weights=policy.cost_weights,
            created_by="risk_mgr",
        ),
        PolicyApprovalRequest(approved_by="checker_mgr", decision="approve"),
        AuditLogEntry(
            log_id="log_1",
            event_type="policy_activated",
            actor_id="checker_mgr",
            actor_role="fraud_risk_manager",
            entity_type="policy",
            entity_id="savings_v1.0",
            payload_hash="sha256:abc123",
            summary="Activated savings_v1.0",
        ),
        DetectorInput(session_id="sess_001", selfie_bytes=b"abc"),
    ]

    for model in models:
        json_str = model.model_dump_json()
        reloaded = type(model).model_validate_json(json_str)
        assert reloaded == model


def test_base_detector_abc_and_subclassing() -> None:
    # Abstract class cannot be instantiated directly
    with pytest.raises(TypeError):
        BaseDetector()  # type: ignore[abstract]

    class DummyHeuristicDetector(BaseDetector):
        name = "dummy_heuristic"
        category = DetectorCategory.DOCUMENT
        version = "0.1.0"

        @property
        def mode(self) -> DetectorMode:
            return DetectorMode.HEURISTIC_ONLY

        def detect(self, payload: DetectorInput) -> SignalResult:
            has_doc = payload.id_image_bytes is not None
            return SignalResult(
                detector_name=self.name,
                category=self.category,
                score=0.1 if has_doc else 0.5,
                confidence=0.8 if has_doc else 0.3,
                reasons=["Document inspected" if has_doc else "Missing document"],
                detector_mode=self.mode,
                latency_ms=1.2,
            )

    detector = DummyHeuristicDetector()
    assert isinstance(detector, BaseDetector)
    assert isinstance(detector, DetectorProtocol)

    res = detector.detect(
        DetectorInput(session_id="sess_test", id_image_bytes=b"fake_jpeg")
    )
    assert res.detector_name == "dummy_heuristic"
    assert res.score == 0.1
    assert res.detector_mode == DetectorMode.HEURISTIC_ONLY

    health = detector.health_check()
    assert health["ready"] is True
    assert health["mode"] == "heuristic_only"
