# SentinelKYC — Agentic Deepfake, Synthetic Identity & Mule-Ring Defense

> **SYNTHETIC PILOT PROTOTYPE — MOCK IDS ONLY:** All sample identities, documents, liveness sequences, and 500 seeded applications are strictly synthetic pilot data. Zero real customer PII is stored or processed, and this prototype is not production- or regulatory-certified.

SentinelKYC is an offline-first, CPU-only BFSI digital onboarding defense platform built with **FastAPI**, **SQLite (WAL)**, **ONNX Runtime + OpenCV**, **NetworkX**, **scikit-learn**, **ReportLab**, and a **React + TypeScript (Vite)** command center.

---

## 1. System Architecture

```mermaid
flowchart TB
    UI["React + Vite Command Center (7 Tabs)\nui/dist served by FastAPI"] --> API["FastAPI REST API\n/api/* & OpenAPI /docs"]
    API --> ORCH["SessionOrchestrator (R1 -> R4)\napp/decision/orchestrator.py"]

    subgraph R1_R2["R1 & R2: Multimodal Detectors (app/detectors)"]
        LIV["LivenessDetector\nYuNet + MiniFASNetV2 ONNX\nBlink, Moire, Glare, Sharpness"]
        DOC["DocumentForensicsDetector\nELA Heatmap, EXIF, RapidOCR\nPAN/Verhoeff Aadhaar, Fuzzy Cross-Check"]
        FM["FaceMatchDetector\nMobileFaceNet w600k_mbf.onnx\nLBP+HOG Fallback"]
    end

    subgraph R3["R3: Velocity & Graph Intelligence (app/graph)"]
        VEL["Velocity Rules\n1h Device / 24h IP / 7d Phone"]
        GRAPH["LinkAnalyzer (NetworkX)\nLouvain Communities & 3-Iter\nDamped Risk Propagation (alpha=0.5)"]
    end

    subgraph R4["R4: Calibrated Decision & Governance (app/decision)"]
        FUS["FusionModel (fusion_v1.0)\nLR + HistGBM Soft-Vote + 5-Fold Sigmoid\n5-Bootstrap Uncertainty + Bayesian Log-Odds"]
        GR["Deterministic Guardrails\nGR-UNREADABLE, GR-ID-FORMAT,\nGR-CROSS-CHECK, GR-MULE-RING"]
        SHAP["Exact 2^7 Coalition Shapley\nPer-Signal Attributions"]
        POL["Product-Aware Cost Policy\nsavings_account / loan / wallet"]
    end

    ORCH --> R1_R2
    ORCH --> R3
    R1_R2 --> FUS
    R3 --> FUS
    FUS --> GR --> POL
    FUS --> SHAP

    ORCH --> DB[("SQLite (WAL)\nCases, Signals, Graph, Policies,\nModel Registry, Hash-Chained Audit Log")]
    DB --> LEARN["Active Learning & Retrainer\napp/learning/retrainer.py\nChampion/Challenger Gate"]
    DB --> REP["Audit Report Exporter\nJSON & ReportLab PDF (PII Masked)"]
```

---

## 2. Quickstart

### Prerequisites
- Python 3.10+ (verified in `.venv` with Python `3.10.7`)
- Node.js / npm (only required if rebuilding `ui/dist`; `ui/dist` is pre-built)

### Setup & Launch

1. **Create virtual environment & install dependencies**
   ```powershell
   python -m venv .venv
   .venv\Scripts\python.exe -m pip install -r requirements.txt
   ```

