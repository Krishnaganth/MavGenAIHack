"""Phase 2 FastAPI integration & API contract tests against an isolated SQLite DB."""

from __future__ import annotations

import base64
import json
import os
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.api.main import create_app
from app.api.pii import is_pii_reveal_authorized, mask_log_payload, redact_pii_text
from app.contracts.schemas import (
    Case,
    CaseActionResponse,
    CaseListResponse,
    CaseStatus,
    ChallengePrompt,
    DecisionAction,
    DemoScenario,
    Report,
    SessionSubmitResponse,
    SystemStatus,
)

PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEMO_GENUINE_DIR = PROJECT_ROOT / "tests" / "fixtures" / "demos" / "demo_genuine"


@pytest.fixture(scope="module")
def api_client(tmp_path_factory: pytest.TempPathFactory):
    """Create a TestClient backed by an isolated temporary SQLite database."""
    db_dir = tmp_path_factory.mktemp("phase2_api_db")
    db_path = db_dir / "sentinel_phase2_test.db"
    prev_env = os.environ.get("SENTINEL_DB_PATH")
    os.environ["SENTINEL_DB_PATH"] = str(db_path)
    try:
        app = create_app()
        with TestClient(app) as client:
            yield client
    finally:
        if prev_env is None:
            os.environ.pop("SENTINEL_DB_PATH", None)
        else:
            os.environ["SENTINEL_DB_PATH"] = prev_env


def _load_fixture_b64(path: Path) -> str:
    return base64.b64encode(path.read_bytes()).decode("ascii")


def test_health_system_status_docs_and_spa_root(api_client: TestClient) -> None:
    health_resp = api_client.get("/api/health")
    assert health_resp.status_code == 200
    health = health_resp.json()
    assert health["status"] == "ok"
    assert health["db_seeded"] is True
    assert health["model_version"]
    assert health["detector_mode"] in ("pretrained+heuristic", "heuristic_only")

    status_resp = api_client.get("/api/system/status")
    assert status_resp.status_code == 200
    status = SystemStatus.model_validate(status_resp.json())
    assert status.status == "ok"
    assert status.total_cases >= 500
    assert status.pii_masking_enabled is True
    assert "savings_account" in status.active_policies
    assert "loan" in status.active_policies
    assert "wallet" in status.active_policies
    assert "SYNTHETIC" in status.synthetic_data_notice.upper()

    docs_resp = api_client.get("/docs")
    assert docs_resp.status_code == 200
    assert "SentinelKYC API" in docs_resp.text

    openapi_resp = api_client.get("/openapi.json")
    assert openapi_resp.status_code == 200
    openapi_data = openapi_resp.json()
    assert openapi_data["info"]["title"] == "SentinelKYC API"
    assert "/api/sessions" in openapi_data["paths"]
    assert "/api/cases" in openapi_data["paths"]

    root_resp = api_client.get("/")
    assert root_resp.status_code == 200
    assert "text/html" in root_resp.headers.get("content-type", "")
    assert "SentinelKYC" in root_resp.text


def test_challenge_next_random_and_deterministic(api_client: TestClient) -> None:
    rand_resp = api_client.get("/api/challenge/next")
    assert rand_resp.status_code == 200
    rand_prompt = ChallengePrompt.model_validate(rand_resp.json())
    assert rand_prompt.challenge_id.startswith("chal_")
    assert rand_prompt.deterministic_token is None
    assert len(rand_prompt.prompt_text) > 10

    det_resp = api_client.get("/api/challenge/next?deterministic=true")
    assert det_resp.status_code == 200
    det_prompt = ChallengePrompt.model_validate(det_resp.json())
    assert det_prompt.challenge_id == "chal_det_001"
    assert det_prompt.challenge_type == "blink"
    assert det_prompt.deterministic_token == "DET-BLINK-4829"
    assert det_prompt.expected_answer == "4829"


