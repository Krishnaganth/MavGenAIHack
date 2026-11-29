export type DetectorMode = 'pretrained+heuristic' | 'heuristic_only' | 'mock_disabled';

export type DetectorCategory =
  | 'liveness'
  | 'document'
  | 'cross_check'
  | 'device_network'
  | 'behavioral';

export type ProductType = 'savings_account' | 'loan' | 'wallet';

export type DecisionAction =
  | 'approve'
  | 're-capture'
  | 'live_agent_call'
  | 'human_review'
  | 'reject';

export type CaseStatus =
  | 'open'
  | 'pending_checker'
  | 'approved'
  | 'rejected'
  | 're_capture'
  | 'resolved';

export type CasePriority = 'low' | 'medium' | 'high' | 'critical';

export type PolicyStatus = 'active' | 'pending_approval' | 'archived';

export type AttributionDirection = 'risk_increasing' | 'risk_decreasing' | 'neutral';

export type UserRole =
  | 'applicant'
  | 'kyc_analyst'
  | 'fraud_risk_manager'
  | 'compliance_auditor'
  | 'model_risk';

export type NavTab =
  | 'onboarding'
  | 'analyst_queue'
  | 'graph'
  | 'redteam'
  | 'policy'
  | 'learning'
  | 'governance';

export interface SignalResult {
  detector_name: string;
  category: DetectorCategory;
  score: number;
  confidence: number;
  reasons: string[];
  details: Record<string, unknown>;
  detector_mode: DetectorMode;
  latency_ms: number;
  artifacts: Record<string, string>;
}

export interface FeatureVector {
  session_id: string;
  product_type: ProductType;
  liveness_score: number;
  deepfake_prob: number;
  replay_score: number;
  blink_detected: boolean;
  sharpness_score: number;
  moire_score: number;
  frame_consistency: number;
  doc_tamper_score: number;
  exif_anomaly_score: number;
  ocr_layout_score: number;
  id_format_valid: boolean;
  ai_generated_doc_score: number;
  face_similarity: number;
  name_match_score: number;
  dob_match: boolean;
  id_num_match: boolean;
  device_velocity_1h: number;
  ip_velocity_24h: number;
  phone_velocity_7d: number;
  shared_entity_count: number;
  ring_cluster_size: number;
  propagated_neighbor_risk: number;
  lighting_segment: string;
  device_class: string;
  region: string;
  missing_signal_count: number;
  raw_signals: SignalResult[];
}

export interface SignalAttribution {
  signal_group: string;
  feature_name: string;
  shapley_value: number;
  direction: AttributionDirection;
  explanation: string;
}

export interface Decision {
  decision_id: string;
  session_id: string;
  case_id: string;
  p_fraud: number;
  uncertainty: number;
  calibrated_score: number;
  action: DecisionAction;
  guardrail_triggered: string[];
  next_best_step: string;
  attributions: SignalAttribution[];
  rationale: string;
  llm_narrative?: string | null;
  model_version: string;
  policy_version: string;
  detector_mode: DetectorMode;
  shadow_would_have_done?: DecisionAction | null;
  latency_ms: number;
  timestamp: string;
}

export interface CaseRecord {
  case_id: string;
  session_id: string;
  created_at: string;
  product_type: ProductType;
  status: CaseStatus;
  priority: CasePriority;
  sla_deadline: string;
  assigned_to?: string | null;
  applicant_masked: Record<string, unknown>;
  applicant_raw_ref?: string | null;
  form_data: Record<string, unknown>;
  discrepancies: string[];
  decision: Decision;
  linked_case_ids: string[];
  cluster_id?: string | null;
  maker_action?: string | null;
  maker_by?: string | null;
  checker_action?: string | null;
  checker_by?: string | null;
  override_recorded: boolean;
  ground_truth_label?: number | null;
  artifacts: Record<string, unknown>;
}

export interface ChallengePrompt {
  challenge_id: string;
  challenge_type: 'blink' | 'head_turn' | 'spoken_phrase' | 'read_digits' | 'hold_pose';
  prompt_text: string;
  expected_answer?: string | null;
  deterministic_token?: string | null;
  expires_at: string;
}

