"""Shared Pydantic v2 contracts for SentinelKYC.

All backend modules (detectors, graph, db, decision, learning, reports, api)
and frontend/test consumers code against these schemas.
"""

from __future__ import annotations

from datetime import datetime, timezone
from enum import Enum
from typing import Any, Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, model_validator


def utc_now() -> datetime:
    """Return timezone-aware UTC timestamp."""
    return datetime.now(timezone.utc)


class DetectorMode(str, Enum):
    PRETRAINED_HEURISTIC = "pretrained+heuristic"
    HEURISTIC_ONLY = "heuristic_only"
    MOCK_DISABLED = "mock_disabled"


class DetectorCategory(str, Enum):
    LIVENESS = "liveness"
    DOCUMENT = "document"
    CROSS_CHECK = "cross_check"
    DEVICE_NETWORK = "device_network"
    BEHAVIORAL = "behavioral"


class ProductType(str, Enum):
    SAVINGS_ACCOUNT = "savings_account"
    LOAN = "loan"
    WALLET = "wallet"


class DecisionAction(str, Enum):
    APPROVE = "approve"
    RE_CAPTURE = "re-capture"
    LIVE_AGENT_CALL = "live_agent_call"
    HUMAN_REVIEW = "human_review"
    REJECT = "reject"


class CaseStatus(str, Enum):
    OPEN = "open"
    PENDING_CHECKER = "pending_checker"
    APPROVED = "approved"
    REJECTED = "rejected"
    RE_CAPTURE = "re_capture"
    RESOLVED = "resolved"


class CasePriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class PolicyStatus(str, Enum):
    ACTIVE = "active"
    PENDING_APPROVAL = "pending_approval"
    ARCHIVED = "archived"


class AttributionDirection(str, Enum):
    RISK_INCREASING = "risk_increasing"
    RISK_DECREASING = "risk_decreasing"
    NEUTRAL = "neutral"


class UserRole(str, Enum):
    APPLICANT = "applicant"
    KYC_ANALYST = "kyc_analyst"
    FRAUD_RISK_MANAGER = "fraud_risk_manager"
    COMPLIANCE_AUDITOR = "compliance_auditor"
    MODEL_RISK = "model_risk"


class SignalResult(BaseModel):
    """Normalized output produced by any pluggable BaseDetector."""

    model_config = ConfigDict(extra="forbid")

    detector_name: str = Field(..., min_length=1)
    category: DetectorCategory
    score: float = Field(..., ge=0.0, le=1.0, description="Risk/anomaly score in [0, 1].")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Detector confidence in [0, 1].")
    reasons: list[str] = Field(default_factory=list)
    details: dict[str, Any] = Field(default_factory=dict)
    detector_mode: DetectorMode = DetectorMode.HEURISTIC_ONLY
    latency_ms: float = Field(default=0.0, ge=0.0)
    artifacts: dict[str, str] = Field(
        default_factory=dict,
        description="Optional base64-encoded visual artifacts such as ela_heatmap_b64.",
    )


class FeatureVector(BaseModel):
    """Unified session feature vector consumed by guardrails, fusion, and Shapley attribution."""

    model_config = ConfigDict(extra="forbid")

    session_id: str = Field(..., min_length=1)
    product_type: ProductType = ProductType.SAVINGS_ACCOUNT

    # R1: Liveness / deepfake / replay signals
    liveness_score: float = Field(..., ge=0.0, le=1.0)
    deepfake_prob: float = Field(..., ge=0.0, le=1.0)
    replay_score: float = Field(..., ge=0.0, le=1.0)
    blink_detected: bool = False
    sharpness_score: float = Field(..., ge=0.0, le=1.0)
    moire_score: float = Field(..., ge=0.0, le=1.0)
    frame_consistency: float = Field(..., ge=0.0, le=1.0)

    # R2: Document forensics & cross-check signals
    doc_tamper_score: float = Field(..., ge=0.0, le=1.0)
    exif_anomaly_score: float = Field(..., ge=0.0, le=1.0)
    ocr_layout_score: float = Field(..., ge=0.0, le=1.0)
    id_format_valid: bool = True
    ai_generated_doc_score: float = Field(..., ge=0.0, le=1.0)
    face_similarity: float = Field(..., ge=0.0, le=1.0)
    name_match_score: float = Field(..., ge=0.0, le=1.0)
    dob_match: bool = True
    id_num_match: bool = True

    # R3: Device / network / velocity / graph signals
    device_velocity_1h: int = Field(default=0, ge=0)
    ip_velocity_24h: int = Field(default=0, ge=0)
    phone_velocity_7d: int = Field(default=0, ge=0)
    shared_entity_count: int = Field(default=0, ge=0)
    ring_cluster_size: int = Field(default=0, ge=0)
    propagated_neighbor_risk: float = Field(default=0.0, ge=0.0, le=1.0)

    # Segmentation & operational metadata
    lighting_segment: str = Field(default="normal", min_length=1)
    device_class: str = Field(default="desktop", min_length=1)
    region: str = Field(default="IN-MH", min_length=1)
    missing_signal_count: int = Field(default=0, ge=0)
    raw_signals: list[SignalResult] = Field(default_factory=list)


