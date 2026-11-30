# SentinelKYC — Autonomous Deepfake, Synthetic Identity & Mule-Ring Defense

SentinelKYC is an enterprise digital onboarding and identity defense platform built with **FastAPI**, **Dual-Engine SQLite (WAL) / PostgreSQL (Supabase)**, **Clerk RS256 SSO**, **ONNX Runtime + OpenCV** (with automatic local CPU heuristics fallback), **NetworkX**, **scikit-learn**, **ReportLab**, and a **React + TypeScript + Three.js** telemetry command center.

---

## 1. System Architecture

```mermaid
flowchart TB
    L3D["3D Telemetry Landing Page (Three.js + Clerk SSO)\nui/src/components/Landing3D.tsx"] --> UI["React + Vite Command Center (7 Tabs)\nui/dist served by FastAPI or Vercel"]
    UI --> AUTH["ClerkAuthMiddleware (Optional RS256 JWT)\napp/api/auth.py"]
    AUTH --> API["FastAPI REST API\n/api/* & OpenAPI /docs"]
    API --> ORCH["SessionOrchestrator (R1 -> R4)\napp/decision/orchestrator.py"]

    subgraph R1_R2["R1 & R2: Multimodal Detectors (app/detectors)"]
        LIV["LivenessDetector\nYuNet + MiniFASNetV2 ONNX\nBlink, Moire, Glare, Sharpness"]
        DOC["DocumentForensicsDetector\nELA Heatmap, EXIF, RapidOCR\nPAN/Verhoeff Aadhaar, Fuzzy Cross-Check"]
        FM["FaceMatchDetector\nMobileFaceNet w600k_mbf.onnx\nLBP+HOG / Pillow Fallback"]
    end

    subgraph R3["R3: Velocity & Graph Intelligence (app/graph)"]
        VEL["Velocity Rules\n1h Device / 24h IP / 7d Phone"]
        GRAPH["LinkAnalyzer (NetworkX)\nLouvain Communities & 3-Iter\nDamped Risk Propagation (alpha=0.5)"]
    end

    subgraph R4["R4: Calibrated Decision & Governance (app/decision)"]
        FUS["FusionModel (fusion_v1.0)\nLR + HistGBM Soft-Vote + 5-Fold Sigmoid\n5-Bootstrap Uncertainty + Bayesian Log-Odds"]
        GR["Deterministic Guardrails\nGR-UNREADABLE-CAPTURE, GR-ID-FORMAT,\nGR-CROSS-CHECK-MISMATCH, GR-MULE-RING"]
        SHAP["Exact 2^7 Coalition Shapley\nPer-Signal Attributions"]
        POL["Product-Aware Cost Policy\nsavings_account / loan / wallet"]
    end

    ORCH --> R1_R2
    ORCH --> R3
    R1_R2 --> FUS
    R3 --> FUS
    FUS --> GR --> POL
    FUS --> SHAP

    ORCH --> DB[("SQLite (WAL) / Supabase PostgreSQL\nCases, Signals, Graph, Policies,\nModel Registry, Hash-Chained Audit Log")]
    DB --> LEARN["Active Learning & Retrainer\napp/learning/retrainer.py\nChampion/Challenger Gate"]
    DB --> REP["Audit Report Exporter\nJSON & ReportLab PDF (PII Masked)"]
```

---

## 2. Quickstart (Local Zero-Config Mode)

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

3. **Start SentinelKYC unified server** (auto-seeds SQLite DB if empty, loads/trains champion fusion model, serves API + `/docs` + 3D Landing Page + React SPA on `http://127.0.0.1:8000`)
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

## 3. Cloud & Auth Setup (Vercel + Supabase Free Tier + Clerk Free Tier)

SentinelKYC ships ready for zero-cost cloud deployment while preserving identical API contracts and single-command local SQLite execution:

