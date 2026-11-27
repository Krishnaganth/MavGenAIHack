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

export type AttributionDirection = 'risk_increasing' | 'risk_decreasing' | 'neutral';

export type UserRole =
  | 'applicant'
  | 'kyc_analyst'
  | 'fraud_risk_manager'
  | 'compliance_auditor'
  | 'model_risk';

export type NavTab = 'onboarding' | 'analyst_queue';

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