class PolicyRule(BaseModel):
    """Deterministic hard guardrail rule evaluated prior to or alongside fusion scoring."""

    model_config = ConfigDict(extra="forbid")

    rule_id: str = Field(..., min_length=1)
    name: str = Field(..., min_length=1)
    description: str = Field(..., min_length=1)
    feature: str = Field(..., min_length=1)
    operator: Literal["gt", "gte", "lt", "lte", "eq", "neq"]
    threshold: float
    action: DecisionAction
    enabled: bool = True


class ProductCostMatrix(BaseModel):
    """Cost weights (illustrative INR/unit) used by expected-cost action selection."""

    model_config = ConfigDict(extra="forbid")

    missed_fraud: float = Field(..., ge=0.0)
    false_reject: float = Field(..., ge=0.0)
    manual_review: float = Field(..., ge=0.0)
    recapture: float = Field(..., ge=0.0)
    live_agent_call: float = Field(..., ge=0.0)


class PolicyThresholds(BaseModel):
    """Probability thresholds for product-aware adaptive routing."""

    model_config = ConfigDict(extra="forbid")

    approve_below: float = Field(default=0.25, ge=0.0, le=1.0)
    recapture_below: float = Field(default=0.45, ge=0.0, le=1.0)
    live_agent_below: float = Field(default=0.65, ge=0.0, le=1.0)
    human_review_below: float = Field(default=0.85, ge=0.0, le=1.0)
    uncertainty_escalation_threshold: float = Field(default=0.25, ge=0.0, le=1.0)

    @model_validator(mode="after")
    def validate_threshold_ordering(self) -> "PolicyThresholds":
        if not (
            self.approve_below
            <= self.recapture_below
            <= self.live_agent_below
            <= self.human_review_below
        ):
            raise ValueError(
                "Thresholds must satisfy approve_below <= recapture_below <= "
                "live_agent_below <= human_review_below"
            )
        return self


class Policy(BaseModel):
    """Versioned, product-aware decision policy with maker-checker governance."""

    model_config = ConfigDict(extra="forbid")

    version: str = Field(..., min_length=1)
    product_type: ProductType
    thresholds: PolicyThresholds = Field(default_factory=PolicyThresholds)
    cost_weights: ProductCostMatrix
    rules: list[PolicyRule] = Field(default_factory=list)
    status: PolicyStatus = PolicyStatus.ACTIVE
    shadow_mode: bool = False
    extension_notes: Optional[str] = Field(
        default="Telecom SIM onboarding can be added as an additional ProductType policy profile."
    )
    created_by: str = Field(..., min_length=1)
    approved_by: Optional[str] = None
    created_at: datetime = Field(default_factory=utc_now)
    approved_at: Optional[datetime] = None


class SignalAttribution(BaseModel):
    """Exact coalition Shapley (or group) attribution for a single decision."""

    model_config = ConfigDict(extra="forbid")

    signal_group: str = Field(..., min_length=1)
    feature_name: str = Field(..., min_length=1)
    shapley_value: float
    direction: AttributionDirection
    explanation: str = Field(..., min_length=1)


class Decision(BaseModel):
    """Explainable risk decision produced by the R4 orchestrator."""

    model_config = ConfigDict(extra="forbid")

    decision_id: str = Field(..., min_length=1)
    session_id: str = Field(..., min_length=1)
    case_id: str = Field(..., min_length=1)
    p_fraud: float = Field(..., ge=0.0, le=1.0)
    uncertainty: float = Field(..., ge=0.0, le=1.0)
    calibrated_score: float = Field(..., ge=0.0, le=1.0)
    action: DecisionAction
    guardrail_triggered: list[str] = Field(default_factory=list)
    next_best_step: str = Field(..., min_length=1)
    attributions: list[SignalAttribution] = Field(default_factory=list)
    rationale: str = Field(..., min_length=1)
    llm_narrative: Optional[str] = None
    model_version: str = Field(..., min_length=1)
    policy_version: str = Field(..., min_length=1)
    detector_mode: DetectorMode = DetectorMode.HEURISTIC_ONLY
    shadow_would_have_done: Optional[DecisionAction] = None
    latency_ms: float = Field(default=0.0, ge=0.0)
    timestamp: datetime = Field(default_factory=utc_now)


