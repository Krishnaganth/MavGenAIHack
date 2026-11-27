# SentinelKYC REST API Specification

Base URL: `http://127.0.0.1:8000`
OpenAPI docs: `/docs` (Swagger UI), `/openapi.json`
PII Policy: All responses mask applicant PII by default (`applicant_masked`) unless explicitly authorized in audit contexts per `RetentionConfig`. All data is labeled synthetic.

---

## 1. System & Health

### `GET /api/health`
- **Purpose**: Liveness probe for `run.py` startup and automated checks.
- **Response (`200`)**: `{"status": "ok", "detector_mode": "pretrained+heuristic" | "heuristic_only", "version": "..."}`

### `GET /api/system/status`
- **Purpose**: Runtime operational telemetry (loaded ONNX models, heuristic fallback flag, active model & policy versions, shadow mode, case counts, average latency).
- **Response (`200`)**: `SystemStatus`

---

## 2. Challenge Agent & Onboarding Sessions

### `GET /api/challenge/next`
- **Query params**:
  - `deterministic: bool = false` (when `true`, returns a deterministic challenge token/prompt for Playwright E2E)
- **Response (`200`)**: `ChallengePrompt`

### `POST /api/sessions`
- **Purpose**: Screen a live onboarding / KYC session (supports JSON `SessionSubmitRequest` or multipart form upload variant `/api/sessions/upload` for raw files).
- **Body**: `SessionSubmitRequest`
- **Response (`200`)**: `SessionSubmitResponse`
  - Executes R1 (liveness/deepfake), R2 (document forensics/OCR/ID-format/face-match), R3 (velocity/graph link analysis), R4 (guardrails, calibrated fusion, exact Shapley, cost-aware policy action).
  - Persists session, case, signals, graph edges, and immutable audit log entry.
  - Note: Borderline liveness routes to `re-capture` or `live_agent_call` instead of hard `reject`.

### `POST /api/sessions/upload`
- **Purpose**: Multipart form-data alternative for Red-Team / file upload flows (`selfie`, `id_image`, `video_frames`, plus JSON/form fields).
- **Response (`200`)**: `SessionSubmitResponse`

---

## 3. Guided Demo

### `GET /api/demo/scenarios`
- **Purpose**: List the 3 guided demo scenarios (genuine applicant; forged ID with mismatched details; deepfake on a shared device in a mule ring).
- **Response (`200`)**: `list[DemoScenario]`

### `POST /api/demo/run/{scenario_id}`
- **Purpose**: Execute the **real live pipeline** (never hardcoded scores) against the deterministic sample artifacts for `scenario_id`.
- **Response (`200`)**: `SessionSubmitResponse`

---

## 4. Analyst Queue, Feedback & Maker-Checker

### `GET /api/cases`
- **Query params**:
  - `status: Optional[CaseStatus]`
  - `priority: Optional[CasePriority]`
  - `product_type: Optional[ProductType]`
  - `cluster_id: Optional[str]`
  - `limit: int = 50`, `offset: int = 0`
- **Response (`200`)**: `CaseListResponse` (PII masked by default).

### `GET /api/cases/{case_id}`
- **Purpose**: Full case detail including masked applicant fields, form vs OCR discrepancies, signal breakdowns, ELA heatmap artifact, Shapley attributions, and linked cases.
- **Response (`200`)**: `Case` (`404` if not found).

### `POST /api/cases/{case_id}/feedback`
- **Purpose**: Record KYC analyst decision (`approve`, `reject`, `re_capture`, `escalate`), ground-truth label, override flag, and trigger immediate neighbor-risk propagation on linked graph cases (`>= 0.05` shift for ring peers).
- **Note on Maker-Checker**: Submitting `action == "reject"` places case in `CaseStatus.PENDING_CHECKER` (`requires_checker: true`) until confirmed by a second actor via `/api/cases/{case_id}/checker`.
- **Body**: `FeedbackRequest`
- **Response (`200`)**: `CaseActionResponse`

### `POST /api/cases/{case_id}/checker`
- **Purpose**: Second-approver confirmation/return for maker-checker controlled rejections.
- **Constraint**: `actor_id` must differ from `maker_by` (`400` if same actor attempts self-approval).
- **Body**: `MakerCheckerRequest`
- **Response (`200`)**: `CaseActionResponse`

---

## 5. Audit Reports

### `GET /api/reports/{case_id}.json`
- **Purpose**: Export complete structured `Report` JSON (masked inputs, signals, feature vector, Shapley attributions, escalation summary, audit trail, model/policy versions, detector mode, synthetic disclaimer).
- **Response (`200`)**: `Report` (`application/json`)