export interface SessionSubmitRequest {
  session_id?: string;
  product_type: ProductType;
  applicant_name: string;
  dob: string;
  id_type: 'pan' | 'aadhaar' | 'passport';
  id_number: string;
  phone: string;
  email?: string;
  address?: string;
  device_id: string;
  ip_address: string;
  user_agent?: string;
  lighting_segment?: string;
  device_class?: string;
  region?: string;
  challenge_id?: string;
  challenge_response?: string;
  deterministic_test_mode: boolean;
  selfie_b64?: string;
  video_frames_b64?: string[];
  id_image_b64?: string;
  shadow_mode?: boolean;
}

export interface SessionSubmitResponse {
  session_id: string;
  case_id: string;
  decision: Decision;
  feature_vector: FeatureVector;
  signal_results: SignalResult[];
  discrepancies: string[];
  case_status: CaseStatus;
  linked_case_ids: string[];
  cluster_id?: string | null;
  synthetic_disclaimer: string;
}

export interface FeedbackRequest {
  analyst_id: string;
  action: 'approve' | 'reject' | 're_capture' | 'escalate';
  ground_truth_label?: number | null;
  reason: string;
  override_agent: boolean;
}

export interface MakerCheckerRequest {
  actor_id: string;
  role: 'maker' | 'checker';
  decision: 'confirm' | 'return' | 'reject';
  notes: string;
}

export interface CaseActionResponse {
  case: CaseRecord;
  message: string;
  requires_checker: boolean;
  propagated_case_ids: string[];
}

export interface CaseListResponse {
  cases: CaseRecord[];
  total: number;
  pii_masked: boolean;
}

export interface SystemStatus {
  status: 'ok' | 'degraded';
  detector_mode: DetectorMode;
  heuristic_mode?: boolean;
  models_loaded: Record<string, boolean>;
  active_model_version: string;
  active_policies: Record<string, string>;
  shadow_mode_enabled: boolean;
  total_cases: number;
  pending_cases: number;
  avg_latency_ms: number;
  pii_masking_enabled: boolean;
  synthetic_data_notice: string;
}

export interface DemoScenario {
  scenario_id: string;
  title: string;
  description: string;
  product_type: ProductType;
  expected_risk_band: 'low' | 'medium' | 'high';
  highlights: string[];
}

/* ---------------- Phase 3 & 4 Contracts ---------------- */

export type GraphNodeType =
  | 'case'
  | 'device'
  | 'ip'
  | 'phone'
  | 'face_cluster'
  | 'doc_template';

export interface GraphNode {
  node_id: string;
  node_type: GraphNodeType;
  label: string;
  risk_score: number;
  cluster_id?: string | null;
  suspicious: boolean;
  metadata: Record<string, unknown>;
}

export interface GraphEdge {
  source: string;
  target: string;
  edge_type: string;
  weight: number;
  metadata: Record<string, unknown>;
}

export interface GraphClusterSummary {
  cluster_id: string;
  size?: number;
  case_count?: number;
  avg_risk?: number;
  max_risk?: number;
  shared_entities?: string[];
  [key: string]: unknown;
}

export interface GraphResponse {
  nodes: GraphNode[];
  edges: GraphEdge[];
  suspicious_clusters: GraphClusterSummary[];
  total_cases: number;
  total_clusters: number;
}

export interface GraphNodeDetailResponse {
  node: GraphNode;
  neighbors: GraphNode[];
  linked_cases: Array<Record<string, unknown>>;
  cluster_summary?: Record<string, unknown> | null;
  edges?: GraphEdge[];
  [key: string]: unknown;
}

export interface EvalMetricsSnapshot {
  model_version: string;
  auc: number;
  precision: number;
  recall: number;
  false_reject_rate: number;
  accuracy: number;
  eval_sample_count: number;
  evaluated_at: string;
}

export interface ShiftedCaseProof {
  case_id?: string;
  before_p_fraud?: number;
  after_p_fraud?: number;
  before_action?: string;
  after_action?: string;
  reason?: string;
  [key: string]: unknown;
}

export interface LearningMetrics {
  current_model_version: string;
  champion_auc: number;
  previous_auc: number;
  before_metrics: EvalMetricsSnapshot;
  after_metrics: EvalMetricsSnapshot;
  total_feedback_count: number;
  override_count: number;
  last_retrain_at?: string | null;
  champion_promoted: boolean;
  history: EvalMetricsSnapshot[];
  example_shifted_case?: ShiftedCaseProof | null;
}