class Case(BaseModel):
    """Persisted KYC onboarding case with queue, linkage, and maker-checker state."""

    model_config = ConfigDict(extra="forbid")

    case_id: str = Field(..., min_length=1)
    session_id: str = Field(..., min_length=1)
    created_at: datetime = Field(default_factory=utc_now)
    product_type: ProductType
    status: CaseStatus = CaseStatus.OPEN
    priority: CasePriority = CasePriority.MEDIUM
    sla_deadline: datetime
    assigned_to: Optional[str] = None
    applicant_masked: dict[str, Any] = Field(default_factory=dict)
    applicant_raw_ref: Optional[str] = None
    form_data: dict[str, Any] = Field(default_factory=dict)
    discrepancies: list[str] = Field(default_factory=list)
    decision: Decision
    linked_case_ids: list[str] = Field(default_factory=list)
    cluster_id: Optional[str] = None
    maker_action: Optional[str] = None
    maker_by: Optional[str] = None
    checker_action: Optional[str] = None
    checker_by: Optional[str] = None
    override_recorded: bool = False
    ground_truth_label: Optional[int] = Field(default=None, ge=0, le=1)
    artifacts: dict[str, Any] = Field(default_factory=dict)


class Report(BaseModel):
    """Audit-ready report exported as JSON and PDF."""

    model_config = ConfigDict(extra="forbid")

    report_id: str = Field(..., min_length=1)
    case_id: str = Field(..., min_length=1)
    session_id: str = Field(..., min_length=1)
    generated_at: datetime = Field(default_factory=utc_now)
    synthetic_disclaimer: str = Field(
        default=(
            "SYNTHETIC DEMO DATA — Mock identities and synthetic evaluation signals only. "
            "No real customer PII or regulatory certification."
        )
    )
    masked_inputs: dict[str, Any] = Field(default_factory=dict)
    signal_results: list[SignalResult] = Field(default_factory=list)
    feature_vector: FeatureVector
    decision: Decision
    escalation_summary: str = Field(..., min_length=1)
    audit_trail: list[dict[str, Any]] = Field(default_factory=list)
    model_version: str = Field(..., min_length=1)
    policy_version: str = Field(..., min_length=1)
    detector_mode: DetectorMode = DetectorMode.HEURISTIC_ONLY


# ---------------------------------------------------------------------------
# API Request / Response Contracts
# ---------------------------------------------------------------------------


class ChallengePrompt(BaseModel):
    model_config = ConfigDict(extra="forbid")

    challenge_id: str = Field(..., min_length=1)
    challenge_type: Literal["blink", "head_turn", "spoken_phrase", "read_digits", "hold_pose"]
    prompt_text: str = Field(..., min_length=1)
    expected_answer: Optional[str] = None
    deterministic_token: Optional[str] = None
    expires_at: datetime


class SessionSubmitRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: Optional[str] = None
    product_type: ProductType = ProductType.SAVINGS_ACCOUNT
    applicant_name: str = Field(..., min_length=1)
    dob: str = Field(..., min_length=4, description="YYYY-MM-DD")
    id_type: Literal["pan", "aadhaar", "passport"] = "pan"
    id_number: str = Field(..., min_length=4)
    phone: str = Field(..., min_length=6)
    email: Optional[str] = None
    address: Optional[str] = None
    device_id: str = Field(..., min_length=1)
    ip_address: str = Field(..., min_length=1)
    user_agent: Optional[str] = None
    lighting_segment: str = Field(default="normal")
    device_class: str = Field(default="desktop")
    region: str = Field(default="IN-MH")
    challenge_id: Optional[str] = None
    challenge_response: Optional[str] = None
    deterministic_test_mode: bool = False
    selfie_b64: Optional[str] = None
    video_frames_b64: list[str] = Field(default_factory=list)
    id_image_b64: Optional[str] = None
    shadow_mode: bool = False


class SessionSubmitResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    case_id: str
    decision: Decision
    feature_vector: FeatureVector
    signal_results: list[SignalResult]
    discrepancies: list[str] = Field(default_factory=list)
    case_status: CaseStatus
    linked_case_ids: list[str] = Field(default_factory=list)
    cluster_id: Optional[str] = None
    synthetic_disclaimer: str = (
        "Synthetic pilot data only — scores computed live from local pipeline."
    )


class FeedbackRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    analyst_id: str = Field(..., min_length=1)
    action: Literal["approve", "reject", "re_capture", "escalate"]
    ground_truth_label: Optional[int] = Field(default=None, ge=0, le=1)
    reason: str = Field(..., min_length=1)
    override_agent: bool = False


class MakerCheckerRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    actor_id: str = Field(..., min_length=1)
    role: Literal["maker", "checker"]
    decision: Literal["confirm", "return", "reject"]
    notes: str = Field(..., min_length=1)


class CaseActionResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    case: Case
    message: str
    requires_checker: bool = False
    propagated_case_ids: list[str] = Field(default_factory=list)


class CaseListResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    cases: list[Case]
    total: int = Field(..., ge=0)
    pii_masked: bool = True


class EvalMetricsSnapshot(BaseModel):
    model_config = ConfigDict(extra="forbid")

    model_version: str
    auc: float = Field(..., ge=0.0, le=1.0)
    precision: float = Field(..., ge=0.0, le=1.0)
    recall: float = Field(..., ge=0.0, le=1.0)
    false_reject_rate: float = Field(..., ge=0.0, le=1.0)
    accuracy: float = Field(..., ge=0.0, le=1.0)
    eval_sample_count: int = Field(..., ge=0)
    evaluated_at: datetime = Field(default_factory=utc_now)


class LearningMetrics(BaseModel):
    model_config = ConfigDict(extra="forbid")

    current_model_version: str
    champion_auc: float = Field(..., ge=0.0, le=1.0)
    previous_auc: float = Field(..., ge=0.0, le=1.0)
    before_metrics: EvalMetricsSnapshot
    after_metrics: EvalMetricsSnapshot
    total_feedback_count: int = Field(default=0, ge=0)
    override_count: int = Field(default=0, ge=0)
    last_retrain_at: Optional[datetime] = None
    champion_promoted: bool = False
    history: list[EvalMetricsSnapshot] = Field(default_factory=list)
    example_shifted_case: Optional[dict[str, Any]] = None


class RetrainResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    promoted: bool
    candidate_version: str
    champion_version: str
    candidate_metrics: EvalMetricsSnapshot
    champion_metrics: EvalMetricsSnapshot
    reason: str
    shifted_cases: list[dict[str, Any]] = Field(default_factory=list)


class ModelCard(BaseModel):
    model_config = ConfigDict(extra="forbid")

    model_name: str
    model_version: str
    purpose: str
    architecture: str
    training_data_summary: str
    eval_metrics: EvalMetricsSnapshot
    detector_mode: DetectorMode
    known_limits: list[str]
    failure_modes: list[str]
    ethical_and_privacy_notes: list[str]
    regulatory_context_note: str
    updated_at: datetime = Field(default_factory=utc_now)


class GraphNode(BaseModel):
    model_config = ConfigDict(extra="forbid")

    node_id: str
    node_type: Literal["case", "device", "ip", "phone", "face_cluster", "doc_template"]
    label: str
    risk_score: float = Field(..., ge=0.0, le=1.0)
    cluster_id: Optional[str] = None
    suspicious: bool = False
    metadata: dict[str, Any] = Field(default_factory=dict)


class GraphEdge(BaseModel):
    model_config = ConfigDict(extra="forbid")

    source: str
    target: str
    edge_type: str
    weight: float = Field(default=1.0, ge=0.0)
    metadata: dict[str, Any] = Field(default_factory=dict)


class GraphResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    nodes: list[GraphNode]
    edges: list[GraphEdge]
    suspicious_clusters: list[dict[str, Any]] = Field(default_factory=list)
    total_cases: int = Field(..., ge=0)
    total_clusters: int = Field(..., ge=0)


class BusinessAssumptions(BaseModel):
    model_config = ConfigDict(extra="forbid")

    monthly_applications: int = Field(default=50000, ge=1)
    avg_fraud_loss_inr: float = Field(default=45000.0, ge=0.0)
    manual_review_cost_inr: float = Field(default=180.0, ge=0.0)
    false_reject_lost_ltv_inr: float = Field(default=3200.0, ge=0.0)
    baseline_manual_review_rate: float = Field(default=0.28, ge=0.0, le=1.0)
    baseline_fraud_catch_rate: float = Field(default=0.62, ge=0.0, le=1.0)
    baseline_false_reject_rate: float = Field(default=0.06, ge=0.0, le=1.0)
    baseline_avg_decision_sec: float = Field(default=420.0, ge=0.0)
    is_illustrative: bool = True