def test_demo_scenarios_and_live_screening(api_client: TestClient) -> None:
    list_resp = api_client.get("/api/demo/scenarios")
    assert list_resp.status_code == 200
    scenarios = [DemoScenario.model_validate(item) for item in list_resp.json()]
    assert [s.scenario_id for s in scenarios] == [
        "demo_genuine",
        "demo_forged_id",
        "demo_mule_ring",
    ]

    genuine_resp = api_client.post("/api/demo/run/demo_genuine")
    assert genuine_resp.status_code == 200
    genuine = SessionSubmitResponse.model_validate(genuine_resp.json())
    assert genuine.decision.action == DecisionAction.APPROVE
    assert genuine.decision.p_fraud < 0.35
    assert genuine.decision.latency_ms > 0.0
    assert len(genuine.decision.attributions) > 0

    forged_resp = api_client.post("/api/demo/run/demo_forged_id")
    assert forged_resp.status_code == 200
    forged = SessionSubmitResponse.model_validate(forged_resp.json())
    assert forged.decision.action in (DecisionAction.HUMAN_REVIEW, DecisionAction.REJECT)
    assert forged.decision.p_fraud > genuine.decision.p_fraud
    assert forged.decision.latency_ms > 0.0
    assert len(forged.decision.attributions) > 0
    assert len(forged.discrepancies) > 0

    ring_resp = api_client.post("/api/demo/run/demo_mule_ring")
    assert ring_resp.status_code == 200
    ring = SessionSubmitResponse.model_validate(ring_resp.json())
    assert ring.decision.action in (DecisionAction.HUMAN_REVIEW, DecisionAction.REJECT)
    assert ring.decision.p_fraud > genuine.decision.p_fraud
    assert ring.decision.latency_ms > 0.0
    assert len(ring.decision.attributions) > 0
    assert len(ring.linked_case_ids) > 0
    assert ring.cluster_id is not None


def test_submit_session_json_and_multipart_with_pii_masking(api_client: TestClient) -> None:
    payload_meta = json.loads((DEMO_GENUINE_DIR / "payload.json").read_text(encoding="utf-8"))
    selfie_b64 = _load_fixture_b64(DEMO_GENUINE_DIR / "selfie.png")
    id_b64 = _load_fixture_b64(DEMO_GENUINE_DIR / "id_card.jpg")
    frame_b64s = [
        _load_fixture_b64(DEMO_GENUINE_DIR / rel)
        for rel in payload_meta["frame_paths"]
    ]

    json_req = {
        "product_type": "savings_account",
        "applicant_name": payload_meta["applicant_name"],
        "dob": payload_meta["dob"],
        "id_type": payload_meta["id_type"],
        "id_number": payload_meta["id_number"],
        "phone": payload_meta["phone"],
        "device_id": "dev_unit_json_001",
        "ip_address": "10.240.88.11",
        "lighting_segment": "normal",
        "device_class": "desktop",
        "region": "IN-MH",
        "challenge_id": "chal_det_001",
        "challenge_response": "DET-BLINK-4829",
        "deterministic_test_mode": True,
        "selfie_b64": selfie_b64,
        "video_frames_b64": frame_b64s,
        "id_image_b64": id_b64,
    }
    json_resp = api_client.post("/api/sessions", json=json_req)
    assert json_resp.status_code == 200
    json_parsed = SessionSubmitResponse.model_validate(json_resp.json())
    assert json_parsed.decision.latency_ms > 0.0
    assert len(json_parsed.signal_results) >= 4

    # Ensure raw PAN / DOB / OCR PII are masked in default signal_results
    for sig in json_parsed.signal_results:
        ext_id = sig.details.get("extracted_id_number")
        if ext_id:
            assert ext_id != payload_meta["id_number"]
            assert "*" in str(ext_id)
        ext_dob = sig.details.get("extracted_dob")
        if ext_dob:
            assert ext_dob != payload_meta["dob"]
            assert "****-**-" in str(ext_dob)
        ocr_text = sig.details.get("ocr_text")
        if ocr_text:
            assert payload_meta["id_number"] not in str(ocr_text)

    # Multipart/form-data upload using fixture image files
    with (
        (DEMO_GENUINE_DIR / "selfie.png").open("rb") as f_selfie,
        (DEMO_GENUINE_DIR / "id_card.jpg").open("rb") as f_id,
    ):
        mp_resp = api_client.post(
            "/api/sessions",
            data={
                "product_type": "savings_account",
                "applicant_name": payload_meta["applicant_name"],
                "dob": payload_meta["dob"],
                "id_type": payload_meta["id_type"],
                "id_number": payload_meta["id_number"],
                "phone": payload_meta["phone"],
                "device_id": "dev_unit_multipart_002",
                "ip_address": "10.240.88.22",
                "deterministic_test_mode": "true",
                "challenge_id": "chal_det_001",
                "challenge_response": "DET-BLINK-4829",
            },
            files={
                "selfie": ("selfie.png", f_selfie, "image/png"),
                "id_image": ("id_card.jpg", f_id, "image/jpeg"),
            },
        )
    assert mp_resp.status_code == 200
    mp_parsed = SessionSubmitResponse.model_validate(mp_resp.json())
    assert mp_parsed.case_id != json_parsed.case_id
    assert mp_parsed.decision.latency_ms > 0.0

    # Verify stored case artifacts contain thumbnails & masked PII by default
    case_resp = api_client.get(f"/api/cases/{mp_parsed.case_id}")
    assert case_resp.status_code == 200
    case_obj = Case.model_validate(case_resp.json())
    assert case_obj.applicant_raw_ref is None
    assert "*" in str(case_obj.applicant_masked.get("name", ""))
    assert "*" in str(case_obj.applicant_masked.get("ip_address", ""))
    assert "selfie_preview_b64" in case_obj.artifacts
    assert "id_preview_b64" in case_obj.artifacts


