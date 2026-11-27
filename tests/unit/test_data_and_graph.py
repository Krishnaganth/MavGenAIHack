"""Phase 1 unit tests for synthetic data/fixtures, SQLite persistence, audit chain, velocity & graph."""

from __future__ import annotations

import hashlib
import json
import sqlite3
from datetime import timedelta
from pathlib import Path

import pytest

from app.contracts.schemas import ProductType, utc_now
from app.db.database import Database
from app.db.repository import Repository
from app.graph.link_analysis import LinkAnalyzer
from app.graph.velocity import compute_velocity

PROJECT_ROOT = Path(__file__).resolve().parents[2]
SAMPLES_DIR = PROJECT_ROOT / "data" / "samples"
FIXTURES_DIR = PROJECT_ROOT / "tests" / "fixtures"


def _sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def test_samples_and_fixtures_exist_and_are_identical() -> None:
    assert SAMPLES_DIR.exists()
    assert FIXTURES_DIR.exists()

    # Check required counts in manifests
    liv_manifest = json.loads((SAMPLES_DIR / "liveness" / "manifest.json").read_text(encoding="utf-8"))
    assert liv_manifest["synthetic"] is True
    assert liv_manifest["genuine_count"] >= 40
    assert liv_manifest["fake_count"] >= 40
    assert len(liv_manifest["samples"]) >= 80
    for s in liv_manifest["samples"]:
        assert len(s["frames"]) >= 1
        for fp in s["frames"]:
            assert (SAMPLES_DIR / "liveness" / fp).exists()

    doc_manifest = json.loads((SAMPLES_DIR / "documents" / "manifest.json").read_text(encoding="utf-8"))
    assert doc_manifest["synthetic"] is True
    assert doc_manifest["clean_count"] >= 30
    assert doc_manifest["tampered_count"] >= 30
    assert len(doc_manifest["samples"]) >= 60
    for s in doc_manifest["samples"]:
        assert (SAMPLES_DIR / "documents" / s["doc_path"]).exists()
        assert (SAMPLES_DIR / "documents" / s["selfie_path"]).exists()

    apps_data = json.loads((SAMPLES_DIR / "applications_500.json").read_text(encoding="utf-8"))
    assert apps_data["synthetic"] is True
    assert apps_data["total_records"] == 500
    assert len(apps_data["records"]) == 500
    assert apps_data["ring_count"] >= 6

    demo_manifest = json.loads((SAMPLES_DIR / "demos" / "manifest.json").read_text(encoding="utf-8"))
    assert len(demo_manifest["scenarios"]) == 3
    assert {sc["scenario_id"] for sc in demo_manifest["scenarios"]} == {
        "demo_genuine",
        "demo_forged_id",
        "demo_mule_ring",
    }

    # Verify data/samples/ and tests/fixtures/ have identical relative paths and file contents
    sample_files = sorted(
        p.relative_to(SAMPLES_DIR) for p in SAMPLES_DIR.rglob("*") if p.is_file()
    )
    fixture_files = sorted(
        p.relative_to(FIXTURES_DIR) for p in FIXTURES_DIR.rglob("*") if p.is_file()
    )
    assert sample_files == fixture_files
    for rel in sample_files:
        assert _sha256_file(SAMPLES_DIR / rel) == _sha256_file(FIXTURES_DIR / rel), (
            f"Mismatch between data/samples/{rel} and tests/fixtures/{rel}"
        )


