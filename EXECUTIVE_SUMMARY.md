# SentinelKYC — Executive Summary

> **Disclaimer:** SentinelKYC is a **synthetic pilot prototype** using mock identities and synthetic evaluation signals. It contains zero real customer PII and is not production- or regulatory-certified. Business ROI projections use editable, illustrative assumptions.

---

## 1. Problem Statement & BFSI Imperative

Digital onboarding across banking, lending, and wallet products faces a converging threat landscape:

1. **Presentation & Generative Attacks:** Screen-replay attacks, printed spoofs, and synthetic face swaps targeting remote Video KYC (V-CIP) flows.
2. **Forged & Tampered Identity Documents:** Spliced portraits, AI-generated ID templates, forged metadata, and form-vs-OCR identity mismatches.
3. **Coordinated Mule Rings:** Fraud syndicates reusing devices, IP subnets, phones, or document templates across dozens of seemingly independent applications.
4. **Legitimate Applicant Friction:** Overly aggressive binary thresholds falsely reject genuine users experiencing low lighting or budget-device camera blur, eroding conversion and customer lifetime value (LTV).

SentinelKYC addresses all four challenges in a single, offline-capable, CPU-only agentic defense platform that pairs calibrated multimodal AI with deterministic BFSI guardrails, exact game-theoretic explainability, and two-person maker-checker governance.

---

## 2. Agentic Multi-Layer Architecture (R1–R4 + Closed-Loop Governance)

| Layer | Module | Core Capabilities |
| :--- | :--- | :--- |
| **R1: Liveness & Anti-Spoof** | [liveness.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/detectors/liveness.py) | YuNet face localization + MiniFASNetV2 ONNX anti-spoofing + blink/motion, moire/glare, sharpness, and frame-consistency heuristics, integrated with an interactive Challenge Agent (`/api/challenge/next`). |
| **R2: Document Forensics & Face Match** | [document.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/detectors/document.py), [face_match.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/detectors/face_match.py) | Error Level Analysis (ELA) tamper heatmaps, EXIF software anomaly checks, RapidOCR layout extraction, PAN regex & Aadhaar Verhoeff checksum validation, fuzzy form-vs-OCR cross-checking, and MobileFaceNet (`w600k_mbf.onnx`) ID-to-selfie embedding similarity. |
| **R3: Velocity & Mule-Ring Graph** | [velocity.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/graph/velocity.py), [link_analysis.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/graph/link_analysis.py) | Sliding-window velocity counters (`1h` device, `24h` IP, `7d` phone) and NetworkX multi-entity linking across device, IP, `/24` subnet, phone, face cluster, and document template with Louvain community detection and 3-iteration damped neighbor-risk propagation (`alpha = 0.5`). |
| **R4: Calibrated Fusion, Guardrails & Policy** | [fusion.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/decision/fusion.py), [guardrails.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/decision/guardrails.py), [attribution.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/decision/attribution.py), [policy.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/decision/policy.py) | Hybrid `LogisticRegression` + `HistGradientBoostingClassifier` soft-voting ensemble calibrated via 5-fold sigmoid `CalibratedClassifierCV`, 5-bootstrap epistemic uncertainty estimation, Bayesian log-odds graph contagion updates, exact $2^7$ Coalition Shapley attributions, and product-aware expected-cost routing across 5 actions (`approve`, `re-capture`, `live_agent_call`, `human_review`, `reject`). |
| **Active Learning & Maker-Checker** | [retrainer.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/learning/retrainer.py), [routes_cases.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/api/routes_cases.py), [routes_policies.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/api/routes_policies.py) | Analyst feedback immediately propagates risk to linked mule-ring peers (`>= 0.05` `p_fraud` shift persisted across restarts), feeds Champion/Challenger retraining gated strictly on held-out metrics, and enforces segregation of duties (`approved_by != created_by` / `actor_id != maker_by`) on rejections and policy updates. |

---

## 3. Observed Held-Out Champion Model Metrics

