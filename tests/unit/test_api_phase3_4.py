"""Phase 3 & 4 FastAPI integration tests against an isolated SQLite database."""

from __future__ import annotations

import base64
import json
import os
import re
import zlib
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.api.main import create_app
from app.contracts.schemas import (
    AuditLogEntry,
    BusinessMetrics,
    DecisionAction,
    FairnessDriftResponse,
    GraphResponse,
    LearningMetrics,
    ModelCard,
    Policy,
    PolicySimulationResponse,
    PolicyStatus,
    ProductType,
    RetentionConfig,
    RetrainResponse,
    SessionSubmitResponse,
    WebhookConfig,
)
from app.decision.fusion import LEARNED_DIR

PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEMO_GENUINE_DIR = PROJECT_ROOT / "tests" / "fixtures" / "demos" / "demo_genuine"
DEMO_FORGED_DIR = PROJECT_ROOT / "tests" / "fixtures" / "demos" / "demo_forged_id"


def _b64(path: Path) -> str:
    return base64.b64encode(path.read_bytes()).decode("ascii")


def _extract_pdf_text_bytes(pdf_bytes: bytes) -> bytes:
    """Decompress FlateDecode PDF streams so text assertions inspect rendered PDF content."""
    parts = [pdf_bytes]
    for stream in re.findall(rb"stream[\r\n]+(.*?)[\r\n]+endstream", pdf_bytes, re.DOTALL):
        try:
            parts.append(zlib.decompress(stream))
        except zlib.error:
            parts.append(stream)
    return b"\n".join(parts)


@pytest.fixture(scope="module")
def api_client(tmp_path_factory: pytest.TempPathFactory):
    """Isolated TestClient backed by a temporary SQLite DB for Phase 3 & 4 endpoints."""
    db_dir = tmp_path_factory.mktemp("phase3_4_api_db")
    db_path = db_dir / "sentinel_phase3_4.db"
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


def test_pdf_report_endpoint_and_pii_masking(api_client: TestClient) -> None:
    payload_meta = json.loads((DEMO_GENUINE_DIR / "payload.json").read_text(encoding="utf-8"))
    req_body = {
        "product_type": "savings_account",
        "applicant_name": "Zephyr Qwertyuiop",
        "dob": "1993-04-27",
        "id_type": "pan",
        "id_number": "ZPQWE9876K",
        "phone": "+919876543210",
        "device_id": "dev_pdf_canary_001",
        "ip_address": "203.0.113.77",
        "lighting_segment": "normal",
        "device_class": "desktop",
        "region": "IN-MH",
        "challenge_id": "chal_det_001",
        "challenge_response": "DET-BLINK-4829",
        "deterministic_test_mode": True,
        "selfie_b64": _b64(DEMO_GENUINE_DIR / "selfie.png"),
        "video_frames_b64": [
            _b64(DEMO_GENUINE_DIR / rel) for rel in payload_meta["frame_paths"]
        ],
        "id_image_b64": _b64(DEMO_GENUINE_DIR / "id_card.jpg"),
    }
    sess_resp = api_client.post("/api/sessions", json=req_body)
    assert sess_resp.status_code == 200
    sess = SessionSubmitResponse.model_validate(sess_resp.json())

    pdf_resp = api_client.get(f"/api/reports/{sess.case_id}.pdf")
    assert pdf_resp.status_code == 200
    assert pdf_resp.headers.get("content-type", "").startswith("application/pdf")
    assert f"report_{sess.case_id}.pdf" in pdf_resp.headers.get("content-disposition", "")
    assert pdf_resp.content.startswith(b"%PDF-")
    assert len(pdf_resp.content) > 1000

    searchable_pdf = _extract_pdf_text_bytes(pdf_resp.content).decode("latin-1", errors="ignore")
    assert sess.case_id in searchable_pdf
    assert "SentinelKYC" in searchable_pdf

    for raw_pii in (
        "Zephyr Qwertyuiop",
        "ZPQWE9876K",
        "JFZAL7988U",
        "1993-04-27",
        "9876543210",
        "203.0.113.77",
        "AaravMehta",
    ):
        assert raw_pii not in searchable_pdf, f"Raw PII token {raw_pii!r} leaked in PDF report"

    missing_resp = api_client.get("/api/reports/case_does_not_exist.pdf")
    assert missing_resp.status_code == 404