def test_sqlite_seeding_and_audit_log_immutability(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "sentinel_isolated.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))

    repo = Repository()
    assert Path(repo.db.db_path) == db_file.resolve()

    seeded = repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")
    assert seeded == 500
    # Second seed call must be idempotent
    assert repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json") == 0

    with repo.db.connection() as conn:
        app_cnt = conn.execute("SELECT COUNT(*) FROM applications").fetchone()[0]
        case_cnt = conn.execute("SELECT COUNT(*) FROM cases").fetchone()[0]
    assert app_cnt == 500
    assert case_cnt == 500

    # Active product policies exist for all 3 products
    for prod in (ProductType.SAVINGS_ACCOUNT, ProductType.LOAN, ProductType.WALLET):
        pol = repo.get_active_policy(prod)
        assert pol.product_type == prod

    # Append extra audit log entries and verify hash chain
    repo.append_audit_log(
        event_type="qa_check",
        actor_id="qa_tester",
        actor_role="compliance_auditor",
        entity_type="system",
        entity_id="db_seed",
        summary="Verified 500 seeded applications.",
        details={"count": 500},
    )
    assert repo.verify_audit_chain() is True

    # Verify UPDATE and DELETE on audit_log are blocked by SQLite triggers
    with pytest.raises(sqlite3.DatabaseError, match="append-only and immutable"):
        with repo.db.connection() as conn:
            conn.execute("UPDATE audit_log SET summary = 'tampered' WHERE seq = 1")

    with pytest.raises(sqlite3.DatabaseError, match="append-only and immutable"):
        with repo.db.connection() as conn:
            conn.execute("DELETE FROM audit_log WHERE seq = 1")

    assert repo.verify_audit_chain() is True


def test_sliding_window_velocity_1h_24h_7d(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "velocity_test.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()

    now = utc_now()
    shared_dev = "dev_vel_burst_01"
    shared_ip = "198.51.100.77"
    shared_phone = "ph_vel_burst_01"

    offsets = [
        ("v1", timedelta(minutes=15)),   # in 1h, 24h, 7d
        ("v2", timedelta(minutes=45)),   # in 1h, 24h, 7d
        ("v3", timedelta(hours=6)),      # in 24h, 7d
        ("v4", timedelta(days=3)),       # in 7d
        ("v5", timedelta(days=10)),      # outside 7d
    ]
    for tag, delta in offsets:
        repo.save_application(
            application_id=f"app_{tag}",
            case_id=f"case_{tag}",
            session_id=f"sess_{tag}",
            product_type="wallet",
            applicant_name="Velocity Test",
            applicant_name_masked="V******* T***",
            dob="1992-01-01",
            id_type="pan",
            id_number_masked="****1234A",
            device_hash=shared_dev,
            ip_address=shared_ip,
            phone_hash=shared_phone,
            face_cluster_id=f"fc_{tag}",
            doc_template_hash=f"dt_{tag}",
            created_at=now - delta,
        )

    vel = compute_velocity(
        repo,
        device_hash=shared_dev,
        ip_address=shared_ip,
        phone_hash=shared_phone,
        as_of=now,
        include_self=False,
    )
    assert vel.device_velocity_1h == 2
    assert vel.device_velocity_24h == 3
    assert vel.device_velocity_7d == 4

    assert vel.ip_velocity_1h == 2
    assert vel.ip_velocity_24h == 3
    assert vel.ip_velocity_7d == 4

    assert vel.phone_velocity_1h == 2
    assert vel.phone_velocity_24h == 3
    assert vel.phone_velocity_7d == 4

    assert vel.velocity_risk_score > 0.40
    sig = vel.to_signal_result()
    assert sig.detector_name == "velocity_rules_v1"
    assert sig.score == vel.velocity_risk_score


def test_mule_ring_cluster_detection_and_feedback_propagation(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "graph_test.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))

    repo = Repository()
    repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")

    analyzer = LinkAnalyzer(repo)
    risks_before, case_to_cluster, clusters = analyzer.compute_propagated_risk(persist=True)
    assert len(clusters) >= 6, f"Expected >= 6 planted mule-ring clusters, got {len(clusters)}"

    # Verify all 6 planted ring IDs appear in suspicious cluster members
    with repo.db.connection() as conn:
        planted_rows = conn.execute(
            "SELECT case_id, planted_ring_id FROM applications WHERE is_ring_member = 1"
        ).fetchall()
    planted_by_ring: dict[str, list[str]] = {}
    for r in planted_rows:
        planted_by_ring.setdefault(r["planted_ring_id"], []).append(r["case_id"])
    assert len(planted_by_ring) == 6

    for ring_id, member_cids in planted_by_ring.items():
        assigned_clusters = {case_to_cluster.get(cid) for cid in member_cids}
        assigned_clusters.discard(None)
        assert len(assigned_clusters) >= 1, f"Planted {ring_id} was not detected in any cluster"

    graph_resp = analyzer.build_graph_response(suspicious_only=True, limit_cases=100)
    assert graph_resp.total_clusters >= 6
    assert len(graph_resp.nodes) > 0 and len(graph_resp.edges) > 0

    # Node inspection works on both case node and shared device node
    ring1_members = sorted(planted_by_ring["ring_1"])
    inspected_case = analyzer.inspect_node(ring1_members[0])
    assert inspected_case is not None
    assert inspected_case["node"]["suspicious"] is True
    assert len(inspected_case["linked_cases"]) >= 4

    inspected_dev = analyzer.inspect_node("device:dev_ring1_shared")
    assert inspected_dev is not None
    assert inspected_dev["node"]["node_type"] == "device"
    assert len(inspected_dev["linked_cases"]) >= 5

    # Feedback propagation shifts linked ring peer risk upward and persists across DB reload
    anchor_cid = ring1_members[0]
    peer_cid = ring1_members[1]
    peer_risk_before = risks_before[peer_cid]

    linked = analyzer.apply_feedback_propagation(anchor_cid, label=1)
    assert peer_cid in linked

    # Reload from disk with fresh Database/Repository
    reloaded_repo = Repository(Database(db_file))
    peer_risk_after = reloaded_repo.get_case_propagated_risk(peer_cid)
    assert peer_risk_after is not None
    shift = peer_risk_after - peer_risk_before
    assert shift >= 0.05, (
        f"Expected propagated risk shift >= 0.05 on {peer_cid}, got {shift:.4f} "
        f"(before={peer_risk_before:.4f}, after={peer_risk_after:.4f})"
    )
