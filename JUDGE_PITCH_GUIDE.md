# SentinelKYC — Judge Pitch & Live Walkthrough Guide

SentinelKYC is an enterprise digital onboarding and identity defense platform designed for banking, lending, and wallet institutions. This guide gives you a concise pitch, a timed 3-minute live walkthrough, everyday-English explanations of every core technology, and crisp answers for judge Q&A.

---

## 1. 30-Second Elevator Pitch

> "When a bank or fintech opens an account online, fraudsters attack in three ways at once: deepfake or screen-replayed selfies, doctored ID cards where a photo or birth date has been pasted over, and organized **mule rings** where one syndicate reuses the same phone, device, or IP neighborhood across dozens of fake applications.
>
> Human KYC reviewers looking at one application at a time in a queue cannot spot pixel-level compression scars, screen moiré patterns, or hidden links across 500 other accounts—and overly strict rules accidentally reject genuine rural or low-light customers.
>
> **SentinelKYC** solves this in one real-time AI defense platform. It inspects liveness, scans ID documents for tampering, maps hidden mule-ring networks, explains *exactly* why every risk score happened in plain clues, and enforces two-person compliance controls with a tamper-proof audit log."

---

## 2. 3-Minute Live Walkthrough Script

Use this exact 6-step flow when presenting live on screen:

### Step 1 — 3D Telemetry Landing Page + Clerk SSO (`0:00 – 0:25`)
- **What to show:** Start on the Palantir-style **3D Telemetry Landing Page** (`ui/src/components/Landing3D.tsx`). Point out the interactive 3D geodesic globe, pulsing threat corridors (`RING-ALPHA (3 LINKED)`), and the **4-Layer Autonomous Defense Matrix** below the fold.
- **What to say:** *"Operators enter through Clerk Single Sign-On—if SSO is enabled, clicking **Launch Command Console** prompts Clerk Sign-In and issues an RS256 token verified by our API; in local mode, it launches straight into the 7-tab command workspace."*
- **Action:** Click **Launch Command Console** (and sign in via Clerk if enabled).

### Step 2 — Guided High-Risk Mule-Ring & Forged-ID Screening (`0:25 – 1:05`)
- **What to show:** On the **`Onboarding & Live Screening`** tab, look at the **Live Threat & Verification Scenarios (3 Benchmarks)** strip.
- **Action 1:** Click **`03 / Deepfake / Replay on Shared Mule-Ring Device`** (`demo_mule_ring`).
  - Point out how SentinelKYC flags the screen-replay artifacts, high device/IP velocity, and shared `ring_1` infrastructure, triggering the **`GR-MULE-RING`** guardrail and escalating the loan application rather than auto-approving.
- **Action 2:** Click **`02 / Forged ID with Mismatched Details`** (`demo_forged_id`).
  - Point out how the applicant's selfie is genuinely live, so SentinelKYC does **not** falsely reject them for liveness—instead, it isolates the forged Aadhaar card and form discrepancies (`GR-DOC-FORGERY-MISMATCH` / `GR-CROSS-CHECK-MISMATCH`) and routes the case to forensic review.

### Step 3 — Why the AI Made That Call in Plain English (`1:05 – 1:35`)
- **What to show:** Scroll down inside the **Screening Result** card on the same screen.
- **What to highlight:**
  1. **Exact Coalition Shapley Attribution Chart:** Shows each of the 7 clue groups (Liveness/Deepfake, Document Forensics, ID Cross-Check, Face Match, Velocity, Graph Mule Ring, and Neighbor Risk) and how many percentage points each clue pushed the risk score up or down.
  2. **Error Level Analysis (ELA) Heatmap:** Side-by-side forensic visual highlighting bright compression scars where text or portraits were pasted onto the forged ID card.

### Step 4 — Analyst Triage + Maker-Checker Dual Control + PDF Report (`1:35 – 2:10`)
- **What to show:** Switch the top-right **Workspace Role** selector to **`KYC Analyst`** (which opens the **`Analyst Triage`** tab).
- **What to highlight:**
  1. **Privacy by Default:** Names, PAN/Aadhaar numbers, phones, and IPs are masked (`PII MASKED`) across the queue until an authorized analyst explicitly toggles PII reveal.
  2. **Maker-Checker Dual Control:** Select the flagged case, enter an analyst decision (`Reject` as Maker), and show how high-impact rejections enter **`pending_checker`** status—requiring a **second distinct person** (`checker_id != maker_id`) to approve before the rejection is finalized.
  3. **Compliance Export:** Click **Download PDF** (`GET /api/reports/{case_id}.pdf`) to show the PII-masked compliance report complete with detector reasons, Shapley clues, and audit trail.

