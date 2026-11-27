"""Thread-safe SQLite connection manager and schema initialization for SentinelKYC."""

from __future__ import annotations

import os
import sqlite3
import threading
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
DEFAULT_DB_PATH = PROJECT_ROOT / "sentinel_kyc.db"


def get_db_path() -> Path:
    """Resolve database path from SENTINEL_DB_PATH env var or project default."""
    env_val = os.environ.get("SENTINEL_DB_PATH")
    if env_val:
        return Path(env_val)
    return DEFAULT_DB_PATH


SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS cases (
    case_id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    product_type TEXT NOT NULL,
    status TEXT NOT NULL,
    priority TEXT NOT NULL,
    sla_deadline TEXT NOT NULL,
    assigned_to TEXT,
    applicant_masked_json TEXT NOT NULL,
    applicant_raw_ref TEXT,
    form_data_json TEXT NOT NULL,
    discrepancies_json TEXT NOT NULL,
    decision_json TEXT NOT NULL,
    feature_vector_json TEXT,
    linked_case_ids_json TEXT NOT NULL,
    cluster_id TEXT,
    maker_action TEXT,
    maker_by TEXT,
    checker_action TEXT,
    checker_by TEXT,
    override_recorded INTEGER NOT NULL DEFAULT 0,
    ground_truth_label INTEGER,
    artifacts_json TEXT NOT NULL,
    p_fraud REAL NOT NULL DEFAULT 0.0,
    action TEXT NOT NULL,
    is_seeded INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(status);
CREATE INDEX IF NOT EXISTS idx_cases_priority ON cases(priority);
CREATE INDEX IF NOT EXISTS idx_cases_product ON cases(product_type);
CREATE INDEX IF NOT EXISTS idx_cases_cluster ON cases(cluster_id);
CREATE INDEX IF NOT EXISTS idx_cases_created_at ON cases(created_at);

CREATE TABLE IF NOT EXISTS applications (
    application_id TEXT PRIMARY KEY,
    case_id TEXT NOT NULL,
    session_id TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    product_type TEXT NOT NULL,
    applicant_name TEXT NOT NULL,
    applicant_name_masked TEXT NOT NULL,
    dob TEXT NOT NULL,
    id_type TEXT NOT NULL,
    id_number_masked TEXT NOT NULL,
    device_hash TEXT NOT NULL,
    ip_address TEXT NOT NULL,
    ip_subnet TEXT NOT NULL,
    phone_hash TEXT NOT NULL,
    face_cluster_id TEXT NOT NULL,
    doc_template_hash TEXT NOT NULL,
    lighting_segment TEXT NOT NULL DEFAULT 'normal',
    device_class TEXT NOT NULL DEFAULT 'desktop_web',
    region TEXT NOT NULL DEFAULT 'north',
    ground_truth_label INTEGER,
    is_ring_member INTEGER NOT NULL DEFAULT 0,
    planted_ring_id TEXT,
    node_risk_override REAL,
    raw_metadata_json TEXT NOT NULL DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_apps_case ON applications(case_id);
CREATE INDEX IF NOT EXISTS idx_apps_device_time ON applications(device_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_apps_ip_time ON applications(ip_address, created_at);
CREATE INDEX IF NOT EXISTS idx_apps_subnet_time ON applications(ip_subnet, created_at);
CREATE INDEX IF NOT EXISTS idx_apps_phone_time ON applications(phone_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_apps_face ON applications(face_cluster_id);
CREATE INDEX IF NOT EXISTS idx_apps_doc ON applications(doc_template_hash);
CREATE INDEX IF NOT EXISTS idx_apps_ring ON applications(planted_ring_id);

CREATE TABLE IF NOT EXISTS signal_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id TEXT NOT NULL,
    session_id TEXT NOT NULL,
    detector_name TEXT NOT NULL,
    category TEXT NOT NULL,
    score REAL NOT NULL,
    confidence REAL NOT NULL,
    reasons_json TEXT NOT NULL,
    details_json TEXT NOT NULL,
    detector_mode TEXT NOT NULL,
    latency_ms REAL NOT NULL DEFAULT 0.0,
    artifacts_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_signals_case ON signal_results(case_id);

CREATE TABLE IF NOT EXISTS graph_entities (
    node_id TEXT PRIMARY KEY,
    node_type TEXT NOT NULL,
    label TEXT NOT NULL,
    base_risk REAL NOT NULL DEFAULT 0.0,
    propagated_risk REAL NOT NULL DEFAULT 0.0,
    risk_override REAL,
    clamped_label INTEGER,
    cluster_id TEXT,
    suspicious INTEGER NOT NULL DEFAULT 0,
    metadata_json TEXT NOT NULL DEFAULT '{}',
    updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_graph_ent_type ON graph_entities(node_type);
CREATE INDEX IF NOT EXISTS idx_graph_ent_cluster ON graph_entities(cluster_id);

CREATE TABLE IF NOT EXISTS graph_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_id TEXT NOT NULL,
    target_id TEXT NOT NULL,
    edge_type TEXT NOT NULL,
    weight REAL NOT NULL DEFAULT 1.0,
    metadata_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL,
    UNIQUE(source_id, target_id, edge_type)
);

CREATE INDEX IF NOT EXISTS idx_graph_links_src ON graph_links(source_id);
CREATE INDEX IF NOT EXISTS idx_graph_links_tgt ON graph_links(target_id);

CREATE TABLE IF NOT EXISTS policies (
    version TEXT PRIMARY KEY,
    product_type TEXT NOT NULL,
    status TEXT NOT NULL,
    shadow_mode INTEGER NOT NULL DEFAULT 0,
    policy_json TEXT NOT NULL,
    created_by TEXT NOT NULL,
    approved_by TEXT,
    created_at TEXT NOT NULL,
    approved_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_policies_prod_status ON policies(product_type, status);

CREATE TABLE IF NOT EXISTS model_versions (
    version TEXT PRIMARY KEY,
    artifact_path TEXT NOT NULL,
    is_champion INTEGER NOT NULL DEFAULT 0,
    auc REAL NOT NULL,
    precision_score REAL NOT NULL,
    recall_score REAL NOT NULL,
    false_reject_rate REAL NOT NULL,
    accuracy REAL NOT NULL,
    eval_sample_count INTEGER NOT NULL,
    metrics_json TEXT NOT NULL,
    metadata_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS feedback_events (
    feedback_id TEXT PRIMARY KEY,
    case_id TEXT NOT NULL,
    analyst_id TEXT NOT NULL,
    action TEXT NOT NULL,
    ground_truth_label INTEGER,
    reason TEXT NOT NULL,
    override_agent INTEGER NOT NULL DEFAULT 0,
    previous_action TEXT,
    previous_p_fraud REAL,
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_feedback_case ON feedback_events(case_id);

CREATE TABLE IF NOT EXISTS audit_log (
    seq INTEGER PRIMARY KEY AUTOINCREMENT,
    log_id TEXT NOT NULL UNIQUE,
    timestamp TEXT NOT NULL,
    event_type TEXT NOT NULL,
    actor_id TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    payload_hash TEXT NOT NULL,
    prev_hash TEXT NOT NULL,
    entry_hash TEXT NOT NULL,
    summary TEXT NOT NULL,
    details_json TEXT NOT NULL DEFAULT '{}'
);

CREATE TRIGGER IF NOT EXISTS trg_audit_log_no_update
BEFORE UPDATE ON audit_log
BEGIN
    SELECT RAISE(ABORT, 'audit_log is append-only and immutable');
END;

CREATE TRIGGER IF NOT EXISTS trg_audit_log_no_delete
BEFORE DELETE ON audit_log
BEGIN
    SELECT RAISE(ABORT, 'audit_log is append-only and immutable');
END;

CREATE TABLE IF NOT EXISTS webhooks (
    webhook_id TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    events_json TEXT NOT NULL,
    enabled INTEGER NOT NULL DEFAULT 1,
    secret_masked TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS retention_config (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    config_json TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS business_assumptions (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    assumptions_json TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
"""


class Database:
    """Thread-safe connection-per-call SQLite manager (with :memory: support)."""

    def __init__(self, db_path: str | Path | None = None) -> None:
        raw_path = db_path if db_path is not None else get_db_path()
        self.is_memory = str(raw_path) == ":memory:"
        self.db_path = ":memory:" if self.is_memory else str(Path(raw_path).resolve())
        self._lock = threading.RLock()
        self._mem_conn: sqlite3.Connection | None = None

        if not self.is_memory:
            Path(self.db_path).parent.mkdir(parents=True, exist_ok=True)
        else:
            self._mem_conn = self._create_connection()

        self.init_schema()

    def _create_connection(self) -> sqlite3.Connection:
        conn = sqlite3.connect(
            self.db_path,
            timeout=30.0,
            check_same_thread=False,
        )
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON;")
        if not self.is_memory:
            try:
                conn.execute("PRAGMA journal_mode = WAL;")
            except sqlite3.OperationalError:
                pass
        return conn

    @contextmanager
    def connection(self) -> Iterator[sqlite3.Connection]:
        """Yield a thread-safe SQLite connection with commit/rollback semantics."""
        if self.is_memory:
            assert self._mem_conn is not None
            with self._lock:
                try:
                    yield self._mem_conn
                    self._mem_conn.commit()
                except Exception:
                    self._mem_conn.rollback()
                    raise
        else:
            conn = self._create_connection()
            try:
                with self._lock:
                    yield conn
                    conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def init_schema(self) -> None:
        """Create all tables, indexes, and append-only triggers idempotently."""
        with self.connection() as conn:
            conn.executescript(SCHEMA_SQL)
