# SentinelKYC Implementation & Architecture Plan

## 1. System Architecture
SentinelKYC is an offline-first, CPU-only Python 3.11.5 agentic AI prototype for Deepfake & Synthetic Identity Defense in BFSI digital onboarding (savings account, loan, wallet).

- **Backend**: FastAPI + Uvicorn serving REST APIs (`/api/*`, OpenAPI `/docs`) and the built React/Vite SPA (`/ui/dist`) on `http://127.0.0.1:8000` via `python run.py`.
- **Storage**: SQLite (`app/db`) storing sessions, cases, signals, entity graph edges, analyst feedback, maker-checker approvals, versioned product policies, model registry metadata, and an immutable append-only decision/audit log.
- **Offline Models & Honest Fallback**: `python setup_models.py` downloads lightweight CPU ONNX models (YuNet face detector, MobileFaceNet face embedder, MiniFASNet/MobileNet anti-spoof classifier) into `/models` with `/models/manifest.json`. At runtime, zero external network calls are made unless optional LLM explanation env vars are explicitly set. If `/models` are absent, detectors run in `heuristic_only` mode and surface a visible `"Heuristic Mode"` indicator in API responses, UI, and PDF/JSON reports.
- **Pipeline**:
  1. **Detectors (`app/detectors`)**: Pluggable `BaseDetector` modules covering R1 (liveness, deepfake probability, replay/moire, blink, sharpness, frame consistency) and R2 (ELA heatmap, EXIF anomalies, RapidOCR layout/font checks, Aadhaar Verhoeff / PAN validation, AI-generated ID heuristics, fuzzy OCR-vs-form cross-checks, face embedding similarity).
  2. **Graph & Velocity (`app/graph`)**: Sliding-window device/IP/phone velocity rules (`1h`/`24h`/`7d`) + `networkx` multi-entity link analysis (device, IP, phone, face cluster, document template) for mule-ring detection and `propagated_neighbor_risk`.
  3. **Decision Engine (`app/decision`)**: Assembles `FeatureVector`, evaluates deterministic hard-rule guardrails, runs calibrated fusion model (`p_fraud` + uncertainty), computes exact Coalition Shapley per-signal attributions, selects cost-aware product-specific action (`approve`, `re-capture`, `live_agent_call`, `human_review`, `reject`) plus next-best-step guidance, and formats an explanation from structured signals only.
  4. **Learning & Governance (`app/learning`, `app/reports`)**: Ingests analyst decisions/overrides, updates fusion weights, calibration, and graph neighbor-risk propagation (`>= 0.05` `p_fraud` shift on linked ring cases persisted across restarts), gates promotion via Champion/Challenger held-out AUC/metric comparison, and exports JSON + `reportlab` PDF audit reports with PII masked by default.

## 2. Priority Tiers
Higher tiers must be completed and tested before starting lower tiers. Every shipped screen must work end-to-end without stubs.

- **MUST**:
  - M0: `.venv` (Python 3.11.5), `requirements.txt`, `PLAN.md`, `/app/contracts`, `REST_API_SPEC.md`, contract unit tests.
  - M1: `setup_models.py`, seeded synthetic generator (`>=40+40` liveness, `>=30+30` IDs, `~500` records w/ planted rings), SQLite persistence, R1+R2 detectors, R3 graph/velocity, R4 fusion/guardrails/Shapley/cost-policy.
  - M2: FastAPI backend + `run.py`, React UI design system, simple role switcher, Applicant flow, 3 Guided Demo scenarios, KYC Analyst Queue (approve/reject, side-by-side evidence, PII masking).
  - M3A: Learning loop (`>=0.05` shift + persistence), Champion/Challenger gating, Learning screen (before/after metrics + shifted case), Interactive Graph view, PDF + JSON audit report export.
  - M4C/E2E: Opaque-box E2E tests (Tiers 1-5), Playwright desktop verification (`1440x900`, `1920x1080`), screenshots, `README.md`.
- **SHOULD**:
  - M3B: Maker-Checker workflow (two-person approval for rejections and policy changes).
  - M4A: Full Challenge Agent (webcam + upload + Playwright deterministic mode), Red-Team Console, Product-Aware Policy Console (live trade-off simulator), Business Dashboard (editable assumptions), Governance & Model Card, Regulatory context + `PRODUCTION_ROADMAP.md` + `EXECUTIVE_SUMMARY.md`, extra role views.
- **COULD**:
  - M4B: Fairness & Drift alerts, Shadow Mode (`shadow_would_have_done`), Outbound Webhooks + Retention Config, Concurrency/Latency Load Test (`tests/load_test.py`).

## 3. Phase Plan & Acceptance Gates
1. **M0 (Foundation & Contracts)**: Create `.venv`, install CPU packages, finalize `PLAN.md`, `/app/contracts`, `REST_API_SPEC.md`. Gate: `pytest tests/unit/test_contracts.py` passes.
2. **M1 (Phase 1 — Core Pipeline & Data)**: Model setup, seeded datasets/fixtures, SQLite schema, R1-R4 modules. Gate: unit + integration tests pass across genuine/deepfake/tampered/mismatch/ring cases; eval AUC reported (`target >= 0.80`).
3. **M2 (Phase 2 — API & Core UI)**: REST API + React SPA for Applicant flow, 3 Guided Demos, Analyst Queue. Gate: API integration tests + Playwright smoke test pass with zero console errors.
4. **M3 (Phase 3 — Learning, Graph, Reports & Maker-Checker)**: Learning loop (`>=0.05` ring propagation across restart), Champion/Challenger, Graph UI, Learning UI, PDF+JSON reports, Maker-Checker. Gate: learning/persistence/maker-checker pytest + UI tests pass.
5. **M4 (Phase 4 — Enterprise Features & Final Verification)**: Challenge Agent, Red-Team, Policy Console, Business Dashboard, Governance/Model Card, Fairness/Drift, Shadow Mode, Webhooks, Load Test, Full Playwright `1440x900` & `1920x1080` + `README.md`. Gate: Full pytest + E2E Tiers 1-5 pass.

## 4. Module Ownership Boundaries
- **M0 Worker**: `requirements.txt`, `.venv/`, `PLAN.md`, `app/__init__.py`, `app/contracts/*`, `tests/__init__.py`, `tests/unit/__init__.py`, `tests/unit/test_contracts.py`
- **Agent A (Detectors)**: `app/detectors/*`
- **Agent B (Data, Graph & DB)**: `data/*`, `app/graph/*`, `app/db/*`
- **Agent C (Decision, Learning, Reports & API)**: `app/decision/*`, `app/learning/*`, `app/reports/*`, `app/api/*`, `run.py`, `setup_models.py`, `PRODUCTION_ROADMAP.md`, `EXECUTIVE_SUMMARY.md`
- **Agent D (Frontend)**: `ui/*`
- **Agent E / E2E Track (Tests & Docs)**: `tests/*`, `README.md`
