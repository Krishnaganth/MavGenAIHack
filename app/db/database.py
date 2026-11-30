"""Thread-safe dual-engine SQLite / PostgreSQL (Supabase) manager and schema init."""

from __future__ import annotations

import os
import re
import sqlite3
import threading
from contextlib import contextmanager
from pathlib import Path
from typing import Any, Iterable, Iterator, Literal, Optional, Sequence
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
DEFAULT_DB_PATH = PROJECT_ROOT / "sentinel_kyc.db"
SUPABASE_SCHEMA_PATH = PROJECT_ROOT / "supabase" / "schema.sql"

_INSERT_OR_IGNORE_RE = re.compile(r"\bINSERT\s+OR\s+IGNORE\s+INTO\b", re.IGNORECASE)
_PG_SCHEMES = ("postgresql://", "postgres://")


def get_database_url() -> Optional[str]:
    """Return configured PostgreSQL DSN from DATABASE_URL or SUPABASE_DB_URL if set."""
    for var in ("DATABASE_URL", "SUPABASE_DB_URL"):
        val = (os.environ.get(var) or "").strip()
        if val.lower().startswith(_PG_SCHEMES):
            return val
    return None


def _is_readonly_serverless_env() -> bool:
    """Detect read-only serverless environments such as Vercel / AWS Lambda (/var/task)."""
    if os.environ.get("VERCEL"):
        return True
    if str(PROJECT_ROOT).startswith("/var/task"):
        return True
    return not os.access(PROJECT_ROOT, os.W_OK)


def get_db_path() -> Path:
    """Resolve SQLite database path from SENTINEL_DB_PATH, serverless /tmp, or default."""
    env_val = (os.environ.get("SENTINEL_DB_PATH") or "").strip()
    if env_val:
        return Path(env_val)
    if _is_readonly_serverless_env():
        return Path("/tmp/sentinel_kyc.db")
    return DEFAULT_DB_PATH


def _normalize_pg_dsn(dsn: str) -> str:
    """Normalize postgres:// scheme and auto-append sslmode=require for non-localhost."""
    normalized = dsn.strip()
    if normalized.lower().startswith("postgres://"):
        normalized = "postgresql://" + normalized[len("postgres://") :]

    parts = urlsplit(normalized)
    host = (parts.hostname or "").lower()
    is_local = host in {"", "localhost", "127.0.0.1", "::1"}
    query_pairs = parse_qsl(parts.query, keep_blank_values=True)
    has_sslmode = any(k.lower() == "sslmode" for k, _ in query_pairs)
    if not is_local and not has_sslmode:
        query_pairs.append(("sslmode", "require"))
        normalized = urlunsplit(
            (
                parts.scheme,
                parts.netloc,
                parts.path,
                urlencode(query_pairs),
                parts.fragment,
            )
        )
    return normalized


def _translate_sql_for_postgres(sql: str) -> str:
    """Translate SQLite-flavored SQL into PostgreSQL-compatible SQL.

    - Translates `?` placeholders outside single-quoted string literals and SQL comments to `%s`.
    - Escapes literal `%` characters as `%%` so psycopg parameter substitution stays safe.
    - Translates `INSERT OR IGNORE INTO ...` -> `INSERT INTO ... ON CONFLICT DO NOTHING`.
    """
    out: list[str] = []
    i = 0
    n = len(sql)
    in_single_quote = False
    in_line_comment = False
    in_block_comment = False

    while i < n:
        ch = sql[i]
        nxt = sql[i + 1] if i + 1 < n else ""

        if in_line_comment:
            out.append("%%" if ch == "%" else ch)
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue

        if in_block_comment:
            out.append("%%" if ch == "%" else ch)
            if ch == "*" and nxt == "/":
                out.append("/")
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue

        if in_single_quote:
            if ch == "'" and nxt == "'":
                out.append("''")
                i += 2
                continue
            if ch == "'":
                in_single_quote = False
                out.append(ch)
                i += 1
                continue
            out.append("%%" if ch == "%" else ch)
            i += 1
            continue

        # Outside string literals & comments
        if ch == "-" and nxt == "-":
            in_line_comment = True
            out.append("--")
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            out.append("/*")
            i += 2
            continue
        if ch == "'":
            in_single_quote = True
            out.append(ch)
            i += 1
            continue
        if ch == "?":
            out.append("%s")
            i += 1
            continue
        if ch == "%":
            out.append("%%")
            i += 1
            continue

        out.append(ch)
        i += 1

    translated = "".join(out)

    if _INSERT_OR_IGNORE_RE.search(translated):
        translated = _INSERT_OR_IGNORE_RE.sub("INSERT INTO", translated, count=1)
        stripped = translated.rstrip()
        if stripped.endswith(";"):
            base = stripped[:-1].rstrip()
            if "ON CONFLICT" not in base.upper():
                translated = f"{base} ON CONFLICT DO NOTHING;"
        else:
            if "ON CONFLICT" not in stripped.upper():
                translated = f"{stripped} ON CONFLICT DO NOTHING"

    return translated