def test_cases_queue_priority_sla_sorting_and_pii_gating(api_client: TestClient) -> None:
    # Default queue: masked PII, sorted by priority (critical -> low) then sla_deadline ASC
    queue_resp = api_client.get("/api/cases?limit=100")
    assert queue_resp.status_code == 200
    queue = CaseListResponse.model_validate(queue_resp.json())
    assert queue.pii_masked is True
    assert queue.total >= 500
    assert len(queue.cases) == 100

    prio_order = {"critical": 0, "high": 1, "medium": 2, "low": 3}
    for prev_c, curr_c in zip(queue.cases, queue.cases[1:]):
        prev_rank = prio_order[prev_c.priority.value]
        curr_rank = prio_order[curr_c.priority.value]
        assert prev_rank <= curr_rank
        if prev_rank == curr_rank:
            assert prev_c.sla_deadline <= curr_c.sla_deadline

    for c in queue.cases[:10]:
        assert c.applicant_raw_ref is None
        assert "*" in str(c.applicant_masked.get("name", ""))

    # Applicant role MUST NOT be able to reveal PII even with reveal_pii=true
    applicant_reveal = api_client.get(
        "/api/cases?limit=5&reveal_pii=true",
        headers={"X-User-Role": "applicant"},
    )
    assert applicant_reveal.status_code == 200
    app_list = CaseListResponse.model_validate(applicant_reveal.json())
    assert app_list.pii_masked is True
    assert app_list.cases[0].applicant_raw_ref is None

    # KYC Analyst role with reveal_pii=true MUST unmask applicant_raw_ref & name
    analyst_reveal = api_client.get(
        "/api/cases?limit=5&reveal_pii=true",
        headers={"X-User-Role": "kyc_analyst"},
    )
    assert analyst_reveal.status_code == 200
    analyst_list = CaseListResponse.model_validate(analyst_reveal.json())
    assert analyst_list.pii_masked is False
    assert analyst_list.cases[0].applicant_raw_ref is not None
    assert "*" not in str(analyst_list.cases[0].applicant_masked.get("name", ""))