def test_graph_endpoints_filtering_masking_and_404(api_client: TestClient) -> None:
    full_resp = api_client.get("/api/graph")
    assert full_resp.status_code == 200
    graph_all = GraphResponse.model_validate(full_resp.json())
    assert len(graph_all.nodes) > 0
    assert len(graph_all.edges) > 0
    assert graph_all.total_cases > 0
    assert graph_all.total_clusters >= 6
    assert len(graph_all.suspicious_clusters) >= 6

    # IP and case node labels must remain masked
    raw_ipv4_re = re.compile(r"^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$")
    ip_nodes = [n for n in graph_all.nodes if n.node_type == "ip"]
    assert ip_nodes
    for ip_node in ip_nodes:
        assert not raw_ipv4_re.match(ip_node.label), f"Unmasked IP node label: {ip_node.label}"
        assert "*.*" in ip_node.label

    case_nodes = [n for n in graph_all.nodes if n.node_type == "case"]
    assert case_nodes
    for c_node in case_nodes[:20]:
        assert "*" in c_node.label

    # suspicious_only=true filtering
    susp_resp = api_client.get("/api/graph?suspicious_only=true")
    assert susp_resp.status_code == 200
    graph_susp = GraphResponse.model_validate(susp_resp.json())
    assert len(graph_susp.nodes) > 0
    assert len(graph_susp.nodes) < len(graph_all.nodes)
    susp_case_nodes = [n for n in graph_susp.nodes if n.node_type == "case"]
    assert susp_case_nodes
    assert all(n.suspicious for n in susp_case_nodes)

    # Inspect a suspicious case node and an IP node
    target_case = susp_case_nodes[0]
    case_node_resp = api_client.get(f"/api/graph/node/{target_case.node_id}")
    assert case_node_resp.status_code == 200
    case_node_data = case_node_resp.json()
    assert case_node_data["node"]["node_id"] == target_case.node_id
    assert len(case_node_data["neighbors"]) >= 1
    assert len(case_node_data["linked_cases"]) >= 1
    assert case_node_data["cluster_summary"] is not None

    susp_ip_nodes = [n for n in graph_susp.nodes if n.node_type == "ip"]
    assert susp_ip_nodes
    ip_node_resp = api_client.get(f"/api/graph/node/{susp_ip_nodes[0].node_id}")
    assert ip_node_resp.status_code == 200
    ip_node_data = ip_node_resp.json()
    assert "*.*" in ip_node_data["node"]["label"]
    assert not raw_ipv4_re.match(ip_node_data["node"]["label"])

    # Unknown node returns 404
    not_found = api_client.get("/api/graph/node/nonexistent_node_999")
    assert not_found.status_code == 404


