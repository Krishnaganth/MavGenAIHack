"""Unit tests for PostgreSQL/Supabase translation, Clerk JWT auth, and cv2-free fallback."""

from __future__ import annotations

import os
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from io import BytesIO
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import rsa
from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

from app.api import auth as auth_mod
from app.api.main import create_app
from app.db.database import (
    PROJECT_ROOT,
    SCHEMA_SQL,
    SUPABASE_SCHEMA_PATH,
    Database,
    _PgConnectionCompat,
    _normalize_pg_dsn,
    _split_sql_statements,
    _translate_sql_for_postgres,
)
from app.db.repository import Repository


def test_translate_sql_for_postgres_placeholders_and_insert_or_ignore() -> None:
    sql_q = "SELECT * FROM cases WHERE status = ? AND note = 'is this ok? really?''yes' AND priority = ?"
    translated = _translate_sql_for_postgres(sql_q)
    assert translated == (
        "SELECT * FROM cases WHERE status = %s AND note = 'is this ok? really?''yes' AND priority = %s"
    )

    sql_ins = "INSERT OR IGNORE INTO graph_links (source_id, target_id, edge_type) VALUES (?, ?, ?)"
    translated_ins = _translate_sql_for_postgres(sql_ins)
    assert translated_ins == (
        "INSERT INTO graph_links (source_id, target_id, edge_type) VALUES (%s, %s, %s) ON CONFLICT DO NOTHING"
    )

    sql_ins_semi = "  insert or ignore into policies (version, status) values (?, ?);  "
    translated_semi = _translate_sql_for_postgres(sql_ins_semi)
    assert translated_semi == "  INSERT INTO policies (version, status) values (%s, %s) ON CONFLICT DO NOTHING;"


def test_normalize_pg_dsn_and_split_sql_statements() -> None:
    remote = _normalize_pg_dsn("postgres://user:pass@aws-0-ap-south-1.pooler.supabase.com:6543/postgres")
    assert remote.startswith("postgresql://")
    assert "sslmode=require" in remote

    local = _normalize_pg_dsn("postgresql://postgres:postgres@localhost:5432/sentinel")
    assert "sslmode" not in local

    schema_text = SUPABASE_SCHEMA_PATH.read_text(encoding="utf-8")
    stmts = _split_sql_statements(schema_text)
    assert any("prevent_audit_log_mutation()" in s and "RAISE EXCEPTION" in s for s in stmts)
    assert any("trg_audit_log_no_update_delete" in s for s in stmts)


def test_supabase_schema_contains_all_sqlite_tables_and_trigger() -> None:
    assert SUPABASE_SCHEMA_PATH.is_file()
    pg_schema = SUPABASE_SCHEMA_PATH.read_text(encoding="utf-8")

    sqlite_tables = set(
        re.findall(r"CREATE TABLE IF NOT EXISTS\s+([a-zA-Z_][a-zA-Z0-9_]*)", SCHEMA_SQL)
    )
    pg_tables = set(
        re.findall(r"CREATE TABLE IF NOT EXISTS\s+([a-zA-Z_][a-zA-Z0-9_]*)", pg_schema)
    )
    assert sqlite_tables, "Expected tables in SQLite SCHEMA_SQL"
    assert sqlite_tables.issubset(pg_tables), f"Missing tables in supabase/schema.sql: {sqlite_tables - pg_tables}"
    assert "trg_audit_log_no_update_delete" in pg_schema
    assert "BEFORE UPDATE OR DELETE ON audit_log" in pg_schema

    db = Database(db_path=":memory:")
    assert db.backend == "sqlite"


def _make_rsa_keypair():
    private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    public_key = private_key.public_key()
    return private_key, public_key