class BusinessMetrics(BaseModel):
    model_config = ConfigDict(extra="forbid")

    assumptions: BusinessAssumptions
    baseline: dict[str, float]
    sentinel_system: dict[str, float]
    delta: dict[str, float]
    note: str = (
        "Illustrative pilot model using editable assumptions and observed eval/session metrics."
    )


class SegmentFairnessMetric(BaseModel):
    model_config = ConfigDict(extra="forbid")

    segment_axis: Literal["lighting", "device_class", "region"]
    segment_value: str
    sample_count: int = Field(..., ge=0)
    false_reject_rate: float = Field(..., ge=0.0, le=1.0)
    approval_rate: float = Field(..., ge=0.0, le=1.0)
    avg_p_fraud: float = Field(..., ge=0.0, le=1.0)
    alert: bool = False


class DriftAlert(BaseModel):
    model_config = ConfigDict(extra="forbid")

    alert_id: str
    alert_type: Literal["score_drift", "fraud_spike", "fairness_gap"]
    severity: Literal["info", "warning", "critical"]
    message: str
    metric_value: float
    threshold: float
    triggered_at: datetime = Field(default_factory=utc_now)


class FairnessDriftResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    segments: list[SegmentFairnessMetric]
    alerts: list[DriftAlert]
    current_mean_p_fraud: float = Field(..., ge=0.0, le=1.0)
    baseline_mean_p_fraud: float = Field(..., ge=0.0, le=1.0)
    recent_fraud_rate: float = Field(..., ge=0.0, le=1.0)
    checked_at: datetime = Field(default_factory=utc_now)


class WebhookConfig(BaseModel):
    model_config = ConfigDict(extra="forbid")

    webhook_id: str
    url: str = Field(..., min_length=1)
    events: list[str] = Field(default_factory=list)
    enabled: bool = True
    secret_masked: Optional[str] = None
    created_at: datetime = Field(default_factory=utc_now)


class RetentionConfig(BaseModel):
    model_config = ConfigDict(extra="forbid")

    raw_pii_retention_days: int = Field(default=30, ge=1)
    audit_log_retention_days: int = Field(default=365, ge=1)
    mask_pii_in_ui: bool = True
    mask_pii_in_logs: bool = True
    updated_by: str = "system"
    updated_at: datetime = Field(default_factory=utc_now)


class SystemStatus(BaseModel):
    model_config = ConfigDict(extra="forbid")

    status: Literal["ok", "degraded"]
    detector_mode: DetectorMode
    models_loaded: dict[str, bool] = Field(default_factory=dict)
    active_model_version: str
    active_policies: dict[str, str] = Field(default_factory=dict)
    shadow_mode_enabled: bool = False
    total_cases: int = Field(..., ge=0)
    pending_cases: int = Field(..., ge=0)
    avg_latency_ms: float = Field(..., ge=0.0)
    pii_masking_enabled: bool = True
    synthetic_data_notice: str = (
        "Synthetic pilot prototype — no real PII or regulatory certification."
    )


class DemoScenario(BaseModel):
    model_config = ConfigDict(extra="forbid")

    scenario_id: str
    title: str
    description: str
    product_type: ProductType
    expected_risk_band: Literal["low", "medium", "high"]
    highlights: list[str] = Field(default_factory=list)


class PolicySimulationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    product_type: ProductType
    thresholds: PolicyThresholds
    cost_weights: ProductCostMatrix


class PolicySimulationResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    fraud_caught_rate: float = Field(..., ge=0.0, le=1.0)
    false_reject_rate: float = Field(..., ge=0.0, le=1.0)
    manual_review_rate: float = Field(..., ge=0.0, le=1.0)
    expected_net_cost: float
    evaluated_count: int = Field(..., ge=0)


class PolicyUpdateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    product_type: ProductType
    thresholds: PolicyThresholds
    cost_weights: ProductCostMatrix
    rules: list[PolicyRule] = Field(default_factory=list)
    shadow_mode: bool = False
    created_by: str = Field(..., min_length=1)
    notes: Optional[str] = None


class PolicyApprovalRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    approved_by: str = Field(..., min_length=1)
    decision: Literal["approve", "reject"]
    notes: str = ""


class AuditLogEntry(BaseModel):
    model_config = ConfigDict(extra="forbid")

    log_id: str
    timestamp: datetime = Field(default_factory=utc_now)
    event_type: str
    actor_id: str
    actor_role: str
    entity_type: str
    entity_id: str
    payload_hash: str
    summary: str
    details: dict[str, Any] = Field(default_factory=dict)