def test_active_learning_persistence_across_restart_and_retrain(
    tmp_path: Path,
) -> None:
    db_file = tmp_path / "phase3_4_restart.db"
    prev_env = os.environ.get("SENTINEL_DB_PATH")
    os.environ["SENTINEL_DB_PATH"] = str(db_file)
    before_artifacts = set(LEARNED_DIR.glob("fusion_v1.*.joblib"))

    try:
        payload_meta = json.loads((DEMO_GENUINE_DIR / "payload.json").read_text(encoding="utf-8"))
        base_req = {
            "product_type": "savings_account",
            "applicant_name": payload_meta["applicant_name"],
            "dob": payload_meta["dob"],
            "id_type": payload_meta["id_type"],
            "id_number": payload_meta["id_number"],
            "device_id": "dev_restart_ring_qa_01",
            "ip_address": "198.51.100.201",
            "lighting_segment": "normal",
            "device_class": "desktop",
            "region": "IN-MH",
            "challenge_id": "chal_det_001",
            "challenge_response": "DET-BLINK-4829",
            "deterministic_test_mode": True,
            "selfie_b64": _b64(DEMO_GENUINE_DIR / "selfie.png"),
            "video_frames_b64": [
                _b64(DEMO_GENUINE_DIR / rel) for rel in payload_meta["frame_paths"]
            ],
            "id_image_b64": _b64(DEMO_GENUINE_DIR / "id_card.jpg"),
        }

        # 1. Start app instance #1, create two linked sessions, propagate feedback, retrain
        with TestClient(create_app()) as client1:
            anchor_resp = client1.post(
                "/api/sessions",
                json={**base_req, "phone": "+919811223301"},
            )
            assert anchor_resp.status_code == 200
            anchor = SessionSubmitResponse.model_validate(anchor_resp.json())

            peer_resp = client1.post(
                "/api/sessions",
                json={**base_req, "phone": "+919811223302"},
            )
            assert peer_resp.status_code == 200
            peer = SessionSubmitResponse.model_validate(peer_resp.json())
            assert anchor.case_id in peer.linked_case_ids

            p_before = peer.decision.p_fraud

            fb_resp = client1.post(
                f"/api/cases/{anchor.case_id}/feedback",
                json={
                    "analyst_id": "analyst_ring_qa",
                    "action": "reject",
                    "ground_truth_label": 1,
                    "reason": "Confirmed linked mule-ring fraud ring",
                    "override_agent": True,
                },
            )
            assert fb_resp.status_code == 200
            fb_data = fb_resp.json()
            assert peer.case_id in fb_data["propagated_case_ids"]

            peer_after_resp = client1.get(f"/api/cases/{peer.case_id}")
            assert peer_after_resp.status_code == 200
            p_after = float(peer_after_resp.json()["decision"]["p_fraud"])
            assert p_after - p_before >= 0.05, (
                f"Expected peer p_fraud shift >= 0.05, got {p_after - p_before:.4f} "
                f"(before={p_before:.4f}, after={p_after:.4f})"
            )

            lm_before_restart = LearningMetrics.model_validate(
                client1.get("/api/learning/metrics").json()
            )
            assert lm_before_restart.total_feedback_count >= 1
            assert lm_before_restart.override_count >= 1
            assert lm_before_restart.example_shifted_case is not None
            assert float(lm_before_restart.example_shifted_case["delta"]) >= 0.05

            retrain_resp = client1.post("/api/learning/retrain")
            assert retrain_resp.status_code == 200
            retrained = RetrainResponse.model_validate(retrain_resp.json())
            assert retrained.champion_version
            assert retrained.candidate_version
            assert retrained.candidate_metrics.eval_sample_count > 0
            assert 0.8 <= retrained.champion_metrics.auc <= 1.0

            peer_post_retrain = client1.get(f"/api/cases/{peer.case_id}")
            assert peer_post_retrain.status_code == 200
            p_persisted_expected = float(peer_post_retrain.json()["decision"]["p_fraud"])
            assert p_persisted_expected - p_before >= 0.05

        # 2. Recreate create_app() on the SAME SQLite file and verify persistence across restart
        with TestClient(create_app()) as client2:
            peer_reloaded_resp = client2.get(f"/api/cases/{peer.case_id}")
            assert peer_reloaded_resp.status_code == 200
            p_reloaded = float(peer_reloaded_resp.json()["decision"]["p_fraud"])
            assert p_reloaded == pytest.approx(p_persisted_expected, abs=1e-4)
            assert p_reloaded - p_before >= 0.05

            lm_after_restart = LearningMetrics.model_validate(
                client2.get("/api/learning/metrics").json()
            )
            assert lm_after_restart.total_feedback_count >= 1
            assert lm_after_restart.example_shifted_case is not None
            assert lm_after_restart.current_model_version == retrained.champion_version
            assert len(lm_after_restart.history) >= 2
    finally:
        for artifact in set(LEARNED_DIR.glob("fusion_v1.*.joblib")) - before_artifacts:
            artifact.unlink(missing_ok=True)
        if prev_env is None:
            os.environ.pop("SENTINEL_DB_PATH", None)
        else:
            os.environ["SENTINEL_DB_PATH"] = prev_env