def _split_sql_statements(script: str) -> list[str]:
    """Split a SQL script into individual statements, preserving strings and $$ blocks."""
    statements: list[str] = []
    buf: list[str] = []
    i = 0
    n = len(script)
    in_single = False
    in_line_comment = False
    in_block_comment = False
    dollar_tag: Optional[str] = None

    while i < n:
        ch = script[i]
        nxt = script[i + 1] if i + 1 < n else ""

        if in_line_comment:
            buf.append(ch)
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue

        if in_block_comment:
            buf.append(ch)
            if ch == "*" and nxt == "/":
                buf.append("/")
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue

        if dollar_tag is not None:
            if script.startswith(dollar_tag, i):
                buf.append(dollar_tag)
                i += len(dollar_tag)
                dollar_tag = None
            else:
                buf.append(ch)
                i += 1
            continue

        if in_single:
            buf.append(ch)
            if ch == "'" and nxt == "'":
                buf.append("'")
                i += 2
            elif ch == "'":
                in_single = False
                i += 1
            else:
                i += 1
            continue

        if ch == "-" and nxt == "-":
            in_line_comment = True
            buf.append("--")
            i += 2
            continue

        if ch == "/" and nxt == "*":
            in_block_comment = True
            buf.append("/*")
            i += 2
            continue

        if ch == "'":
            in_single = True
            buf.append(ch)
            i += 1
            continue

        if ch == "$":
            m = re.match(r"\$[A-Za-z_0-9]*\$", script[i:])
            if m:
                dollar_tag = m.group(0)
                buf.append(dollar_tag)
                i += len(dollar_tag)
                continue

        if ch == ";":
            stmt = "".join(buf).strip()
            if stmt:
                statements.append(stmt)
            buf = []
            i += 1
            continue

        buf.append(ch)
        i += 1

    tail = "".join(buf).strip()
    if tail:
        statements.append(tail)

    # Filter out comment-only fragments
    cleaned: list[str] = []
    for stmt in statements:
        non_comment = re.sub(r"--[^\n]*", "", stmt)
        non_comment = re.sub(r"/\*.*?\*/", "", non_comment, flags=re.DOTALL).strip()
        if non_comment:
            cleaned.append(stmt)
    return cleaned


class _PgCursorCompat:
    """Thin cursor wrapper matching sqlite3.Cursor ergonomics over psycopg."""

    def __init__(self, cursor: Any) -> None:
        self._cursor = cursor

    @property
    def rowcount(self) -> int:
        rc = getattr(self._cursor, "rowcount", -1)
        return int(rc) if rc is not None else -1

    def fetchone(self) -> Optional[dict[str, Any]]:
        return self._cursor.fetchone()

    def fetchall(self) -> list[dict[str, Any]]:
        return self._cursor.fetchall()

    def fetchmany(self, size: int = 1) -> list[dict[str, Any]]:
        return self._cursor.fetchmany(size)

    def close(self) -> None:
        self._cursor.close()

    def __iter__(self) -> Iterator[dict[str, Any]]:
        return iter(self._cursor)


class _PgConnectionCompat:
    """Connection wrapper translating sqlite3-style conn.execute() calls to psycopg."""

    def __init__(self, conn: Any) -> None:
        self._conn = conn

    def execute(
        self,
        sql: str,
        params: Sequence[Any] | dict[str, Any] | None = None,
    ) -> _PgCursorCompat:
        pg_sql = _translate_sql_for_postgres(sql)
        if params is None or (isinstance(params, (list, tuple)) and len(params) == 0):
            cur = self._conn.execute(pg_sql)
        else:
            cur = self._conn.execute(pg_sql, params)
        return _PgCursorCompat(cur)

    def executemany(
        self,
        sql: str,
        seq_of_params: Iterable[Sequence[Any]],
    ) -> None:
        params_list = list(seq_of_params)
        if not params_list:
            return
        translated = _translate_sql_for_postgres(sql)
        with self._conn.cursor() as cur:
            cur.executemany(translated, params_list)

    def executescript(self, script: str) -> None:
        for stmt in _split_sql_statements(script):
            self._conn.execute(stmt)

    def commit(self) -> None:
        self._conn.commit()

    def rollback(self) -> None:
        self._conn.rollback()

    def close(self) -> None:
        self._conn.close()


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