Metrics observed directly from the trained champion artifact ([champion_v1.joblib](file:///c:/Users/bipul/Downloads/MavGenAIHack/models/learned/champion_v1.joblib), `model_version = fusion_v1.0`) evaluated on the strict held-out split (`192` samples; `672` training samples; `seed = 42`):

| Metric | Observed Value | Confusion Matrix Breakdown |
| :--- | :---: | :--- |
| **ROC-AUC** | **0.9963** | True Negatives (TN): `153` |
| **Precision** | **0.9167** (91.67%) | False Positives (FP): `3` |
| **Recall (Fraud Catch Rate)** | **0.9167** (91.67%) | False Negatives (FN): `3` |
| **False Reject Rate (FRR)** | **0.0192** (1.92%) | True Positives (TP): `33` |
| **Accuracy** | **0.9688** (96.88%) | Eval Sample Count: `192` |

> **Honest Scope Notice:** These metrics are measured on SentinelKYC's synthetic pilot datasets (`40+40` liveness sequences, `30+30` ID documents, `500` synthetic applications with `6` planted mule rings). Production deployment requires calibration and validation against real institutional onboarding distributions.

---

## 4. Illustrative Business ROI Framing

SentinelKYC includes an interactive **Business ROI Simulator** (`GET /api/business/metrics`, `PUT /api/business/assumptions`) defined in [routes_governance.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/api/routes_governance.py) and [schemas.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/contracts/schemas.py). Risk teams can adjust assumptions live (marked `is_illustrative = true`):

- **Default Monthly Volume:** `50,000` onboarding applications
- **Default Unit Economics:** `₹45,000` average fraud loss | `₹180` manual review cost | `₹3,200` false-reject lost LTV
- **Default Baseline Benchmarks:** `62%` fraud catch rate | `6.0%` false-reject rate | `28%` manual review rate | `420s` average decision time
- **Value Drivers:**
  1. **Higher Fraud Catch with Lower False Rejects:** Replaces blanket rejections on borderline captures with low-cost `re-capture` (`₹45` default weight) or targeted `live_agent_call` (`₹260` default weight).
  2. **Automated Straight-Through Processing (STP):** Routes clean sessions to instant `approve` while reserving analyst capacity for high-risk, high-uncertainty, and mule-ring cases.
  3. **Product-Specific Risk Appetite:** Maintains independent threshold and cost profiles for `savings_account`, `loan`, and `wallet` (with documented extension readiness for `telecom_sim`).

---

## 5. Regulatory & Privacy Alignment (RBI V-CIP & DPDP Act)

SentinelKYC embeds governance controls across API, storage, UI, and export layers:

- **RBI Master Direction on KYC (V-CIP) Alignment Principles:**
  - **Human Oversight & Dual Control:** High-impact automated rejections enter `pending_checker` and require a distinct second approver (`POST /api/cases/{case_id}/checker`); policy changes require distinct maker/checker confirmation (`POST /api/policies/{version}/approve`).
  - **Live V-CIP Escalation:** Borderline or high-uncertainty high-value sessions (such as `loan`) route to `live_agent_call`.
  - **Auditability & Reproducibility:** Every screening, override, policy change, and retrain event is written to an append-only, SQLite-trigger-protected, SHA-256 hash-chained `audit_log` ([repository.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/db/repository.py)), and exportable as structured JSON or ReportLab PDF ([pdf_report.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/reports/pdf_report.py)).
- **India DPDP Act Data-Minimization Safeguards:**
  - **Masking by Default:** Names, DOBs, PAN/Aadhaar numbers, phone numbers, IP addresses, and OCR text are masked across API responses, graph labels, structured server logs, UI tables, and exported reports ([pii.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/api/pii.py)).
  - **Fail-Closed Role Gating:** Raw PII reveal (`reveal_pii=true`) is blocked for `applicant` and unauthenticated/unknown roles; only authorized operational roles (`kyc_analyst`, `fraud_risk_manager`, `compliance_auditor`, `model_risk`) can unmask in triage workflows.
  - **Configurable Retention Policy:** `GET/PUT /api/governance/retention` manages `raw_pii_retention_days` (default `30`), `audit_log_retention_days` (default `365`), and UI/log masking flags.
  - **Fairness & Drift Telemetry:** `GET /api/governance/fairness-drift` tracks FRR disparity across `lighting`, `device_class`, and `region` alongside score-drift and fraud-spike alerts.