### Step 5 — Entity Link Graph Revealing the Mule Ring (`2:10 – 2:35`)
- **What to show:** Click into the linked cluster (or switch to the **`Entity Link Graph`** tab).
- **What to highlight:** Show the visual network connecting seemingly unrelated applications via shared devices, IP addresses, `/24` subnets, phone hashes, face clusters, and document templates—exposing the entire `ring_1` syndicate at a glance.

### Step 6 — Policy Threshold Simulator & Active Learning Loop (`2:35 – 3:00`)
- **What to show:**
  1. Open the **`Policy Simulator`** tab: Show independent risk appetites for **Savings Account**, **Loan**, and **Wallet**, and move a threshold slider to preview the live trade-off between **Fraud Catch Rate** and **False-Reject Rate** before submitting for maker-checker approval.
  2. Open the **`Learning & Drift`** tab: Point out how analyst feedback immediately ripples risk updates (`>= 0.05` shift) to linked mule-ring accounts and feeds the **Champion vs. Challenger** retraining gate—which only promotes a new model when it beats the current champion on held-out metrics.

---

## 3. Each Technology Explained in Everyday Words

### Liveness & Replay Check (Spotting Screen Replays & Face-Swaps)
- **What fraudsters try:** Holding a phone or tablet showing a pre-recorded video or deepfake stream up to the webcam.
- **How SentinelKYC catches it:** Like a security guard checking whether someone is really standing in front of them rather than holding up a TV screen, SentinelKYC looks for natural blinks, consistent frame-to-frame motion, sharp skin texture, and telltale screen clues like **moiré grid patterns** (wavy lines created when one camera films another screen) and glass **glare**. It also issues a random **Challenge Prompt** (like turning the head or reading one-time digits) so a static video replay fails.

### Document Forensics & Cross-Check (ELA Compression Scars + ID Math)
- **What fraudsters try:** Taking a real ID image, pasting someone else's photo or editing the Name/DOB in an image editor, and uploading it.
- **How SentinelKYC catches it:**
  - **Error Level Analysis (ELA) = Checking Compression Scars:** Whenever a JPEG image is saved, genuine areas settle at a uniform compression level. If someone pastes a new name or photo onto an ID and re-saves it, that patched patch compresses differently—glowing brightly in our ELA heatmap like a scar under a UV lamp.
  - **Metadata & OCR Cross-Check:** We inspect EXIF metadata for editing software footprints, read the text off the card via OCR, verify **PAN format** and the **Aadhaar Verhoeff mathematical checksum** (catching mistyped or invented 12-digit numbers instantly), and verify that the face on the card matches the live selfie.

### Entity Link Graph & Risk Propagation (Catching 1 Fraudster Warns on 5 Linked Accounts)
- **What fraudsters try:** Creating five "different" accounts with five different names and ID numbers, hoping each looks harmless on its own.
- **How SentinelKYC catches it:** SentinelKYC builds a detective's link board connecting every application to six underlying clues: **device ID, IP address, IP `/24` neighborhood, phone number, face cluster, and ID card layout template**. If Applicant A is confirmed as fraud, SentinelKYC automatically ripples a warning signal across the shared links to Accounts B, C, D, and E—raising their risk scores and blocking auto-approval even before a human opens them.

### Coalition Shapley Explainability (Splitting Risk Credit Fairly Among Teammates)
- **Why banks need it:** Regulators and analysts don't trust a black-box AI that just says *"Risk = 89%."* They need to know *why*.
- **How SentinelKYC does it:** Think of the 7 detection groups as 7 teammates working on a project. Coalition Shapley tests every possible subset of those 7 clues (`2^7 = 128` exact combinations) to calculate each clue's fair, exact share of the final risk score—for example: *"Mule-Ring Graph added +34%, Replay Check added +22%, Document Forensics added +18%, while Valid ID Format reduced risk by -4%."* No approximations, no guesswork.

### Maker-Checker & Hash-Chained Audit Log (Preventing Rogue Decisions & Log Tampering)
- **Why one person shouldn't act alone:** In banking compliance, a single insider should never be able to silently reject customers, push risky thresholds live, or erase evidence.
- **How SentinelKYC enforces it:**
  - **Maker-Checker Dual Control:** Rejecting a customer or activating a new policy requires two separate identities (`maker_by != checker` and `created_by != approved_by`).
  - **Hash-Chained Audit Log:** Every screening, override, policy change, and retrain event is sealed with a SHA-256 fingerprint that includes the *previous* log entry's fingerprint—like numbered wax seals linked in a chain. Database triggers block `UPDATE` and `DELETE`, so any tampering breaks the chain immediately.