def _build_pg_schema_sql() -> str:
    """Return PostgreSQL DDL from supabase/schema.sql or derive it from SCHEMA_SQL."""
    if SUPABASE_SCHEMA_PATH.is_file():
        return SUPABASE_SCHEMA_PATH.read_text(encoding="utf-8")

    # Fallback derivation if supabase/schema.sql is not packaged alongside code
    base = SCHEMA_SQL.split("CREATE TRIGGER IF NOT EXISTS trg_audit_log_no_update")[0]
    webhooks_tail = SCHEMA_SQL.split("END;\n\nCREATE TABLE IF NOT EXISTS webhooks", 1)[1]
    pg_ddl = (
        base.replace("INTEGER PRIMARY KEY AUTOINCREMENT", "BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY")
        .replace(" REAL ", " DOUBLE PRECISION ")
        .replace(" REAL,", " DOUBLE PRECISION,")
        + """
CREATE OR REPLACE FUNCTION prevent_audit_log_mutation()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'audit_log is append-only and immutable';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_log_no_update_delete ON audit_log;
CREATE TRIGGER trg_audit_log_no_update_delete
BEFORE UPDATE OR DELETE ON audit_log
FOR EACH ROW
EXECUTE FUNCTION prevent_audit_log_mutation();

CREATE TABLE IF NOT EXISTS webhooks"""
        + webhooks_tail.replace(" REAL ", " DOUBLE PRECISION ")
    )
    return pg_ddl


class Database:
    """Thread-safe dual-engine database manager (SQLite local/memory or PostgreSQL/Supabase)."""

    def __init__(
        self,
        db_path: str | Path | None = None,
        database_url: str | None = None,
    ) -> None:
        self._lock = threading.RLock()
        self._mem_conn: sqlite3.Connection | None = None
        self._pg_dsn: Optional[str] = None

        resolved_url = (
            database_url.strip()
            if database_url is not None and database_url.strip()
            else (get_database_url() if db_path is None else None)
        )

        if resolved_url and resolved_url.lower().startswith(_PG_SCHEMES):
            self.backend: Literal["postgresql", "sqlite"] = "postgresql"
            self.is_memory = False
            self._pg_dsn = _normalize_pg_dsn(resolved_url)
            self.db_path = "<postgresql>"
        else:
            self.backend = "sqlite"
            raw_path = db_path if db_path is not None else get_db_path()
            self.is_memory = str(raw_path) == ":memory:"
            self.db_path = ":memory:" if self.is_memory else str(Path(raw_path).resolve())

            if not self.is_memory:
                Path(self.db_path).parent.mkdir(parents=True, exist_ok=True)
            else:
                self._mem_conn = self._create_sqlite_connection()

        self.init_schema()

    def _create_sqlite_connection(self) -> sqlite3.Connection:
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

    def _create_pg_connection(self) -> _PgConnectionCompat:
        import psycopg
        from psycopg.rows import dict_row

        assert self._pg_dsn is not None
        # prepare_threshold=None ensures compatibility with Supabase PgBouncer transaction pooler (6543)
        raw_conn = psycopg.connect(
            self._pg_dsn,
            row_factory=dict_row,
            prepare_threshold=None,
        )
        return _PgConnectionCompat(raw_conn)

    @contextmanager
    def connection(self) -> Iterator[sqlite3.Connection | _PgConnectionCompat]:
        """Yield a thread-safe DB connection with commit/rollback semantics."""
        if self.backend == "postgresql":
            conn = self._create_pg_connection()
            try:
                with self._lock:
                    yield conn
                    conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()
            return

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
            conn = self._create_sqlite_connection()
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
            if self.backend == "postgresql":
                conn.executescript(_build_pg_schema_sql())
            else:
                conn.executescript(SCHEMA_SQL)