export interface RetrainResponse {
  promoted: boolean;
  candidate_version: string;
  champion_version: string;
  candidate_metrics: EvalMetricsSnapshot;
  champion_metrics: EvalMetricsSnapshot;
  reason: string;
  shifted_cases: ShiftedCaseProof[];
}

export interface PolicyRule {
  rule_id: string;
  name: string;
  description: string;
  feature: string;
  operator: 'gt' | 'gte' | 'lt' | 'lte' | 'eq' | 'neq';
  threshold: number;
  action: DecisionAction;
  enabled: boolean;
}

export interface ProductCostMatrix {
  missed_fraud: number;
  false_reject: number;
  manual_review: number;
  recapture: number;
  live_agent_call: number;
}

export interface PolicyThresholds {
  approve_below: number;
  recapture_below: number;
  live_agent_below: number;
  human_review_below: number;
  uncertainty_escalation_threshold: number;
}

export interface Policy {
  version: string;
  product_type: ProductType;
  thresholds: PolicyThresholds;
  cost_weights: ProductCostMatrix;
  rules: PolicyRule[];
  status: PolicyStatus;
  shadow_mode: boolean;
  extension_notes?: string | null;
  created_by: string;
  approved_by?: string | null;
  created_at: string;
  approved_at?: string | null;
}

export interface PolicySimulationRequest {
  product_type: ProductType;
  thresholds: PolicyThresholds;
  cost_weights: ProductCostMatrix;
}

export interface PolicySimulationResponse {
  fraud_caught_rate: number;
  false_reject_rate: number;
  manual_review_rate: number;
  expected_net_cost: number;
  evaluated_count: number;
}

export interface PolicyUpdateRequest {
  product_type: ProductType;
  thresholds: PolicyThresholds;
  cost_weights: ProductCostMatrix;
  rules: PolicyRule[];
  shadow_mode: boolean;
  created_by: string;
  notes?: string | null;
}

export interface PolicyApprovalRequest {
  approved_by: string;
  decision: 'approve' | 'reject';
  notes: string;
}

export interface BusinessAssumptions {
  monthly_applications: number;
  avg_fraud_loss_inr: number;
  manual_review_cost_inr: number;
  false_reject_lost_ltv_inr: number;
  baseline_manual_review_rate: number;
  baseline_fraud_catch_rate: number;
  baseline_false_reject_rate: number;
  baseline_avg_decision_sec: number;
  is_illustrative: boolean;
}

export interface BusinessMetrics {
  assumptions: BusinessAssumptions;
  baseline: Record<string, number>;
  sentinel_system: Record<string, number>;
  delta: Record<string, number>;
  note: string;
}

export interface ModelCard {
  model_name: string;
  model_version: string;
  purpose: string;
  architecture: string;
  training_data_summary: string;
  eval_metrics: EvalMetricsSnapshot;
  detector_mode: DetectorMode;
  known_limits: string[];
  failure_modes: string[];
  ethical_and_privacy_notes: string[];
  regulatory_context_note: string;
  updated_at: string;
}

export interface AuditLogEntry {
  log_id: string;
  timestamp: string;
  event_type: string;
  actor_id: string;
  actor_role: string;
  entity_type: string;
  entity_id: string;
  payload_hash: string;
  summary: string;
  details: Record<string, unknown>;
}

export interface SegmentFairnessMetric {
  segment_axis: 'lighting' | 'device_class' | 'region';
  segment_value: string;
  sample_count: number;
  false_reject_rate: number;
  approval_rate: number;
  avg_p_fraud: number;
  alert: boolean;
}

export interface DriftAlert {
  alert_id: string;
  alert_type: 'score_drift' | 'fraud_spike' | 'fairness_gap';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  metric_value: number;
  threshold: number;
  triggered_at: string;
}

export interface FairnessDriftResponse {
  segments: SegmentFairnessMetric[];
  alerts: DriftAlert[];
  current_mean_p_fraud: number;
  baseline_mean_p_fraud: number;
  recent_fraud_rate: number;
  checked_at: string;
}

export interface WebhookConfig {
  webhook_id: string;
  url: string;
  events: string[];
  enabled: boolean;
  secret_masked?: string | null;
  created_at: string;
}

export interface RetentionConfig {
  raw_pii_retention_days: number;
  audit_log_retention_days: number;
  mask_pii_in_ui: boolean;
  mask_pii_in_logs: boolean;
  updated_by: string;
  updated_at: string;
}