def test_policy_console_simulation_and_maker_checker(api_client: TestClient) -> None:
    list_resp = api_client.get("/api/policies")
    assert list_resp.status_code == 200
    policies = [Policy.model_validate(item) for item in list_resp.json()]
    active_products = {p.product_type for p in policies if p.status == PolicyStatus.ACTIVE}
    assert active_products == {
        ProductType.SAVINGS_ACCOUNT,
        ProductType.LOAN,
        ProductType.WALLET,
    }

    prior_loan = next(
        p for p in policies if p.product_type == ProductType.LOAN and p.status == PolicyStatus.ACTIVE
    )

    sim_req = {
        "product_type": "loan",
        "thresholds": {
            "approve_below": 0.20,
            "recapture_below": 0.40,
            "live_agent_below": 0.60,
            "human_review_below": 0.80,
            "uncertainty_escalation_threshold": 0.22,
        },
        "cost_weights": {
            "missed_fraud": 65000.0,
            "false_reject": 2500.0,
            "manual_review": 200.0,
            "recapture": 45.0,
            "live_agent_call": 280.0,
        },
    }
    sim_resp = api_client.post("/api/policies/simulate", json=sim_req)
    assert sim_resp.status_code == 200
    sim = PolicySimulationResponse.model_validate(sim_resp.json())
    assert 0.0 <= sim.fraud_caught_rate <= 1.0
    assert 0.0 <= sim.false_reject_rate <= 1.0
    assert 0.0 <= sim.manual_review_rate <= 1.0
    assert sim.evaluated_count > 0

    propose_resp = api_client.post(
        "/api/policies",
        json={
            **sim_req,
            "rules": [],
            "shadow_mode": False,
            "created_by": "risk_maker_qa",
            "notes": "Tighten loan thresholds in QA test",
        },
    )
    assert propose_resp.status_code == 201
    proposed = Policy.model_validate(propose_resp.json())
    assert proposed.status == PolicyStatus.PENDING_APPROVAL
    assert proposed.created_by == "risk_maker_qa"

    # Self-approval must be rejected
    self_approve = api_client.post(
        f"/api/policies/{proposed.version}/approve",
        json={
            "approved_by": "risk_maker_qa",
            "decision": "approve",
            "notes": "Attempt self-approval",
        },
    )
    assert self_approve.status_code == 400

    # Second distinct actor activates proposed policy & archives prior active policy
    valid_approve = api_client.post(
        f"/api/policies/{proposed.version}/approve",
        json={
            "approved_by": "risk_checker_qa",
            "decision": "approve",
            "notes": "Approved after simulation verification",
        },
    )
    assert valid_approve.status_code == 200
    activated = Policy.model_validate(valid_approve.json())
    assert activated.status == PolicyStatus.ACTIVE
    assert activated.approved_by == "risk_checker_qa"

    loan_policies_resp = api_client.get("/api/policies?product_type=loan")
    assert loan_policies_resp.status_code == 200
    loan_policies = {p.version: p for p in (Policy.model_validate(x) for x in loan_policies_resp.json())}
    assert loan_policies[prior_loan.version].status == PolicyStatus.ARCHIVED
    assert loan_policies[activated.version].status == PolicyStatus.ACTIVE