### Cloud Stack (Vercel + Supabase PostgreSQL + Clerk SSO)
- **Why it works both offline and on the cloud:**
  - **Local / Offline Mode:** Runs zero-config out of the box on a single laptop using local SQLite (WAL) and local CPU detectors.
  - **Cloud Mode (Free-Tier Ready):** **Vercel** serves the React 3D command console (`ui/dist`) and Python FastAPI serverless API (`api/index.py`); **Supabase PostgreSQL** (`supabase/schema.sql`) stores cases, entity graphs, and immutable audit logs over its Transaction Pooler (`port 6543`); and **Clerk** (`app/api/auth.py`) handles enterprise-ready Sign-In/Sign-Up with RS256 JWT token verification.

---

## 4. Top 10 Judge Q&A Cheat Sheet

### 1. Why not just send the selfie and ID card to an LLM (like GPT-4V)?
General-purpose LLMs are slow, expensive per call, send sensitive customer biometrics and PII to external third-party servers, and cannot reliably detect sub-pixel JPEG compression scars (ELA) or screen moiré grids. SentinelKYC runs specialized local computer-vision forensics, deterministic checksum/cross-check rules, and graph link analysis in milliseconds with exact Shapley explainability and zero external data leakage.

### 2. How do you prevent rejecting genuine rural or low-light users?
Instead of a harsh binary *Approve / Reject* switch, SentinelKYC uses **5-tier cost-aware routing** (`approve`, `re-capture`, `live_agent_call`, `human_review`, `reject`). A dedicated borderline-liveness protection rule catches low-light or slightly blurry genuine captures and routes them to a friendly **`re-capture`** prompt or **`live_agent_call`**, while our Fairness & Drift dashboard monitors False-Reject Rate parity across `lighting`, `device_class`, and `region`.

### 3. What happens if ONNX vision models or OpenCV aren't available (e.g., on lightweight serverless)?
SentinelKYC never fails silently or fakes neural scores. If ONNX model files are missing or a lightweight cloud bundle without OpenCV is used, it cleanly switches to local CPU/Pillow heuristics (`detector_mode: heuristic_only`) and displays an explicit amber **"Heuristic Mode"** warning banner in the UI header, `/api/system/status`, and exported PDF/JSON compliance reports.

### 4. How does SentinelKYC scale on the cloud?
The FastAPI backend is stateless and deploys cleanly to **Vercel** serverless functions (`api/index.py`) backed by **Supabase PostgreSQL** via its Transaction Pooler (`port 6543`), using a slim dependency profile (`api/requirements.txt`) to stay well under serverless bundle limits. For high-volume institutional traffic, the same architecture scales horizontally onto container clusters with GPU inference and streaming event queues.

### 5. How is customer privacy (DPDP Act) protected?
Privacy is **fail-closed by default**: names, dates of birth, PAN/Aadhaar numbers, phone numbers, and IP addresses are masked across API responses, graph labels, UI tables, server logs, and exported PDF/JSON reports. Unmasking raw PII is blocked for applicants and unauthenticated callers, and retention periods for raw PII and audit logs are configurable in the Governance console.

### 6. Can a single rogue analyst approve a fraudster or delete an audit entry?
No. High-impact case rejections and policy changes enforce **Maker-Checker dual control** (`maker_by != checker` and `created_by != approved_by`), and the `audit_log` table is protected by both a cryptographic SHA-256 hash chain and database triggers (`BEFORE UPDATE OR DELETE`) that reject any modification or deletion.

### 7. How do you stop bad analyst feedback or drift from breaking the AI model?
Analyst feedback updates linked graph neighbor risks immediately, while model retraining uses a strict **Champion vs. Challenger gate**. A challenger model is only promoted if it meets or beats the current champion on held-out ROC-AUC, precision/recall, false-reject rate, and segment fairness checks—otherwise the champion stays safely in place.

### 8. Can a bank set stricter rules for a ₹5,00,000 loan than a ₹2,000 digital wallet?
Yes. SentinelKYC maintains independent policy profiles—with separate probability thresholds, cost weights, and custom rules—for **`savings_account`**, **`loan`**, and **`wallet`**. Risk managers can also test proposed threshold changes in **Policy Simulator** or run them in **Shadow Mode** before promoting them.

### 9. How do you catch syndicates that rotate new fake IDs on every attempt?
Even when fraudsters invent brand-new names and ID numbers, they reuse operational infrastructure—devices, IP addresses, `/24` IP subnets, phone numbers, face embeddings, or forged ID templates. SentinelKYC's NetworkX **Entity Link Graph** connects all six entity types and propagates suspicion across 3 damped hops to isolate the entire cluster.

### 10. What accuracy and latency have you actually measured?
On our held-out evaluation split (`192` samples), the `fusion_v1.0` champion model achieved **0.9963 ROC-AUC**, **96.88% accuracy**, **91.67% precision**, **91.67% recall**, and a **1.92% false-reject rate**. In live 4-worker load testing (`48` concurrent requests, `0` errors), `GET /api/health` achieved **27.76 ms p50** (`112.35 RPS`) and `GET /api/cases` achieved **40.98 ms p50** (`85.37 RPS`).