def test_case_detail_feedback_checker_and_report_json(api_client: TestClient) -> None:
    # Run a fresh demo_forged_id case so we have ELA, discrepancies, and artifacts
    demo_resp = api_client.post("/api/demo/run/demo_forged_id")
    assert demo_resp.status_code == 200
    demo_res = SessionSubmitResponse.model_validate(demo_resp.json())
    case_id = demo_res.case_id

    detail_resp = api_client.get(f"/api/cases/{case_id}")
    assert detail_resp.status_code == 200
    detail = Case.model_validate(detail_resp.json())
    assert detail.applicant_raw_ref is None
    assert "signal_results" in detail.artifacts
    assert "selfie_preview_b64" in detail.artifacts
    assert "id_preview_b64" in detail.artifacts
    assert "ela_heatmap_b64" in detail.artifacts

    # Submit approve feedback -> transitions status to approved
    fb_approve_resp = api_client.post(
        f"/api/cases/{case_id}/feedback",
        json={
            "analyst_id": "analyst_qa_1",
            "action": "approve",
            "ground_truth_label": 0,
            "reason": "QA verification of approve workflow",
            "override_agent": True,
        },
    )
    assert fb_approve_resp.status_code == 200
    fb_approve = CaseActionResponse.model_validate(fb_approve_resp.json())
    assert fb_approve.requires_checker is False
    assert fb_approve.case.status == CaseStatus.APPROVED
    assert fb_approve.case.maker_by == "analyst_qa_1"

    # Submit reject feedback on a second live case -> pending_checker -> maker-checker confirm
    ring_resp = api_client.post("/api/demo/run/demo_mule_ring")
    assert ring_resp.status_code == 200
    ring_case_id = SessionSubmitResponse.model_validate(ring_resp.json()).case_id

    fb_reject_resp = api_client.post(
        f"/api/cases/{ring_case_id}/feedback",
        json={
            "analyst_id": "analyst_maker_1",
            "action": "reject",
            "ground_truth_label": 1,
            "reason": "Confirmed mule ring replay attack",
            "override_agent": False,
        },
    )
    assert fb_reject_resp.status_code == 200
    fb_reject = CaseActionResponse.model_validate(fb_reject_resp.json())
    assert fb_reject.requires_checker is True
    assert fb_reject.case.status == CaseStatus.PENDING_CHECKER

    # Self-approval must be blocked
    self_check = api_client.post(
        f"/api/cases/{ring_case_id}/checker",
        json={
            "actor_id": "analyst_maker_1",
            "role": "checker",
            "decision": "confirm",
            "notes": "Attempt self-confirm",
        },
    )
    assert self_check.status_code == 400

    # Second approver confirmation succeeds
    valid_check = api_client.post(
        f"/api/cases/{ring_case_id}/checker",
        json={
            "actor_id": "checker_lead_2",
            "role": "checker",
            "decision": "confirm",
            "notes": "Confirmed shared ring evidence",
        },
    )
    assert valid_check.status_code == 200
    checked = CaseActionResponse.model_validate(valid_check.json())
    assert checked.case.status == CaseStatus.REJECTED
    assert checked.case.checker_by == "checker_lead_2"

    # Downloadable JSON report schema & attachment header
    report_resp = api_client.get(f"/api/reports/{ring_case_id}.json")
    assert report_resp.status_code == 200
    disp = report_resp.headers.get("content-disposition", "")
    assert "attachment" in disp
    assert f"report_{ring_case_id}.json" in disp
    report = Report.model_validate(report_resp.json())
    assert report.case_id == ring_case_id
    assert report.model_version
    assert report.policy_version
    assert len(report.escalation_summary) > 10
    assert len(report.audit_trail) >= 1
    assert "*" in str(report.masked_inputs["applicant_masked"].get("name", ""))