def test_clerk_jwt_verification_unit_and_middleware(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    priv_key, pub_key = _make_rsa_keypair()
    issuer = "https://clerk.example.test"
    jwks_url = f"{issuer}/.well-known/jwks.json"

    fake_jwk_client = SimpleNamespace(
        get_signing_key_from_jwt=lambda _token: SimpleNamespace(key=pub_key)
    )

    now = datetime.now(timezone.utc)
    valid_token = jwt.encode(
        {
            "sub": "user_2abc123",
            "email": "analyst@sentinelkyc.demo",
            "role": "kyc_analyst",
            "iss": issuer,
            "iat": int(now.timestamp()),
            "exp": int((now + timedelta(minutes=10)).timestamp()),
        },
        priv_key,
        algorithm="RS256",
        headers={"kid": "test_kid_1"},
    )
    expired_token = jwt.encode(
        {
            "sub": "user_2abc123",
            "iss": issuer,
            "iat": int((now - timedelta(minutes=20)).timestamp()),
            "exp": int((now - timedelta(minutes=5)).timestamp()),
        },
        priv_key,
        algorithm="RS256",
        headers={"kid": "test_kid_1"},
    )
    other_priv, _ = _make_rsa_keypair()
    tampered_token = jwt.encode(
        {
            "sub": "user_attacker",
            "iss": issuer,
            "exp": int((now + timedelta(minutes=10)).timestamp()),
        },
        other_priv,
        algorithm="RS256",
        headers={"kid": "test_kid_1"},
    )

    monkeypatch.setenv("SENTINEL_DB_PATH", str(tmp_path / "auth_test.db"))
    monkeypatch.setenv("CLERK_ISSUER", issuer)
    monkeypatch.setenv("CLERK_JWKS_URL", jwks_url)
    monkeypatch.setenv("CLERK_AUTH_REQUIRED", "1")

    with patch.object(auth_mod, "_get_jwk_client", return_value=fake_jwk_client):
        parsed = auth_mod.verify_clerk_token(valid_token)
        assert parsed["sub"] == "user_2abc123"
        assert parsed["email"] == "analyst@sentinelkyc.demo"
        assert parsed["role"] == "kyc_analyst"

        with pytest.raises(jwt.ExpiredSignatureError):
            auth_mod.verify_clerk_token(expired_token)

        with pytest.raises(jwt.InvalidSignatureError):
            auth_mod.verify_clerk_token(tampered_token)

        app = create_app()
        with TestClient(app) as client:
            # Public endpoints remain open even with CLERK_AUTH_REQUIRED=1
            health = client.get("/api/health")
            assert health.status_code == 200
            hjson = health.json()
            assert hjson["db_backend"] == "sqlite"
            assert hjson["clerk_auth_enabled"] is True

            assert client.get("/docs").status_code == 200
            assert client.get("/openapi.json").status_code == 200

            # Missing Bearer token rejected
            assert client.get("/api/cases").status_code == 401
            # Expired / tampered Bearer tokens rejected
            assert (
                client.get("/api/cases", headers={"Authorization": f"Bearer {expired_token}"}).status_code
                == 401
            )
            assert (
                client.get("/api/cases", headers={"Authorization": f"Bearer {tampered_token}"}).status_code
                == 401
            )

            # Valid Bearer token accepted
            ok_cases = client.get("/api/cases", headers={"Authorization": f"Bearer {valid_token}"})
            assert ok_cases.status_code == 200

        # Verify ClerkAuthMiddleware attaches request.state.clerk_user
        whoami_app = FastAPI()
        whoami_app.add_middleware(auth_mod.ClerkAuthMiddleware)

        @whoami_app.get("/api/whoami")
        def whoami(request: Request):
            return {"clerk_user": request.state.clerk_user}

        with TestClient(whoami_app) as wclient:
            me = wclient.get("/api/whoami", headers={"Authorization": f"Bearer {valid_token}"})
            assert me.status_code == 200
            assert me.json()["clerk_user"]["sub"] == "user_2abc123"
            assert me.json()["clerk_user"]["email"] == "analyst@sentinelkyc.demo"
            assert me.json()["clerk_user"]["role"] == "kyc_analyst"


def test_detectors_and_routes_fallback_without_cv2() -> None:
    """Verify detectors & session route import and run cleanly when cv2 is absent."""
    script = """
import sys
from io import BytesIO
from PIL import Image
sys.modules['cv2'] = None

from app.api import routes_sessions
from app.contracts.detector_interface import DetectorInput
from app.detectors import registry, liveness, document, face_match

assert registry.HAS_CV2 is False
assert routes_sessions.HAS_CV2 is False

buf = BytesIO()
Image.new('RGB', (160, 160), (180, 140, 120)).save(buf, format='PNG')
img_bytes = buf.getvalue()

reg = registry.get_default_registry()
assert reg.overall_mode().value == 'heuristic_only'

payload = DetectorInput(
    session_id='sess_nocv2',
    selfie_bytes=img_bytes,
    id_image_bytes=img_bytes,
    form_data={'applicant_name': 'Asha Devi', 'dob': '1994-05-12', 'id_type': 'pan', 'id_number': 'ABCDE1234F'},
)
results = reg.run_all(payload)
assert len(results) == 3
for r in results:
    assert 0.0 <= r.score <= 1.0
    assert 0.0 <= r.confidence <= 1.0
"""
    proc = subprocess.run(
        [sys.executable, "-c", script],
        cwd=str(PROJECT_ROOT),
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert proc.returncode == 0, f"cv2-absent fallback failed:\nSTDOUT:\n{proc.stdout}\nSTDERR:\n{proc.stderr}"


def test_pg_compat_executemany_and_batched_seed(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Verify _PgConnectionCompat.executemany translation and fast batched seed_if_empty()."""
    from unittest.mock import MagicMock

    mock_cur = MagicMock()
    mock_cur.__enter__ = MagicMock(return_value=mock_cur)
    mock_cur.__exit__ = MagicMock(return_value=False)

    mock_raw_conn = MagicMock()
    mock_raw_conn.cursor.return_value = mock_cur

    compat = _PgConnectionCompat(mock_raw_conn)

    # Empty sequence should be a safe no-op without opening a cursor
    compat.executemany("INSERT OR IGNORE INTO graph_links (source_id) VALUES (?)", [])
    mock_raw_conn.cursor.assert_not_called()

    # Generator input should be materialized to list and SQL translated once
    params_gen = ((f"src_{i}", f"tgt_{i}", "USED_DEVICE") for i in range(3))
    compat.executemany(
        "INSERT OR IGNORE INTO graph_links (source_id, target_id, edge_type) VALUES (?, ?, ?)",
        params_gen,
    )
    mock_raw_conn.cursor.assert_called_once()
    mock_cur.executemany.assert_called_once_with(
        "INSERT INTO graph_links (source_id, target_id, edge_type) VALUES (%s, %s, %s) ON CONFLICT DO NOTHING",
        [
            ("src_0", "tgt_0", "USED_DEVICE"),
            ("src_1", "tgt_1", "USED_DEVICE"),
            ("src_2", "tgt_2", "USED_DEVICE"),
        ],
    )

    # Verify batched seed_if_empty() seeds 500 applications + cases + graph entities/links
    db_file = tmp_path / "batched_seed.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()

    seeded = repo.seed_if_empty()
    assert seeded == 500
    assert repo.seed_if_empty() == 0

    with repo.db.connection() as conn:
        app_cnt = conn.execute("SELECT COUNT(*) FROM applications").fetchone()[0]
        case_cnt = conn.execute("SELECT COUNT(*) FROM cases").fetchone()[0]
        ent_cnt = conn.execute("SELECT COUNT(*) FROM graph_entities").fetchone()[0]
        link_cnt = conn.execute("SELECT COUNT(*) FROM graph_links").fetchone()[0]
        ring_cnt = conn.execute("SELECT COUNT(*) FROM applications WHERE is_ring_member = 1").fetchone()[0]

    assert app_cnt == 500
    assert case_cnt == 500
    assert ent_cnt > 500
    assert link_cnt == 2500
    assert ring_cnt > 0


def test_fusion_model_fallback_when_unpickling_fails(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Verify FusionModel & create_app start cleanly if champion unpickling fails in slim runtime."""
    from app.decision import fusion as fusion_mod

    monkeypatch.setenv("SENTINEL_DB_PATH", str(tmp_path / "fallback_startup.db"))
    monkeypatch.setenv("VERCEL", "1")

    with patch.object(fusion_mod.joblib, "load", side_effect=RuntimeError("simulated sklearn mismatch")):
        app = create_app()
        with TestClient(app) as client:
            health = client.get("/api/health")
            assert health.status_code == 200
            assert app.state.fusion_model.model_version == "fusion_fallback_v1.0"
            demo_resp = client.post("/api/demo/run/demo_genuine")
            assert demo_resp.status_code == 200