def test_business_governance_fairness_webhooks_retention_and_shadow_mode(
    api_client: TestClient,
) -> None:
    # 1. Business metrics & assumptions persistence
    bm_resp = api_client.get("/api/business/metrics")
    assert bm_resp.status_code == 200
    bm_init = BusinessMetrics.model_validate(bm_resp.json())
    assert bm_init.assumptions.monthly_applications > 0

    updated_assumptions = bm_init.assumptions.model_dump()
    updated_assumptions["monthly_applications"] = 100000
    updated_assumptions["avg_fraud_loss_inr"] = 60000.0
    put_bm = api_client.put("/api/business/assumptions", json=updated_assumptions)
    assert put_bm.status_code == 200
    bm_updated = BusinessMetrics.model_validate(put_bm.json())
    assert bm_updated.assumptions.monthly_applications == 100000
    assert bm_updated.assumptions.avg_fraud_loss_inr == 60000.0
    assert BusinessMetrics.model_validate(
        api_client.get("/api/business/metrics").json()
    ).assumptions.monthly_applications == 100000

    # 2. Model Card
    mc_resp = api_client.get("/api/governance/model-card")
    assert mc_resp.status_code == 200
    mc = ModelCard.model_validate(mc_resp.json())
    assert "RBI" in mc.regulatory_context_note
    assert "DPDP" in mc.regulatory_context_note
    assert mc.eval_metrics.auc >= 0.80

    # 3. Audit Log (redacted)
    audit_resp = api_client.get("/api/governance/audit-log?limit=50")
    assert audit_resp.status_code == 200
    logs = [AuditLogEntry.model_validate(item) for item in audit_resp.json()]
    assert len(logs) >= 1
    assert "ZPQWE9876K" not in audit_resp.text
    assert "203.0.113.77" not in audit_resp.text

    # 4. Fairness & Drift across lighting, device_class, region
    fd_resp = api_client.get("/api/governance/fairness-drift")
    assert fd_resp.status_code == 200
    fd = FairnessDriftResponse.model_validate(fd_resp.json())
    axes_present = {seg.segment_axis for seg in fd.segments}
    assert axes_present == {"lighting", "device_class", "region"}

    # 5. Webhooks CRUD
    wh_create = api_client.post(
        "/api/webhooks",
        json={
            "url": "https://siem.example.internal/hooks/sentinel",
            "events": ["reject", "high_risk", "ring_detected"],
            "enabled": True,
            "secret": "super_secret_token_9988",
        },
    )
    assert wh_create.status_code == 201
    wh = WebhookConfig.model_validate(wh_create.json())
    assert wh.secret_masked == "****9988"

    wh_list = [WebhookConfig.model_validate(w) for w in api_client.get("/api/webhooks").json()]
    assert any(w.webhook_id == wh.webhook_id for w in wh_list)

    wh_del = api_client.delete(f"/api/webhooks/{wh.webhook_id}")
    assert wh_del.status_code == 200
    assert wh_del.json()["deleted"] is True
    assert all(
        w["webhook_id"] != wh.webhook_id for w in api_client.get("/api/webhooks").json()
    )

    # 6. Retention config GET/PUT
    ret_get = api_client.get("/api/governance/retention")
    assert ret_get.status_code == 200
    ret = RetentionConfig.model_validate(ret_get.json())
    ret_upd_payload = ret.model_dump(mode="json")
    ret_upd_payload["raw_pii_retention_days"] = 14
    ret_upd_payload["updated_by"] = "compliance_auditor_qa"
    ret_put = api_client.put("/api/governance/retention", json=ret_upd_payload)
    assert ret_put.status_code == 200
    assert RetentionConfig.model_validate(ret_put.json()).raw_pii_retention_days == 14
    assert (
        RetentionConfig.model_validate(api_client.get("/api/governance/retention").json())
        .raw_pii_retention_days
        == 14
    )

    # 7. Shadow Mode populates decision.shadow_would_have_done while approving onboarding
    forged_meta = json.loads((DEMO_FORGED_DIR / "payload.json").read_text(encoding="utf-8"))
    shadow_resp = api_client.post(
        "/api/sessions",
        json={
            "product_type": "savings_account",
            "applicant_name": forged_meta["applicant_name"],
            "dob": forged_meta["dob"],
            "id_type": forged_meta["id_type"],
            "id_number": forged_meta["id_number"],
            "phone": forged_meta["phone"],
            "device_id": "dev_shadow_qa_01",
            "ip_address": "10.240.77.99",
            "deterministic_test_mode": True,
            "selfie_b64": _b64(DEMO_FORGED_DIR / "selfie.png"),
            "video_frames_b64": [
                _b64(DEMO_FORGED_DIR / rel) for rel in forged_meta["frame_paths"]
            ],
            "id_image_b64": _b64(DEMO_FORGED_DIR / "id_card.jpg"),
            "shadow_mode": True,
        },
    )
    assert shadow_resp.status_code == 200
    shadow_parsed = SessionSubmitResponse.model_validate(shadow_resp.json())
    assert shadow_parsed.decision.action == DecisionAction.APPROVE
    assert shadow_parsed.decision.shadow_would_have_done in (
        DecisionAction.HUMAN_REVIEW,
        DecisionAction.REJECT,
        DecisionAction.LIVE_AGENT_CALL,
        DecisionAction.RE_CAPTURE,
    )