def test_pii_helpers_fail_closed_and_redact_all_patterns() -> None:
    assert is_pii_reveal_authorized(True, None) is False
    assert is_pii_reveal_authorized(True, "") is False
    assert is_pii_reveal_authorized(True, "   ") is False
    assert is_pii_reveal_authorized(True, "applicant") is False
    assert is_pii_reveal_authorized(True, "unknown_role") is False
    assert is_pii_reveal_authorized(False, "kyc_analyst") is False
    for role in ("kyc_analyst", "fraud_risk_manager", "compliance_auditor", "model_risk"):
        assert is_pii_reveal_authorized(True, role) is True

    sample = (
        "PAN JFZAL7988U, Aadhaar 6256 5290 6030 / 625652906030, "
        "DOB 1994-06-18 and 18/06/1994, phone +919876543210 / 9876543210, "
        "IP 198.51.100.14 (subnet 198.51.100.0/24), p=0.9123, ts=2026-11-27T22:00:09Z"
    )
    redacted = redact_pii_text(sample)
    for raw_token in (
        "JFZAL7988U",
        "6256 5290 6030",
        "625652906030",
        "1994-06-18",
        "18/06/1994",
        "9876543210",
        "+91",
        "198.51.100.14",
        "198.51.100.0",
    ):
        assert raw_token not in redacted
    # Decimal probability and ISO timestamp must remain intact
    assert "p=0.9123" in redacted
    assert "ts=2026-11-27T22:00:09Z" in redacted
    assert "198.51.*.*" in redacted

    # OCR cardholder names & Name: patterns must be masked while preserving delimiters & mock labels
    ocr_cases = [
        (
            "SYNTHETICTAX/PANID(MOCK) | NAME | AaravMehta | DOB | 1994-06-18 | IDNUMBER | JFZAL7988U | "
            "SYNTHETICPILOTDATA-MOCKIDENTITYCARD-NOTAGOVERNMENTDOCUMENT",
            "AaravMehta",
            "NAME | A*********",
        ),
        (
            "SYNTHETICNATIONALID(MOCK) | NAME | Riya Sharma | DOB | 1995-03-04 | IDNUMBER | 6256 5290 6030 | "
            "SYNTHETICPILOTDATA-MOCKIDENTITYCARD-NOTAGOVERNMENTDOCUMENT",
            "Riya Sharma",
            "NAME | R*** S*****",
        ),
        (
            "SYNTHETICTAX/PANID(MOCK) | NAME | VikramKulkarni | DOB | 1991-08-22 | IDNUMBER | TQXCX5841M",
            "VikramKulkarni",
            "NAME | V*************",
        ),
        (
            "Name: Riya Sharma, DOB: 1995-03-04",
            "Riya Sharma",
            "Name: R*** S*****",
        ),
    ]
    for raw_ocr, raw_name, expected_masked_name in ocr_cases:
        redacted_ocr = redact_pii_text(raw_ocr)
        assert raw_name not in redacted_ocr
        assert expected_masked_name in redacted_ocr
        if "SYNTHETICTAX/PANID(MOCK)" in raw_ocr:
            assert "SYNTHETICTAX/PANID(MOCK)" in redacted_ocr
        if "SYNTHETICPILOTDATA-MOCKIDENTITYCARD-NOTAGOVERNMENTDOCUMENT" in raw_ocr:
            assert "SYNTHETICPILOTDATA-MOCKIDENTITYCARD-NOTAGOVERNMENTDOCUMENT" in redacted_ocr

    # Arbitrary free-text fields in mask_log_payload (e.g. audit_trail[*].details reason/notes) must redact PII
    masked_log = mask_log_payload(
        {
            "actor_id": "checker_1",
            "reason": "Reviewed Name: Riya Sharma with PAN JFZAL7988U and IP 198.51.100.14",
            "notes": ["Phone +919876543210 checked at 2026-11-27T22:00:09Z", "score=0.8750"],
            "nested": {"summary": "NAME | AaravMehta | DOB | 1994-06-18"},
        }
    )
    assert "Riya Sharma" not in masked_log["reason"]
    assert "Name: R*** S*****" in masked_log["reason"]
    assert "JFZAL7988U" not in masked_log["reason"]
    assert "198.51.100.14" not in masked_log["reason"]
    assert "198.51.*.*" in masked_log["reason"]
    assert "9876543210" not in masked_log["notes"][0]
    assert "2026-11-27T22:00:09Z" in masked_log["notes"][0]
    assert masked_log["notes"][1] == "score=0.8750"
    assert "AaravMehta" not in masked_log["nested"]["summary"]
    assert "NAME | A*********" in masked_log["nested"]["summary"]
    assert "1994-06-18" not in masked_log["nested"]["summary"]