### `GET /api/reports/{case_id}.pdf`
- **Purpose**: Export `reportlab`-generated PDF audit report with masked PII, risk breakdown, rationale, versions, timestamps, and analyst escalation summary.
- **Response (`200`)**: Binary PDF (`application/pdf`, `Content-Disposition: attachment; filename="report_{case_id}.pdf"`)

---

## 6. Graph & Link Analysis

### `GET /api/graph`
- **Query params**:
  - `cluster_id: Optional[str]`
  - `suspicious_only: bool = false`
  - `limit_cases: int = 120`
- **Response (`200`)**: `GraphResponse` (nodes, edges, suspicious mule-ring clusters).

### `GET /api/graph/node/{node_id}`
- **Purpose**: Inspect a specific graph node (case, device, IP, phone, face_cluster, doc_template), its neighbors, cluster membership, and risk propagation details.
- **Response (`200`)**: `dict[str, Any]` (`node`, `neighbors`, `linked_cases`, `cluster_summary`).

---

## 7. Learning Loop & Champion/Challenger

### `GET /api/learning/metrics`
- **Purpose**: Return before/after AUC, precision, recall, false-reject rate, feedback/override counts, version history, and an example case whose score/action shifted after analyst feedback.
- **Response (`200`)**: `LearningMetrics`

### `POST /api/learning/retrain`
- **Purpose**: Retrain fusion + calibration model using recorded feedback/labels, evaluate candidate vs active champion on held-out eval split, and promote only if candidate beats champion.
- **Response (`200`)**: `RetrainResponse`

---

## 8. Product-Aware Policy Console

### `GET /api/policies`
- **Purpose**: List active, pending-approval, and archived policies across `savings_account`, `loan`, and `wallet`.
- **Response (`200`)**: `list[Policy]`

### `POST /api/policies`
- **Purpose**: Propose a new policy version (`status = pending_approval`, requires maker-checker approval before activation).
- **Body**: `PolicyUpdateRequest`
- **Response (`201`)**: `Policy`

### `POST /api/policies/{version}/approve`
- **Purpose**: Second-approver confirmation for a pending policy version (`approved_by != created_by`). Activates the new version and archives the prior active version for that product.
- **Body**: `PolicyApprovalRequest`
- **Response (`200`)**: `Policy`

### `POST /api/policies/simulate`
- **Purpose**: Live trade-off simulator evaluating proposed thresholds and cost weights over the labeled eval dataset (fraud caught vs false-reject rate vs manual review rate vs expected net cost).
- **Body**: `PolicySimulationRequest`
- **Response (`200`)**: `PolicySimulationResponse`

---

## 9. Business Dashboard & Governance

### `GET /api/business/metrics`
- **Purpose**: Return baseline vs SentinelKYC KPIs using current editable `BusinessAssumptions`.
- **Response (`200`)**: `BusinessMetrics`

### `PUT /api/business/assumptions`
- **Purpose**: Update illustrative business assumptions and recompute `BusinessMetrics`.
- **Body**: `BusinessAssumptions`
- **Response (`200`)**: `BusinessMetrics`

### `GET /api/governance/model-card`
- **Purpose**: Return `ModelCard` (purpose, data, eval metrics, detector mode, known limits, failure modes, regulatory context note).
- **Response (`200`)**: `ModelCard`

### `GET /api/governance/audit-log`
- **Query params**: `limit: int = 100`, `entity_id: Optional[str] = None`
- **Response (`200`)**: `list[AuditLogEntry]`

### `GET /api/governance/fairness-drift`
- **Purpose**: Segment false-reject rates (`lighting`, `device_class`, `region`), score drift, and fraud-spike alerts.
- **Response (`200`)**: `FairnessDriftResponse`

---

## 10. Webhooks & Privacy Retention

### `GET /api/webhooks`
- **Response (`200`)**: `list[WebhookConfig]`

### `POST /api/webhooks`
- **Body**: `WebhookConfig` (or creation payload)
- **Response (`201`)**: `WebhookConfig`

### `DELETE /api/webhooks/{webhook_id}`
- **Response (`200`)**: `{"deleted": true, "webhook_id": "..."}`

### `GET /api/governance/retention`
- **Response (`200`)**: `RetentionConfig`

### `PUT /api/governance/retention`
- **Body**: `RetentionConfig`
- **Response (`200`)**: `RetentionConfig`