| Component | Purpose | Key Files |
| :--- | :--- | :--- |
| **Database (Supabase Free Tier)** | Managed PostgreSQL persistence (`cases`, `applications`, `graph_*`, `policies`, trigger-protected `audit_log`) with automatic SQLite-to-PostgreSQL SQL translation and `sslmode=require` normalization. | [supabase/schema.sql](file:///c:/Users/bipul/Downloads/MavGenAIHack/supabase/schema.sql), [app/db/database.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/db/database.py) |
| **Authentication (Clerk Free Tier)** | RS256 Bearer JWT verification middleware on `/api/*` (exempting `/api/health`, `/docs`, `/openapi.json`) plus dark-themed Clerk Sign-In / Sign-Up & `UserButton` in the React UI. | [app/api/auth.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/api/auth.py), [ui/src/main.tsx](file:///c:/Users/bipul/Downloads/MavGenAIHack/ui/src/main.tsx) |
| **Serverless Hosting (Vercel)** | Routes `/api/*`, `/docs`, and `/openapi.json` to the Python FastAPI serverless entrypoint and builds/serves `ui/dist` as static assets, using a slim Python dependency profile under the 50 MB lambda limit. | [vercel.json](file:///c:/Users/bipul/Downloads/MavGenAIHack/vercel.json), [api/index.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/api/index.py), [api/requirements.txt](file:///c:/Users/bipul/Downloads/MavGenAIHack/api/requirements.txt) |
| **Environment Template** | Ready-to-copy configuration template for `DATABASE_URL`, Clerk keys, `CLERK_AUTH_REQUIRED`, and `CORS_ORIGINS`. | [.env.example](file:///c:/Users/bipul/Downloads/MavGenAIHack/.env.example) |

### Deployment Steps

1. **Initialize Supabase PostgreSQL**
   - Create a free project in Supabase and open **SQL Editor → New query**.
   - Paste and run the full contents of [supabase/schema.sql](file:///c:/Users/bipul/Downloads/MavGenAIHack/supabase/schema.sql) (this creates all tables, indexes, and the `prevent_audit_log_mutation()` trigger).
   - Copy your **Transaction Pooler** URI (`port 6543`, `*.pooler.supabase.com`) with `?sslmode=require`.
   - On startup, SentinelKYC detects `DATABASE_URL` (or `SUPABASE_DB_URL`) and idempotently seeds the initial 500 evaluation records if `applications` is empty.

2. **Configure Clerk SSO (Optional for Local, Recommended for Cloud)**
   - Create a free Clerk application and copy your Publishable Key (`pk_test_...` / `pk_live_...`) and Issuer URL (`https://<your-domain>.clerk.accounts.dev`).
   - Set `VITE_CLERK_PUBLISHABLE_KEY` for the Vite UI build, `CLERK_ISSUER` (and optionally `CLERK_JWKS_URL`) for backend RS256 verification, and `CLERK_AUTH_REQUIRED=1` to enforce Bearer JWT auth on protected `/api/*` endpoints.

3. **Deploy to Vercel**
   - Copy variables from [.env.example](file:///c:/Users/bipul/Downloads/MavGenAIHack/.env.example) into **Vercel Project → Settings → Environment Variables** (`DATABASE_URL`, `VITE_CLERK_PUBLISHABLE_KEY`, `CLERK_ISSUER`, `CLERK_JWKS_URL`, `CLERK_AUTH_REQUIRED`, and `CORS_ORIGINS`).
   - Deploy from the repository root; [vercel.json](file:///c:/Users/bipul/Downloads/MavGenAIHack/vercel.json) automatically compiles `ui/` (`@vercel/static-build`) and mounts [api/index.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/api/index.py) (`@vercel/python`, `maxLambdaSize: 50mb`) with [api/requirements.txt](file:///c:/Users/bipul/Downloads/MavGenAIHack/api/requirements.txt). If `DATABASE_URL` is omitted in serverless environments, [api/index.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/api/index.py) safely falls back to `/tmp/sentinel_kyc.db`.

---

## 4. REST API Overview

Full OpenAPI interactive docs are served at `http://127.0.0.1:8000/docs` ([REST_API_SPEC.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/contracts/REST_API_SPEC.md)).

| Domain | Endpoints | Purpose |
| :--- | :--- | :--- |
| **System & Challenge** | `GET /api/health`, `GET /api/system/status`, `GET /api/challenge/next` | Liveness probe (`db_backend`, `clerk_auth_enabled`), model/policy/detector telemetry, dynamic or deterministic (`?deterministic=true`) liveness challenges. |
| **Session Screening** | `POST /api/sessions`, `POST /api/sessions/upload` | Executes live R1–R4 pipeline (JSON or multipart upload), persists case/signals/graph/audit log, supports `shadow_mode=True`. |
| **Guided Scenarios** | `GET /api/demo/scenarios`, `POST /api/demo/run/{scenario_id}` | Runs live pipeline on `demo_genuine`, `demo_forged_id`, and `demo_mule_ring` benchmark artifacts. |
| **Analyst Queue & Maker-Checker** | `GET /api/cases`, `GET /api/cases/{case_id}`, `POST /api/cases/{case_id}/feedback`, `POST /api/cases/{case_id}/checker` | Priority/SLA-sorted triage queue, role-gated PII reveal (`X-User-Role`), neighbor risk propagation (`>= 0.05` shift), and two-person maker-checker confirmation. |
| **Audit Reports** | `GET /api/reports/{case_id}.json`, `GET /api/reports/{case_id}.pdf` | Exports PII-masked structured JSON (`Report`) and ReportLab compliance PDF (`application/pdf`). |
| **Entity Link Graph** | `GET /api/graph`, `GET /api/graph/node/{node_id}` | Returns masked nodes, edges, and suspicious mule-ring clusters (`?suspicious_only=true`, `?cluster_id=...`), plus node/neighbor inspection. |
| **Active Learning** | `GET /api/learning/metrics`, `POST /api/learning/retrain` | Returns champion vs challenger metrics, feedback counts, `example_shifted_case`, and triggers held-out-gated retraining. |
| **Policy Console** | `GET /api/policies`, `POST /api/policies`, `POST /api/policies/{version}/approve`, `POST /api/policies/simulate` | Lists product profiles (`savings_account`, `loan`, `wallet`), runs live trade-off simulations, and enforces maker-checker policy approval. |
| **Governance, ROI & Privacy** | `GET /api/business/metrics`, `PUT /api/business/assumptions`, `GET /api/governance/model-card`, `GET /api/governance/audit-log`, `GET /api/governance/fairness-drift`, `GET/POST/DELETE /api/webhooks`, `GET/PUT /api/governance/retention` | Illustrative ROI calculator, Model Card, PII-redacted hash-chained audit log, segment fairness/drift alerts, webhook registry, and DPDP retention config. |

---

## 5. Capabilities Checklist

- **3D Palantir-Style Telemetry Landing Page:** [Landing3D.tsx](file:///c:/Users/bipul/Downloads/MavGenAIHack/ui/src/components/Landing3D.tsx) renders an interactive Three.js WebGL geodesic globe with animated threat arcs (`RING-ALPHA (3 LINKED)`), automatic 2D `<canvas>` fallback when WebGL is unavailable, a **4-Layer Autonomous Defense Matrix**, compliance strip, and Clerk SSO sign-in / Command Console entry.
- **R1 Liveness & Anti-Spoof:** Face detection (YuNet), anti-spoof scoring (MiniFASNetV2), moiré/glare/blur/blink/frame-consistency heuristics, and interactive Challenge Agent.
- **R2 Document Forensics & Cross-Check:** ELA tamper heatmap generation, EXIF anomaly detection, RapidOCR extraction, PAN regex & Aadhaar Verhoeff checksum validation, fuzzy form-vs-OCR mismatch checks, and MobileFaceNet face matching.
- **R3 Velocity & Mule-Ring Graph:** `1h` device / `24h` IP / `7d` phone velocity rules + NetworkX entity graph across devices, IPs, `/24` subnets, phones, face clusters, and document templates with Louvain clustering and damped risk propagation.
- **R4 Calibrated Fusion, Shapley & Policy:** Hybrid LR + HistGBM soft-voting ensemble (`fusion_v1.0`, held-out ROC-AUC `0.9963`, FRR `0.0192`, Accuracy `0.9688` on `192` held-out samples), 5-bootstrap uncertainty, exact $2^7$ Coalition Shapley explanations, deterministic guardrails, and cost-aware 5-action routing (`approve`, `re-capture`, `live_agent_call`, `human_review`, `reject`).
- **Closed-Loop Active Learning & Persistence:** Analyst feedback updates linked ring peers (`>= 0.05` `p_fraud` shift) and persists across `create_app()` / SQLite & PostgreSQL restarts; Champion/Challenger gate promotes only on improved held-out metrics.
- **Enterprise Governance & UI:** 7-tab dark telemetry workspace (`Onboarding & Live Screening`, `Analyst Triage`, `Entity Link Graph`, `Red-Team Lab`, `Policy Simulator`, `Learning & Drift`, `Governance & ROI`), fail-closed PII masking by default, two-person Maker-Checker controls, SHA-256 hash-chained immutable `audit_log`, Shadow Mode counterfactual logging, Fairness & Drift alerts (`lighting`, `device_class`, `region`), Outbound Webhooks, and PDF/JSON compliance reports.

---

## 6. Offline / Heuristic Fallback & Evaluation Notices

- **Transparent Heuristic Fallback:** Runtime detectors make zero external network calls. If ONNX model files in `models/` are missing, `SENTINEL_DISABLE_ORT=1` is set, or the lightweight serverless runtime operates without OpenCV (`cv2`), SentinelKYC cleanly falls back to `detector_mode: heuristic_only` using local CPU/Pillow heuristics and surfaces an amber **"Heuristic Mode"** warning banner in the UI header, API telemetry (`/api/system/status`), and exported PDF/JSON reports.
- **Workspace Role & Clerk Auth Integration:** The UI header provides a **Workspace Role** selector (`Applicant`, `KYC Analyst`, `Fraud Risk Manager`, `Compliance Auditor`, `Model Risk`) sending `X-User-Role` for RBAC workflow navigation, alongside optional **Clerk SSO** (`VITE_CLERK_PUBLISHABLE_KEY` + `CLERK_AUTH_REQUIRED=1`) for RS256 Bearer JWT authentication.
- **Evaluation Corpus Notice:** All bundled evaluation datasets in [data/samples/](file:///c:/Users/bipul/Downloads/MavGenAIHack/data/samples) (mirrored in [tests/fixtures/](file:///c:/Users/bipul/Downloads/MavGenAIHack/tests/fixtures)) — `40+40` liveness sequences, `30+30` ID documents, `500` seeded applications with `6` planted mule-ring clusters, and `3` guided benchmark scenarios — are synthetically generated evaluation records containing zero real customer PII.

---

## 7. Verification & Observed Benchmark Results

All suites below were executed using `.venv\Scripts\python.exe` against isolated temporary SQLite databases (`SENTINEL_DB_PATH`):

- **Existing Core & Phase 2 Unit/API Suite (`tests/unit/` excluding Phase 3/4 and cloud/auth suites):** `32 passed` (`test_contracts.py`, `test_data_and_graph.py`, `test_detectors.py`, `test_decision_and_policy.py`, `test_api_phase2.py`).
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

## 8. Related Documentation

- [JUDGE_PITCH_GUIDE.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/JUDGE_PITCH_GUIDE.md) — 30-second pitch, 3-minute live walkthrough script, everyday-English technology breakdowns, and Top 10 Judge Q&A cheat sheet.
- [EXECUTIVE_SUMMARY.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/EXECUTIVE_SUMMARY.md) — Enterprise architecture overview, held-out champion metrics, ROI framing, and RBI V-CIP / DPDP alignment.
- [PRODUCTION_ROADMAP.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/PRODUCTION_ROADMAP.md) — Scale-out architecture roadmap (Triton GPU, KMS/HSM vault, Neo4j + Kafka, SOC2/RBI V-CIP certification, continuous MLOps).
- [REST_API_SPEC.md](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/contracts/REST_API_SPEC.md) — Endpoint contracts and payload specifications.