def test_adversarial_pii_leakage_and_checker_guards(api_client: TestClient) -> None:
    payload_meta = json.loads((DEMO_GENUINE_DIR / "payload.json").read_text(encoding="utf-8"))
    selfie_b64 = _load_fixture_b64(DEMO_GENUINE_DIR / "selfie.png")
    id_b64 = _load_fixture_b64(DEMO_GENUINE_DIR / "id_card.jpg")
    frame_b64s = [
        _load_fixture_b64(DEMO_GENUINE_DIR / rel)
        for rel in payload_meta["frame_paths"]
    ]

    canary_req = {
        "product_type": "savings_account",
        "applicant_name": "Zephyr Qwertyuiop",
        "dob": "1993-04-27",
        "id_type": "pan",
        "id_number": "ZPQWE9876K",
        "phone": "+919876543210",
        "device_id": "dev_canary_pii_001",
        "ip_address": "203.0.113.77",
        "lighting_segment": "normal",
        "device_class": "desktop",
        "region": "IN-MH",
        "challenge_id": "chal_det_001",
        "challenge_response": "DET-BLINK-4829",
        "deterministic_test_mode": True,
        "selfie_b64": selfie_b64,
        "video_frames_b64": frame_b64s,
        "id_image_b64": id_b64,
    }
    sess_resp = api_client.post("/api/sessions", json=canary_req)
    assert sess_resp.status_code == 200
    sess_text = sess_resp.text
    sess_obj = SessionSubmitResponse.model_validate(sess_resp.json())
    case_id = sess_obj.case_id

    forbidden_tokens = [
        "ZPQWE9876K",
        "JFZAL7988U",
        "1993-04-27",
        "1994-06-18",
        "9876543210",
        "203.0.113.77",
        "Zephyr Qwertyuiop",
        "AaravMehta",
    ]
    for tok in forbidden_tokens:
        assert tok not in sess_text, f"Raw PII token {tok!r} leaked in POST /api/sessions"

    # Also verify feature_vector.raw_signals & signal_results mask OCR cardholder name & labels stay intact
    for sig_list in (sess_obj.signal_results, sess_obj.feature_vector.raw_signals):
        for sig in sig_list:
            if sig.details.get("extracted_id_number"):
                assert "*" in str(sig.details["extracted_id_number"])
            if sig.details.get("extracted_dob"):
                assert "****-**-" in str(sig.details["extracted_dob"])
            if sig.details.get("ocr_text"):
                ocr_val = str(sig.details["ocr_text"])
                assert "JFZAL7988U" not in ocr_val
                assert "1994-06-18" not in ocr_val
                assert "AaravMehta" not in ocr_val
                assert "NAME | A*********" in ocr_val
                assert "SYNTHETICTAX/PANID(MOCK)" in ocr_val

    # GET /api/cases/{id} default, no-role reveal_pii=true, and applicant reveal_pii=true MUST all stay masked
    for url, headers in (
        (f"/api/cases/{case_id}", {}),
        (f"/api/cases/{case_id}?reveal_pii=true", {}),
        (f"/api/cases/{case_id}?reveal_pii=true", {"X-User-Role": "applicant"}),
        (f"/api/cases/{case_id}?reveal_pii=true&role=applicant", {}),
    ):
        resp = api_client.get(url, headers=headers)
        assert resp.status_code == 200
        body_text = resp.text
        for tok in forbidden_tokens:
            assert tok not in body_text, f"Raw PII token {tok!r} leaked in {url} headers={headers}"
        parsed_case = Case.model_validate(resp.json())
        assert parsed_case.applicant_raw_ref is None

    # GET /api/cases/{id}?reveal_pii=true with X-User-Role: kyc_analyst MUST reveal raw applicant & ocr_text
    analyst_resp = api_client.get(
        f"/api/cases/{case_id}?reveal_pii=true",
        headers={"X-User-Role": "kyc_analyst"},
    )
    assert analyst_resp.status_code == 200
    analyst_case = Case.model_validate(analyst_resp.json())
    assert analyst_case.applicant_raw_ref is not None
    assert analyst_case.applicant_masked["name"] == "Zephyr Qwertyuiop"
    assert analyst_case.applicant_masked["dob"] == "1993-04-27"
    assert analyst_case.applicant_masked["ip_address"] == "203.0.113.77"
    analyst_ocr_texts = [
        str(sig.get("details", {}).get("ocr_text", ""))
        for sig in analyst_case.artifacts.get("signal_results", [])
        if isinstance(sig, dict) and sig.get("details", {}).get("ocr_text")
    ]
    assert any("AaravMehta" in txt for txt in analyst_ocr_texts)

    # Feedback response must remain redacted
    fb_resp = api_client.post(
        f"/api/cases/{case_id}/feedback",
        json={
            "analyst_id": "analyst_pii_check",
            "action": "approve",
            "ground_truth_label": 0,
            "reason": "Checking feedback PII masking",
            "override_agent": True,
        },
    )
    assert fb_resp.status_code == 200
    for tok in forbidden_tokens:
        assert tok not in fb_resp.text, f"Raw PII token {tok!r} leaked in POST /feedback"

    # Checker endpoint must reject non-pending_checker cases, role='maker', and applicant role
    non_pending = api_client.post(
        f"/api/cases/{case_id}/checker",
        json={
            "actor_id": "checker_other_1",
            "role": "checker",
            "decision": "confirm",
            "notes": "Should fail because status is approved",
        },
    )
    assert non_pending.status_code == 400

    # Report JSON must remain completely redacted
    rep_resp = api_client.get(f"/api/reports/{case_id}.json")
    assert rep_resp.status_code == 200
    for tok in forbidden_tokens:
        assert tok not in rep_resp.text, f"Raw PII token {tok!r} leaked in GET /api/reports/{case_id}.json"

    # Verify all 3 demo scenarios mask cardholder OCR names across demo, case detail, and report JSON
    for scenario_id, ocr_name, masked_ocr_name in (
        ("demo_genuine", "AaravMehta", "NAME | A*********"),
        ("demo_forged_id", "Riya Sharma", "NAME | R*** S*****"),
        ("demo_mule_ring", "VikramKulkarni", "NAME | V*************"),
    ):
        demo_resp = api_client.post(f"/api/demo/run/{scenario_id}")
        assert demo_resp.status_code == 200
        assert ocr_name not in demo_resp.text, f"OCR name {ocr_name!r} leaked in demo {scenario_id}"
        demo_obj = SessionSubmitResponse.model_validate(demo_resp.json())
        doc_sigs = [s for s in demo_obj.signal_results if s.details.get("ocr_text")]
        assert doc_sigs and masked_ocr_name in str(doc_sigs[0].details["ocr_text"])

        demo_case_resp = api_client.get(f"/api/cases/{demo_obj.case_id}")
        assert demo_case_resp.status_code == 200
        assert ocr_name not in demo_case_resp.text

        demo_rep_resp = api_client.get(f"/api/reports/{demo_obj.case_id}.json")
        assert demo_rep_resp.status_code == 200
        assert ocr_name not in demo_rep_resp.text

        # Authorized kyc_analyst with reveal_pii=true still sees raw ocr_text
        demo_analyst_resp = api_client.get(
            f"/api/cases/{demo_obj.case_id}?reveal_pii=true",
            headers={"X-User-Role": "kyc_analyst"},
        )
        assert demo_analyst_resp.status_code == 200
        assert ocr_name in demo_analyst_resp.text

    # Verify demo_mule_ring masks shared_entities.ip and subnet across demo, case detail, and report
    mule_resp = api_client.post("/api/demo/run/demo_mule_ring")
    assert mule_resp.status_code == 200
    assert "198.51.100.14" not in mule_resp.text
    assert "198.51.100.0" not in mule_resp.text
    assert "9800003003" not in mule_resp.text
    assert "TQXCX5841M" not in mule_resp.text
    assert "VikramKulkarni" not in mule_resp.text
    mule_obj = SessionSubmitResponse.model_validate(mule_resp.json())
    graph_sigs = [s for s in mule_obj.signal_results if s.detector_name == "graph_link_analysis_v1"]
    assert graph_sigs and "198.51.*.*" in graph_sigs[0].details.get("shared_entities", {}).get("ip", [])

    mule_case_resp = api_client.get(f"/api/cases/{mule_obj.case_id}")
    assert mule_case_resp.status_code == 200
    assert "198.51.100.14" not in mule_case_resp.text
    assert "TQXCX5841M" not in mule_case_resp.text
    assert "VikramKulkarni" not in mule_case_resp.text

    mule_rep_resp = api_client.get(f"/api/reports/{mule_obj.case_id}.json")
    assert mule_rep_resp.status_code == 200
    assert "198.51.100.14" not in mule_rep_resp.text
    assert "198.51.100.0" not in mule_rep_resp.text
    assert "VikramKulkarni" not in mule_rep_resp.text

    # On a pending_checker case, verify role='maker', X-User-Role: applicant, blank actor_id, and whitespace self-check are rejected
    fb_pend = api_client.post(
        f"/api/cases/{mule_obj.case_id}/feedback",
        json={
            "analyst_id": "maker_guard_1",
            "action": "reject",
            "ground_truth_label": 1,
            "reason": "Route to pending_checker for guard test",
            "override_agent": False,
        },
    )
    assert fb_pend.status_code == 200
    assert CaseActionResponse.model_validate(fb_pend.json()).case.status == CaseStatus.PENDING_CHECKER

    wrong_role_body = api_client.post(
        f"/api/cases/{mule_obj.case_id}/checker",
        json={
            "actor_id": "checker_guard_2",
            "role": "maker",
            "decision": "confirm",
            "notes": "Should reject maker role",
        },
    )
    assert wrong_role_body.status_code == 400

    applicant_hdr = api_client.post(
        f"/api/cases/{mule_obj.case_id}/checker",
        headers={"X-User-Role": "applicant"},
        json={
            "actor_id": "checker_guard_2",
            "role": "checker",
            "decision": "confirm",
            "notes": "Should reject applicant header",
        },
    )
    assert applicant_hdr.status_code == 400

    blank_actor = api_client.post(
        f"/api/cases/{mule_obj.case_id}/checker",
        json={
            "actor_id": "   ",
            "role": "checker",
            "decision": "confirm",
            "notes": "Should reject blank actor_id",
        },
    )
    assert blank_actor.status_code == 400

    padded_self_check = api_client.post(
        f"/api/cases/{mule_obj.case_id}/checker",
        json={
            "actor_id": "  maker_guard_1  ",
            "role": "checker",
            "decision": "confirm",
            "notes": "Should reject padded self-approval",
        },
    )
    assert padded_self_check.status_code == 400
