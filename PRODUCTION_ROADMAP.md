# SentinelKYC — Pilot-to-Production Roadmap

This roadmap outlines the engineering, security, infrastructure, and regulatory steps required to graduate SentinelKYC from its current **offline-first, CPU-only synthetic pilot prototype** into a bank-grade production BFSI platform.

---

## Phase Overview

```mermaid
flowchart LR
    P0["Pilot Prototype (Current)\nSQLite + Local ONNX CPU\nSingle-Process FastAPI"] --> P1["Stage 1: Hardening & Auth\nOIDC/RBAC + KMS/HSM Vault\nPostgreSQL + Object Store"]
    P1 --> P2["Stage 2: High-Throughput Inference\nTriton GPU Inference\nNeo4j + Kafka Streaming Graph"]
    P2 --> P3["Stage 3: Regulated Production\nRBI V-CIP & SOC2 Audits\nAutomated Drift & Shadow CI/CD"]
```

---

## 1. Compute & Model Inference (GPU / NVIDIA Triton Inference Server)

**Current Pilot State:**
- CPU-only inference using `onnxruntime==1.20.1` (`CPUExecutionProvider`) and OpenCV DNN (`face_detection_yunet_2023mar.onnx`, `w600k_mbf.onnx`, `minifasnet_v2.onnx`), plus `RapidOCR` and scikit-learn `FusionModel` (`champion_v1.joblib`) inside the FastAPI process.

**Production Target:**
- **Dedicated Inference Tier:** Deploy vision, anti-spoofing, deepfake temporal models (e.g., frame-sequence transformers / rPPG liveness), and PaddleOCR/RapidOCR models on **NVIDIA Triton Inference Server** behind gRPC/HTTP endpoints with dynamic batching and TensorRT/ONNX GPU execution providers.
- **Model Registry & Signing:** Move `models/manifest.json` and `.joblib`/`.onnx` artifacts into an enterprise model registry (MLflow / S3 with cryptographic artifact signing and SBOM provenance).
- **Zero-Downtime Canary & Shadow Routing:** Leverage SentinelKYC's existing `shadow_mode` (`decision.shadow_would_have_done`) in production traffic mirroring to benchmark new challenger models and policy profiles before live cutover.

---

## 2. PII Vault, Encryption & Identity Access (HSM / KMS + RBAC)

**Current Pilot State:**
- Application-layer PII masking via [pii.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/api/pii.py), `RetentionConfig` metadata in SQLite, and a demo `X-User-Role` switcher explicitly marked **"No Authentication"**.

**Production Target:**
- **Authentication & Authorization:** Replace the demo role switcher with enterprise OIDC / SAML2 + JWT verification and fine-grained RBAC enforcing `kyc_analyst`, `fraud_risk_manager`, `compliance_auditor`, and `model_risk` scopes on backend middleware.
- **KMS / HSM PII Tokenization Vault:** Store raw applicant PII, biometric templates, and uploaded ID/selfie media in an encrypted vault with envelope encryption (AWS KMS / HashiCorp Vault / HSM-backed keys), separating tokenized identity references from scoring databases.
- **Automated DPDP Erasure Jobs:** Execute scheduled TTL purge workers governed by `RetentionConfig.raw_pii_retention_days` to crypto-shred expired raw PII while preserving anonymized audit hashes and compliance records.

---

## 3. Distributed Graph & Streaming Event Backbone (Neo4j + Kafka)

**Current Pilot State:**
- In-process `networkx` graph built from SQLite `applications` and `graph_entities` tables ([link_analysis.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/graph/link_analysis.py)), plus SQLite sliding-window queries in [velocity.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/graph/velocity.py).

**Production Target:**
- **Event-Driven Ingestion (Kafka / Redpanda):** Publish onboarding session events, detector signals, analyst feedback, and webhook alerts (`dispatch_webhooks`) to durable Kafka topics with dead-letter queues and signed HMAC webhook delivery.
- **Persistent Property Graph (Neo4j / Amazon Neptune):** Replace per-request NetworkX graph reconstruction with an incremental Neo4j cluster indexing millions of device fingerprints, IP subnets, hashed phones, face-embedding ANN clusters (FAISS/Milvus/pgvector), and document templates for sub-20ms multi-hop ring queries.
- **Operational Data Store (PostgreSQL + Redis):** Migrate from single-node SQLite (`WAL` mode) to high-availability PostgreSQL for transactional cases/policies/audit logs and Redis sliding-window counters for `1h`/`24h`/`7d` velocity checks.

---

## 4. Regulatory Compliance & Security Certification (RBI V-CIP, DPDP, SOC2 Type II)

**Current Pilot State:**
- Prototype aligned with RBI V-CIP oversight principles and DPDP data-minimization safeguards; includes maker-checker controls, append-only SHA-256 hash-chained `audit_log`, Model Card (`/api/governance/model-card`), and ReportLab PDF export (`/api/reports/{case_id}.pdf`).

**Production Target:**
- **RBI V-CIP Compliance Sign-Off:** Integrate WebRTC live-agent V-CIP video orchestration (triggered by `DecisionAction.LIVE_AGENT_CALL`), geo-location / IP residency checks (India data localization), and tamper-evident WORM (Write-Once-Read-Many) archival for audit logs and PDFs.
- **SOC2 Type II & ISO 27001 Readiness:** Enforce TLS 1.3 mTLS service-to-service encryption, immutable SIEM log shipping, automated vulnerability scanning, and formal penetration testing across file upload and OCR parsers.
- **Model Risk Management (MRM) Governance:** Formalize Model Card sign-offs, periodic fairness audits across demographics/devices/lighting, and independent validation of Champion/Challenger promotion gates.

---

## 5. Continuous Drift, Active Learning & MLOps Pipelines

**Current Pilot State:**
- On-demand Champion/Challenger retraining (`POST /api/learning/retrain`) and live segment fairness/drift evaluation (`GET /api/governance/fairness-drift`) across `lighting`, `device_class`, and `region`.

**Production Target:**
- **Scheduled & Event-Triggered MLOps Pipelines:** Orchestrate automated weekly/threshold-triggered retraining (Airflow / Kubeflow / Prefect) over verified maker-checker-confirmed labels, enforcing multi-slice fairness parity gates in addition to held-out ROC-AUC and FRR gates.
- **Streaming Drift & Alerting:** Compute Population Stability Index (PSI), calibration ECE, and segment FRR disparities continuously, routing `critical` drift/fraud-spike alerts directly to SIEM/PagerDuty via outbound webhooks.
- **Multi-Product & Telecom Expansion:** Activate additional policy profiles (e.g., the documented `telecom_sim` preset in [policy.py](file:///c:/Users/bipul/Downloads/MavGenAIHack/app/decision/policy.py)) through versioned maker-checker policy governance without code redeployment.