2. **One-time offline ONNX model download** (downloads YuNet, MobileFaceNet `w600k_mbf.onnx`, and `minifasnet_v2.onnx` into `models/` and writes [models/manifest.json](file:///c:/Users/bipul/Downloads/MavGenAIHack/models/manifest.json))
   ```powershell
   .venv\Scripts\python.exe setup_models.py
   ```

3. **Start SentinelKYC unified server** (auto-seeds SQLite DB if empty, loads/trains champion fusion model, serves API + `/docs` + React SPA on `http://127.0.0.1:8000`)
   ```powershell
   .venv\Scripts\python.exe run.py
   ```
   Optional development mode with reload & Vite CORS (`:5173`):
   ```powershell
   .venv\Scripts\python.exe run.py --dev
   ```

4. **Run automated test suites & load benchmark**
   ```powershell
   # Unit & API integration suites
   .venv\Scripts\python.exe -m pytest tests/unit/ -v

   # Headless Chromium Playwright E2E suites (1440x900 & 1920x1080)
   .venv\Scripts\python.exe -m pytest tests/e2e/ -v

   # Concurrent load & latency benchmark
   .venv\Scripts\python.exe tests/load_test.py
   ```

---

## 3. REST API Overview

Full OpenAPI interactive docs are served at `http://127.0.0.1:8000/docs` ([REST_API_SPEC.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/contracts/REST_API_SPEC.md)).

| Domain | Endpoints | Purpose |
| :--- | :--- | :--- |
| **System & Challenge** | `GET /api/health`, `GET /api/system/status`, `GET /api/challenge/next` | Liveness probe, model/policy/detector telemetry, dynamic or deterministic (`?deterministic=true`) liveness challenges. |
| **Session Screening** | `POST /api/sessions`, `POST /api/sessions/upload` | Executes live R1–R4 pipeline (JSON or multipart upload), persists case/signals/graph/audit log, supports `shadow_mode=True`. |
| **Guided Demos** | `GET /api/demo/scenarios`, `POST /api/demo/run/{scenario_id}` | Runs live pipeline on `demo_genuine`, `demo_forged_id`, and `demo_mule_ring` fixture artifacts. |
| **Analyst Queue & Maker-Checker** | `GET /api/cases`, `GET /api/cases/{case_id}`, `POST /api/cases/{case_id}/feedback`, `POST /api/cases/{case_id}/checker` | Priority/SLA-sorted triage queue, role-gated PII reveal (`X-User-Role`), neighbor risk propagation (`>= 0.05` shift), and two-person maker-checker confirmation. |
| **Audit Reports** | `GET /api/reports/{case_id}.json`, `GET /api/reports/{case_id}.pdf` | Exports PII-masked structured JSON (`Report`) and ReportLab compliance PDF (`application/pdf`). |
| **Entity Link Graph** | `GET /api/graph`, `GET /api/graph/node/{node_id}` | Returns masked nodes, edges, and suspicious mule-ring clusters (`?suspicious_only=true`, `?cluster_id=...`), plus node/neighbor inspection. |
| **Active Learning** | `GET /api/learning/metrics`, `POST /api/learning/retrain` | Returns champion vs challenger metrics, feedback counts, `example_shifted_case`, and triggers held-out-gated retraining. |
| **Policy Console** | `GET /api/policies`, `POST /api/policies`, `POST /api/policies/{version}/approve`, `POST /api/policies/simulate` | Lists product profiles (`savings_account`, `loan`, `wallet`), runs live trade-off simulations, and enforces maker-checker policy approval. |
| **Governance, ROI & Privacy** | `GET /api/business/metrics`, `PUT /api/business/assumptions`, `GET /api/governance/model-card`, `GET /api/governance/audit-log`, `GET /api/governance/fairness-drift`, `GET/POST/DELETE /api/webhooks`, `GET/PUT /api/governance/retention` | Illustrative ROI calculator, Model Card, PII-redacted hash-chained audit log, segment fairness/drift alerts, webhook registry, and DPDP retention config. |

---

## 4. Capabilities Checklist

- **R1 Liveness & Anti-Spoof:** Face detection (YuNet), anti-spoof scoring (MiniFASNetV2), moire/glare/blur/blink/frame-consistency heuristics, and interactive Challenge Agent.
- **R2 Document Forensics & Cross-Check:** ELA tamper heatmap generation, EXIF anomaly detection, RapidOCR extraction, PAN regex & Aadhaar Verhoeff checksum validation, fuzzy form-vs-OCR mismatch checks, and MobileFaceNet face matching.
- **R3 Velocity & Mule-Ring Graph:** `1h` device / `24h` IP / `7d` phone velocity rules + NetworkX entity graph across devices, IPs, `/24` subnets, phones, face clusters, and document templates with Louvain clustering and damped risk propagation.
- **R4 Calibrated Fusion, Shapley & Policy:** Hybrid LR + HistGBM soft-voting ensemble (`fusion_v1.0`, held-out ROC-AUC `0.9963`, FRR `0.0192`, Accuracy `0.9688` on `192` synthetic held-out samples), 5-bootstrap uncertainty, exact $2^7$ Coalition Shapley explanations, deterministic guardrails, and cost-aware 5-action routing (`approve`, `re-capture`, `live_agent_call`, `human_review`, `reject`).
- **Closed-Loop Active Learning & Persistence:** Analyst feedback updates linked ring peers (`>= 0.05` `p_fraud` shift) and persists across `create_app()` / SQLite restarts; Champion/Challenger gate promotes only on improved held-out metrics.
- **Enterprise Governance & UI:** 7-tab dark telemetry workspace (`Onboarding & Live Screening`, `Analyst Triage`, `Entity Link Graph`, `Red-Team Lab`, `Policy Simulator`, `Learning & Drift`, `Governance & ROI`), fail-closed PII masking by default, two-person Maker-Checker controls, SHA-256 hash-chained immutable `audit_log`, Shadow Mode counterfactual logging, Fairness & Drift alerts (`lighting`, `device_class`, `region`), Outbound Webhooks, and PDF/JSON compliance reports.

---

## 5. Offline / Heuristic Fallback & Synthetic Data Notices

- **Honest Heuristic Fallback Notice:** Runtime detectors make zero external network calls. If ONNX model files in `models/` are missing or `SENTINEL_DISABLE_ORT=1` is set, SentinelKYC cleanly falls back to `detector_mode: heuristic_only` and displays an amber **"Heuristic Mode"** warning banner in the UI header, API telemetry (`/api/system/status`), and exported PDF/JSON reports.
- **Demo Role Switcher Notice:** The UI role selector (`Applicant`, `KYC Analyst`, `Fraud Risk Manager`, `Compliance Auditor`, `Model Risk`) is labeled **Demo Role Switcher (No Authentication)** and uses the `X-User-Role` header for prototype workflow demonstration.
- **Synthetic Data Disclaimer:** All evaluation datasets in [data/samples/](file:///c:/Users/bipul/Downloads/MavGenAIHack/data/samples) (mirrored in [tests/fixtures/](file:///c:/Users/bipul/Downloads/MavGenAIHack/tests/fixtures)) — `40+40` liveness sequences, `30+30` ID documents, `500` synthetic applications with `6` planted mule-ring clusters, and `3` guided demo scenarios — are synthetically generated mock records.

---

## 6. Verification & Observed Benchmark Results

All suites below were executed using `.venv\Scripts\python.exe` against isolated temporary SQLite databases (`SENTINEL_DB_PATH`):

- **Existing Core & Phase 2 Unit/API Suite (`tests/unit/` excluding new Phase 3/4 file):** `32 passed` (`test_contracts.py`, `test_data_and_graph.py`, `test_detectors.py`, `test_decision_and_policy.py`, `test_api_phase2.py`).
- **Phase 3 & 4 API + Playwright E2E Combined Run:** `9 passed in 355.08s`:
  - [tests/unit/test_api_phase3_4.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/tests/unit/test_api_phase3_4.py): `5 passed` (PDF report & PII masking, Entity Link Graph & 404, active learning neighbor propagation & restart persistence + retrain, policy simulation & maker-checker, business/model-card/audit-log/fairness-drift/webhooks/retention/shadow mode).
  - [tests/e2e/test_phase2_playwright.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/tests/e2e/test_phase2_playwright.py): `2 passed` (`1440x900` and `1920x1080`).
  - [tests/e2e/test_full_platform_playwright.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/tests/e2e/test_full_platform_playwright.py): `2 passed` (`1440x900` and `1920x1080`, all 7 tabs & 5 role switches, zero console/page/5xx errors, zero horizontal overflow).
- **Concurrency & Latency Benchmark ([tests/load_test.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/tests/load_test.py)):** Executed against an isolated live `uvicorn` server (`workers=4`, `requests_per_endpoint=12`, `wall=19.99s`):

| Endpoint | Requests | Errors | Throughput (RPS) | p50 (ms) | p95 (ms) | Mean (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `GET /api/health` | 12 | 0 | 112.35 | 27.76 | 44.18 | 30.00 |
| `GET /api/cases` | 12 | 0 | 85.37 | 40.98 | 61.89 | 42.39 |
| `GET /api/graph` | 12 | 0 | 12.18 | 312.02 | 359.76 | 293.92 |
| `POST /api/sessions` | 12 | 0 | 0.64 | 5684.41 | 7107.47 | 5476.59 |
| **Overall** | **48** | **0** | **2.40** | **107.46** | **6724.76** | **1460.72** |

---

## 7. Related Documentation

- [EXECUTIVE_SUMMARY.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/EXECUTIVE_SUMMARY.md) — Enterprise architecture overview, held-out champion metrics, ROI framing, and RBI V-CIP / DPDP alignment.
- [PRODUCTION_ROADMAP.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/PRODUCTION_ROADMAP.md) — Pilot-to-production roadmap (Triton GPU, KMS/HSM vault, Neo4j + Kafka, SOC2/RBI V-CIP certification, continuous MLOps).
- [REST_API_SPEC.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/contracts/REST_API_SPEC.md) — Endpoint contracts and payload specifications.
