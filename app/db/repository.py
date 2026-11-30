"""Repository CRUD, default policies, immutable audit chain, and idempotent DB seeding."""

from __future__ import annotations

import hashlib
import json
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Optional

from app.contracts.schemas import (
    AuditLogEntry,
    BusinessAssumptions,
    Case,
    CasePriority,
    CaseStatus,
    Decision,
    DecisionAction,
    DetectorMode,
    EvalMetricsSnapshot,
    FeatureVector,
    FeedbackRequest,
    Policy,
    PolicyRule,
    PolicyStatus,
    PolicyThresholds,
    ProductCostMatrix,
    ProductType,
    RetentionConfig,
    SignalResult,
    WebhookConfig,
    utc_now,
)
from app.db.database import PROJECT_ROOT, Database

GENESIS_HASH = "0" * 64


def _parse_dt(val: str | datetime) -> datetime:
    if isinstance(val, datetime):
        return val if val.tzinfo else val.replace(tzinfo=timezone.utc)
    dt = datetime.fromisoformat(val)
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def _ip_subnet24(ip: str) -> str:
    parts = ip.split(".")
    if len(parts) == 4:
        return f"{parts[0]}.{parts[1]}.{parts[2]}.0/24"
    return ip


def _build_default_policies() -> list[Policy]:
    now = utc_now()
    common_rules = [
        PolicyRule(
            rule_id="GR-01",
            name="Invalid ID Format / Checksum",
            description="Escalate to human review when Aadhaar Verhoeff or PAN pattern fails.",
            feature="id_format_valid",
            operator="eq",
            threshold=0.0,
            action=DecisionAction.HUMAN_REVIEW,
        ),
        PolicyRule(
            rule_id="GR-02",
            name="Confirmed Mule Ring Cluster",
            description="Escalate when propagated neighbor risk exceeds high-confidence ring threshold.",
            feature="propagated_neighbor_risk",
            operator="gte",
            threshold=0.75,
            action=DecisionAction.HUMAN_REVIEW,
        ),
    ]
    return [
        Policy(
            version="savings_v1.0",
            product_type=ProductType.SAVINGS_ACCOUNT,
            thresholds=PolicyThresholds(
                approve_below=0.25,
                recapture_below=0.45,
                live_agent_below=0.65,
                human_review_below=0.85,
                uncertainty_escalation_threshold=0.25,
            ),
            cost_weights=ProductCostMatrix(
                missed_fraud=45000.0,
                false_reject=3200.0,
                manual_review=180.0,
                recapture=40.0,
                live_agent_call=250.0,
            ),
            rules=common_rules,
            status=PolicyStatus.ACTIVE,
            shadow_mode=False,
            created_by="system_seed",
            approved_by="cco_seed",
            created_at=now,
            approved_at=now,
        ),
        Policy(
            version="loan_v1.0",
            product_type=ProductType.LOAN,
            thresholds=PolicyThresholds(
                approve_below=0.18,
                recapture_below=0.35,
                live_agent_below=0.55,
                human_review_below=0.78,
                uncertainty_escalation_threshold=0.20,
            ),
            cost_weights=ProductCostMatrix(
                missed_fraud=120000.0,
                false_reject=4500.0,
                manual_review=240.0,
                recapture=50.0,
                live_agent_call=300.0,
            ),
            rules=common_rules,
            status=PolicyStatus.ACTIVE,
            shadow_mode=False,
            created_by="system_seed",
            approved_by="cco_seed",
            created_at=now,
            approved_at=now,
        ),
        Policy(
            version="wallet_v1.0",
            product_type=ProductType.WALLET,
            thresholds=PolicyThresholds(
                approve_below=0.32,
                recapture_below=0.52,
                live_agent_below=0.72,
                human_review_below=0.88,
                uncertainty_escalation_threshold=0.28,
            ),
            cost_weights=ProductCostMatrix(
                missed_fraud=15000.0,
                false_reject=1800.0,
                manual_review=120.0,
                recapture=30.0,
                live_agent_call=180.0,
            ),
            rules=common_rules,
            status=PolicyStatus.ACTIVE,
            shadow_mode=False,
            created_by="system_seed",
            approved_by="cco_seed",
            created_at=now,
            approved_at=now,
        ),
    ]


class Repository:
    """High-level data access layer over SQLite Database."""

    def __init__(self, db: Database | None = None) -> None:
        self.db = db if db is not None else Database()
        self.ensure_defaults()

    # ------------------------------------------------------------------
    # Defaults & Seeding
    # ------------------------------------------------------------------

    def ensure_defaults(self) -> None:
        """Ensure default product policies, retention config, and business assumptions exist."""
        self.ensure_default_policies()
        now_iso = utc_now().isoformat()
        with self.db.connection() as conn:
            row_ret = conn.execute("SELECT id FROM retention_config WHERE id = 1").fetchone()
            if row_ret is None:
                cfg = RetentionConfig()
                conn.execute(
                    "INSERT INTO retention_config (id, config_json, updated_at) VALUES (1, ?, ?)",
                    (cfg.model_dump_json(), now_iso),
                )
            row_biz = conn.execute("SELECT id FROM business_assumptions WHERE id = 1").fetchone()
            if row_biz is None:
                assump = BusinessAssumptions()
                conn.execute(
                    "INSERT INTO business_assumptions (id, assumptions_json, updated_at) VALUES (1, ?, ?)",
                    (assump.model_dump_json(), now_iso),
                )

    def ensure_default_policies(self) -> None:
        """Seed active policies for savings_account, loan, and wallet if absent."""
        with self.db.connection() as conn:
            existing = conn.execute(
                "SELECT DISTINCT product_type FROM policies WHERE status = 'active'"
            ).fetchall()
            existing_products = {r["product_type"] for r in existing}
            for policy in _build_default_policies():
                if policy.product_type.value not in existing_products:
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO policies
                        (version, product_type, status, shadow_mode, policy_json,
                         created_by, approved_by, created_at, approved_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            policy.version,
                            policy.product_type.value,
                            policy.status.value,
                            1 if policy.shadow_mode else 0,
                            policy.model_dump_json(),
                            policy.created_by,
                            policy.approved_by,
                            policy.created_at.isoformat(),
                            policy.approved_at.isoformat() if policy.approved_at else None,
                        ),
                    )

    def seed_if_empty(
        self,
        dataset_path: Path | None = None,
        rebase_to_now: bool = True,
    ) -> int:
        """Idempotently seed ~500 synthetic application records, cases, and graph links."""
        with self.db.connection() as conn:
            count_row = conn.execute("SELECT COUNT(*) AS cnt FROM applications").fetchone()
            if count_row and count_row["cnt"] > 0:
                return 0

        if dataset_path is None:
            candidate1 = PROJECT_ROOT / "data" / "samples" / "applications_500.json"
            candidate2 = PROJECT_ROOT / "tests" / "fixtures" / "applications_500.json"
            dataset_path = candidate1 if candidate1.exists() else candidate2

        if not dataset_path.exists():
            return 0

        raw = json.loads(dataset_path.read_text(encoding="utf-8"))
        records = raw.get("records", [])
        if not records:
            return 0

        anchor_dt = _parse_dt(raw.get("anchor_timestamp", utc_now().isoformat()))
        now_dt = utc_now()
        delta_shift = (now_dt - anchor_dt) if rebase_to_now else timedelta(0)

        apps_params: list[tuple[Any, ...]] = []
        cases_params: list[tuple[Any, ...]] = []
        entities_by_id: dict[str, tuple[Any, ...]] = {}
        links_params: list[tuple[Any, ...]] = []

        for rec in records:
            orig_dt = _parse_dt(rec["created_at"])
            eff_dt = orig_dt + delta_shift
            eff_iso = eff_dt.isoformat()

            app_id = rec["application_id"]
            case_id = rec["case_id"]
            sess_id = rec["session_id"]
            prod_str = rec["product_type"]
            p_fraud = float(rec.get("baseline_risk_score", 0.1))
            action_str = rec.get("decision_action", "approve")
            status_str = rec.get("status", "approved")
            is_ring = bool(rec.get("is_ring_member", False))
            ring_id = rec.get("planted_ring_id")

            apps_params.append(
                (
                    app_id,
                    case_id,
                    sess_id,
                    eff_iso,
                    prod_str,
                    rec["applicant_name"],
                    rec["applicant_name_masked"],
                    rec["dob"],
                    rec["id_type"],
                    rec["id_number_masked"],
                    rec["device_hash"],
                    rec["ip_address"],
                    rec["ip_subnet"],
                    rec["phone_hash"],
                    rec["face_cluster_id"],
                    rec["doc_template_hash"],
                    rec.get("lighting_segment", "normal"),
                    rec.get("device_class", "desktop_web"),
                    rec.get("region", "north"),
                    rec.get("ground_truth_label"),
                    1 if is_ring else 0,
                    ring_id,
                    json.dumps({"synthetic": True, "planted_ring_id": ring_id}),
                )
            )

            # Build valid Decision & Case objects for seeded visibility
            priority = (
                CasePriority.CRITICAL if p_fraud >= 0.85
                else CasePriority.HIGH if p_fraud >= 0.65
                else CasePriority.MEDIUM if p_fraud >= 0.30
                else CasePriority.LOW
            )
            sla_hours = 2 if priority in (CasePriority.CRITICAL, CasePriority.HIGH) else 24
            policy_ver = {
                "savings_account": "savings_v1.0",
                "loan": "loan_v1.0",
                "wallet": "wallet_v1.0",
            }.get(prod_str, "savings_v1.0")

            dec = Decision(
                decision_id=f"dec_{case_id}",
                session_id=sess_id,
                case_id=case_id,
                p_fraud=p_fraud,
                uncertainty=0.08 if not is_ring else 0.12,
                calibrated_score=p_fraud,
                action=DecisionAction(action_str),
                guardrail_triggered=["GR-RING-SEED"] if is_ring else [],
                next_best_step=(
                    "Investigate linked mule-ring cluster"
                    if is_ring
                    else ("Manual review" if action_str == "human_review" else "Completed")
                ),
                attributions=[],
                rationale=(
                    f"Seeded synthetic pilot record (ring={ring_id})."
                    if is_ring
                    else "Seeded synthetic pilot baseline record."
                ),
                model_version="fusion_v1.0",
                policy_version=policy_ver,
                detector_mode=DetectorMode.HEURISTIC_ONLY,
                latency_ms=42.0,
                timestamp=eff_dt,
            )

            case_obj = Case(
                case_id=case_id,
                session_id=sess_id,
                created_at=eff_dt,
                product_type=ProductType(prod_str),
                status=CaseStatus(status_str),
                priority=priority,
                sla_deadline=eff_dt + timedelta(hours=sla_hours),
                applicant_masked={
                    "name": rec["applicant_name_masked"],
                    "dob": "****-**-" + rec["dob"][-2:],
                    "id_type": rec["id_type"],
                    "id_number": rec["id_number_masked"],
                    "device_hash": rec["device_hash"],
                    "ip_address": rec["ip_address"],
                },
                form_data={
                    "product_type": prod_str,
                    "lighting_segment": rec.get("lighting_segment", "normal"),
                    "device_class": rec.get("device_class", "desktop_web"),
                    "region": rec.get("region", "north"),
                },
                discrepancies=[],
                decision=dec,
                linked_case_ids=[],
                cluster_id=ring_id,
                ground_truth_label=rec.get("ground_truth_label"),
                artifacts={"synthetic": True},
            )

            cases_params.append(
                (
                    case_obj.case_id,
                    case_obj.session_id,
                    case_obj.created_at.isoformat(),
                    case_obj.product_type.value,
                    case_obj.status.value,
                    case_obj.priority.value,
                    case_obj.sla_deadline.isoformat(),
                    json.dumps(case_obj.applicant_masked),
                    json.dumps(case_obj.form_data),
                    json.dumps(case_obj.discrepancies),
                    case_obj.decision.model_dump_json(),
                    json.dumps(case_obj.linked_case_ids),
                    case_obj.cluster_id,
                    case_obj.ground_truth_label,
                    json.dumps(case_obj.artifacts),
                    p_fraud,
                    action_str,
                )
            )

            suspicious_int = 1 if is_ring else 0
            entities_by_id[case_id] = (
                case_id,
                "case",
                f"{case_id} ({rec['applicant_name_masked']})",
                p_fraud,
                p_fraud,
                ring_id,
                suspicious_int,
                eff_iso,
            )

            entity_pairs = (
                (f"device:{rec['device_hash']}", "device", rec["device_hash"], "USED_DEVICE", 0.85),
                (f"ip:{rec['ip_address']}", "ip", rec["ip_address"], "USED_IP", 0.60),
                (f"phone:{rec['phone_hash']}", "phone", rec["phone_hash"], "USED_PHONE", 0.80),
                (f"face:{rec['face_cluster_id']}", "face_cluster", rec["face_cluster_id"], "MATCHED_FACE", 1.00),
                (f"doc:{rec['doc_template_hash']}", "doc_template", rec["doc_template_hash"], "USED_DOC_TEMPLATE", 0.90),
            )
            for ent_id, ent_type, ent_label, edge_type, weight in entity_pairs:
                if ent_id not in entities_by_id:
                    entities_by_id[ent_id] = (
                        ent_id,
                        ent_type,
                        ent_label,
                        p_fraud,
                        p_fraud,
                        ring_id,
                        suspicious_int,
                        eff_iso,
                    )
                else:
                    prev = entities_by_id[ent_id]
                    entities_by_id[ent_id] = (*prev[:-1], eff_iso)

                links_params.append((case_id, ent_id, edge_type, weight, eff_iso))

        entities_params = list(entities_by_id.values())

        with self.db.connection() as conn:
            conn.executemany(
                """
                INSERT OR IGNORE INTO applications
                (application_id, case_id, session_id, created_at, product_type,
                 applicant_name, applicant_name_masked, dob, id_type, id_number_masked,
                 device_hash, ip_address, ip_subnet, phone_hash, face_cluster_id,
                 doc_template_hash, lighting_segment, device_class, region,
                 ground_truth_label, is_ring_member, planted_ring_id, node_risk_override,
                 raw_metadata_json)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?)
                """,
                apps_params,
            )
            conn.executemany(
                """
                INSERT OR IGNORE INTO cases
                (case_id, session_id, created_at, product_type, status, priority,
                 sla_deadline, assigned_to, applicant_masked_json, applicant_raw_ref,
                 form_data_json, discrepancies_json, decision_json, feature_vector_json,
                 linked_case_ids_json, cluster_id, maker_action, maker_by,
                 checker_action, checker_by, override_recorded, ground_truth_label,
                 artifacts_json, p_fraud, action, is_seeded)
                VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?, NULL, ?, ?, ?, NULL, ?, ?, NULL, NULL,
                        NULL, NULL, 0, ?, ?, ?, ?, 1)
                """,
                cases_params,
            )
            conn.executemany(
                """
                INSERT INTO graph_entities
                (node_id, node_type, label, base_risk, propagated_risk, risk_override,
                 clamped_label, cluster_id, suspicious, metadata_json, updated_at)
                VALUES (?, ?, ?, ?, ?, NULL, NULL, ?, ?, '{}', ?)
                ON CONFLICT(node_id) DO UPDATE SET
                    base_risk = excluded.base_risk,
                    cluster_id = COALESCE(excluded.cluster_id, graph_entities.cluster_id),
                    suspicious = CASE
                        WHEN excluded.suspicious > graph_entities.suspicious THEN excluded.suspicious
                        ELSE graph_entities.suspicious
                    END,
                    updated_at = excluded.updated_at
                """,
                entities_params,
            )
            conn.executemany(
                """
                INSERT OR IGNORE INTO graph_links
                (source_id, target_id, edge_type, weight, metadata_json, created_at)
                VALUES (?, ?, ?, ?, '{}', ?)
                """,
                links_params,
            )

        self.append_audit_log(
            event_type="dataset_seeded",
            actor_id="system",
            actor_role="system",
            entity_type="applications",
            entity_id="seed_500",
            summary=f"Seeded {len(records)} synthetic pilot applications and graph links.",
            details={"count": len(records), "synthetic": True},
        )
        return len(records)

    @staticmethod
    def _insert_graph_nodes_for_record(
        conn: Any,
        *,
        case_id: str,
        label: str,
        base_risk: float,
        cluster_id: Optional[str],
        suspicious: bool,
        device_hash: str,
        ip_address: str,
        phone_hash: str,
        face_cluster_id: str,
        doc_template_hash: str,
        now_iso: str,
    ) -> None:
        conn.execute(
            """
            INSERT INTO graph_entities
            (node_id, node_type, label, base_risk, propagated_risk, risk_override,
             clamped_label, cluster_id, suspicious, metadata_json, updated_at)
            VALUES (?, 'case', ?, ?, ?, NULL, NULL, ?, ?, '{}', ?)
            ON CONFLICT(node_id) DO UPDATE SET
                base_risk = excluded.base_risk,
                cluster_id = COALESCE(excluded.cluster_id, graph_entities.cluster_id),
                suspicious = CASE
                    WHEN excluded.suspicious > graph_entities.suspicious THEN excluded.suspicious
                    ELSE graph_entities.suspicious
                END,
                updated_at = excluded.updated_at
            """,
            (case_id, label, base_risk, base_risk, cluster_id, 1 if suspicious else 0, now_iso),
        )

        entity_pairs = [
            (f"device:{device_hash}", "device", device_hash, "USED_DEVICE", 0.85),
            (f"ip:{ip_address}", "ip", ip_address, "USED_IP", 0.60),
            (f"phone:{phone_hash}", "phone", phone_hash, "USED_PHONE", 0.80),
            (f"face:{face_cluster_id}", "face_cluster", face_cluster_id, "MATCHED_FACE", 1.00),
            (f"doc:{doc_template_hash}", "doc_template", doc_template_hash, "USED_DOC_TEMPLATE", 0.90),
        ]
        for ent_id, ent_type, ent_label, edge_type, weight in entity_pairs:
            conn.execute(
                """
                INSERT INTO graph_entities
                (node_id, node_type, label, base_risk, propagated_risk, risk_override,
                 clamped_label, cluster_id, suspicious, metadata_json, updated_at)
                VALUES (?, ?, ?, ?, ?, NULL, NULL, ?, ?, '{}', ?)
                ON CONFLICT(node_id) DO UPDATE SET
                    updated_at = excluded.updated_at
                """,
                (ent_id, ent_type, ent_label, base_risk, base_risk, cluster_id, 1 if suspicious else 0, now_iso),
            )
            conn.execute(
                """
                INSERT OR IGNORE INTO graph_links
                (source_id, target_id, edge_type, weight, metadata_json, created_at)
                VALUES (?, ?, ?, ?, '{}', ?)
                """,
                (case_id, ent_id, edge_type, weight, now_iso),
            )

    # ------------------------------------------------------------------
    # Applications & Cases CRUD
    # ------------------------------------------------------------------

    def save_application(
        self,
        *,
        application_id: str,
        case_id: str,
        session_id: str,
        product_type: str,
        applicant_name: str,
        applicant_name_masked: str,
        dob: str,
        id_type: str,
        id_number_masked: str,
        device_hash: str,
        ip_address: str,
        phone_hash: str,
        face_cluster_id: str,
        doc_template_hash: str,
        lighting_segment: str = "normal",
        device_class: str = "desktop_web",
        region: str = "north",
        ground_truth_label: Optional[int] = None,
        created_at: Optional[datetime] = None,
        metadata: Optional[dict[str, Any]] = None,
    ) -> None:
        now_dt = created_at or utc_now()
        now_iso = now_dt.isoformat()
        subnet = _ip_subnet24(ip_address)
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO applications
                (application_id, case_id, session_id, created_at, product_type,
                 applicant_name, applicant_name_masked, dob, id_type, id_number_masked,
                 device_hash, ip_address, ip_subnet, phone_hash, face_cluster_id,
                 doc_template_hash, lighting_segment, device_class, region,
                 ground_truth_label, is_ring_member, planted_ring_id, node_risk_override,
                 raw_metadata_json)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NULL, NULL, ?)
                ON CONFLICT(application_id) DO UPDATE SET
                    device_hash = excluded.device_hash,
                    ip_address = excluded.ip_address,
                    ip_subnet = excluded.ip_subnet,
                    phone_hash = excluded.phone_hash,
                    face_cluster_id = excluded.face_cluster_id,
                    doc_template_hash = excluded.doc_template_hash
                """,
                (
                    application_id,
                    case_id,
                    session_id,
                    now_iso,
                    product_type,
                    applicant_name,
                    applicant_name_masked,
                    dob,
                    id_type,
                    id_number_masked,
                    device_hash,
                    ip_address,
                    subnet,
                    phone_hash,
                    face_cluster_id,
                    doc_template_hash,
                    lighting_segment,
                    device_class,
                    region,
                    ground_truth_label,
                    json.dumps(metadata or {}),
                ),
            )
            self._insert_graph_nodes_for_record(
                conn,
                case_id=case_id,
                label=f"{case_id} ({applicant_name_masked})",
                base_risk=0.1,
                cluster_id=None,
                suspicious=False,
                device_hash=device_hash,
                ip_address=ip_address,
                phone_hash=phone_hash,
                face_cluster_id=face_cluster_id,
                doc_template_hash=doc_template_hash,
                now_iso=now_iso,
            )

    def list_applications(self, limit: int = 1000) -> list[dict[str, Any]]:
        with self.db.connection() as conn:
            rows = conn.execute(
                "SELECT * FROM applications ORDER BY created_at DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [dict(r) for r in rows]

    def get_application_by_case(self, case_id: str) -> Optional[dict[str, Any]]:
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT * FROM applications WHERE case_id = ?",
                (case_id,),
            ).fetchone()
        return dict(row) if row else None

    def save_case(
        self,
        case: Case,
        signal_results: Optional[list[SignalResult]] = None,
        feature_vector: Optional[FeatureVector] = None,
        is_seeded: bool = False,
    ) -> None:
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO cases
                (case_id, session_id, created_at, product_type, status, priority,
                 sla_deadline, assigned_to, applicant_masked_json, applicant_raw_ref,
                 form_data_json, discrepancies_json, decision_json, feature_vector_json,
                 linked_case_ids_json, cluster_id, maker_action, maker_by,
                 checker_action, checker_by, override_recorded, ground_truth_label,
                 artifacts_json, p_fraud, action, is_seeded)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(case_id) DO UPDATE SET
                    status = excluded.status,
                    priority = excluded.priority,
                    assigned_to = excluded.assigned_to,
                    discrepancies_json = excluded.discrepancies_json,
                    decision_json = excluded.decision_json,
                    feature_vector_json = COALESCE(excluded.feature_vector_json, cases.feature_vector_json),
                    linked_case_ids_json = excluded.linked_case_ids_json,
                    cluster_id = excluded.cluster_id,
                    maker_action = excluded.maker_action,
                    maker_by = excluded.maker_by,
                    checker_action = excluded.checker_action,
                    checker_by = excluded.checker_by,
                    override_recorded = excluded.override_recorded,
                    ground_truth_label = excluded.ground_truth_label,
                    artifacts_json = excluded.artifacts_json,
                    p_fraud = excluded.p_fraud,
                    action = excluded.action
                """,
                (
                    case.case_id,
                    case.session_id,
                    case.created_at.isoformat(),
                    case.product_type.value,
                    case.status.value,
                    case.priority.value,
                    case.sla_deadline.isoformat(),
                    case.assigned_to,
                    json.dumps(case.applicant_masked),
                    case.applicant_raw_ref,
                    json.dumps(case.form_data),
                    json.dumps(case.discrepancies),
                    case.decision.model_dump_json(),
                    feature_vector.model_dump_json() if feature_vector else None,
                    json.dumps(case.linked_case_ids),
                    case.cluster_id,
                    case.maker_action,
                    case.maker_by,
                    case.checker_action,
                    case.checker_by,
                    1 if case.override_recorded else 0,
                    case.ground_truth_label,
                    json.dumps(case.artifacts),
                    case.decision.p_fraud,
                    case.decision.action.value,
                    1 if is_seeded else 0,
                ),
            )
            if signal_results:
                conn.execute("DELETE FROM signal_results WHERE case_id = ?", (case.case_id,))
                now_iso = utc_now().isoformat()
                for sig in signal_results:
                    conn.execute(
                        """
                        INSERT INTO signal_results
                        (case_id, session_id, detector_name, category, score, confidence,
                         reasons_json, details_json, detector_mode, latency_ms, artifacts_json, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            case.case_id,
                            case.session_id,
                            sig.detector_name,
                            sig.category.value,
                            sig.score,
                            sig.confidence,
                            json.dumps(sig.reasons),
                            json.dumps(sig.details),
                            sig.detector_mode.value,
                            sig.latency_ms,
                            json.dumps(sig.artifacts),
                            now_iso,
                        ),
                    )

    @staticmethod
    def _row_to_case(row: Any) -> Case:
        return Case(
            case_id=row["case_id"],
            session_id=row["session_id"],
            created_at=_parse_dt(row["created_at"]),
            product_type=ProductType(row["product_type"]),
            status=CaseStatus(row["status"]),
            priority=CasePriority(row["priority"]),
            sla_deadline=_parse_dt(row["sla_deadline"]),
            assigned_to=row["assigned_to"],
            applicant_masked=json.loads(row["applicant_masked_json"]),
            applicant_raw_ref=row["applicant_raw_ref"],
            form_data=json.loads(row["form_data_json"]),
            discrepancies=json.loads(row["discrepancies_json"]),
            decision=Decision.model_validate_json(row["decision_json"]),
            linked_case_ids=json.loads(row["linked_case_ids_json"]),
            cluster_id=row["cluster_id"],
            maker_action=row["maker_action"],
            maker_by=row["maker_by"],
            checker_action=row["checker_action"],
            checker_by=row["checker_by"],
            override_recorded=bool(row["override_recorded"]),
            ground_truth_label=row["ground_truth_label"],
            artifacts=json.loads(row["artifacts_json"]),
        )

    def get_case(self, case_id: str) -> Optional[Case]:
        with self.db.connection() as conn:
            row = conn.execute("SELECT * FROM cases WHERE case_id = ?", (case_id,)).fetchone()
        return self._row_to_case(row) if row else None

    def list_cases(
        self,
        status: Optional[CaseStatus] = None,
        priority: Optional[CasePriority] = None,
        product_type: Optional[ProductType] = None,
        cluster_id: Optional[str] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> tuple[list[Case], int]:
        clauses: list[str] = []
        params: list[Any] = []
        if status is not None:
            clauses.append("status = ?")
            params.append(status.value)
        if priority is not None:
            clauses.append("priority = ?")
            params.append(priority.value)
        if product_type is not None:
            clauses.append("product_type = ?")
            params.append(product_type.value)
        if cluster_id is not None:
            clauses.append("cluster_id = ?")
            params.append(cluster_id)

        where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        with self.db.connection() as conn:
            total_row = conn.execute(
                f"SELECT COUNT(*) AS cnt FROM cases {where_sql}",
                tuple(params),
            ).fetchone()
            total = int(total_row["cnt"]) if total_row else 0
            rows = conn.execute(
                f"SELECT * FROM cases {where_sql} ORDER BY created_at DESC LIMIT ? OFFSET ?",
                tuple(params + [limit, offset]),
            ).fetchall()
        return [self._row_to_case(r) for r in rows], total

    def get_signal_results(self, case_id: str) -> list[SignalResult]:
        with self.db.connection() as conn:
            rows = conn.execute(
                "SELECT * FROM signal_results WHERE case_id = ? ORDER BY id ASC",
                (case_id,),
            ).fetchall()
        return [
            SignalResult(
                detector_name=r["detector_name"],
                category=r["category"],
                score=r["score"],
                confidence=r["confidence"],
                reasons=json.loads(r["reasons_json"]),
                details=json.loads(r["details_json"]),
                detector_mode=r["detector_mode"],
                latency_ms=r["latency_ms"],
                artifacts=json.loads(r["artifacts_json"]),
            )
            for r in rows
        ]

    def get_feature_vector(self, case_id: str) -> Optional[FeatureVector]:
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT feature_vector_json FROM cases WHERE case_id = ?",
                (case_id,),
            ).fetchone()
        if row and row["feature_vector_json"]:
            return FeatureVector.model_validate_json(row["feature_vector_json"])
        return None

    # ------------------------------------------------------------------
    # Policies
    # ------------------------------------------------------------------

    def get_active_policy(self, product_type: ProductType) -> Policy:
        with self.db.connection() as conn:
            row = conn.execute(
                """
                SELECT policy_json FROM policies
                WHERE product_type = ? AND status = 'active'
                ORDER BY created_at DESC LIMIT 1
                """,
                (product_type.value,),
            ).fetchone()
        if row is None:
            self.ensure_default_policies()
            return self.get_active_policy(product_type)
        return Policy.model_validate_json(row["policy_json"])

    def get_policy(self, version: str) -> Optional[Policy]:
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT policy_json FROM policies WHERE version = ?",
                (version,),
            ).fetchone()
        return Policy.model_validate_json(row["policy_json"]) if row else None

    def list_policies(self, product_type: Optional[ProductType] = None) -> list[Policy]:
        with self.db.connection() as conn:
            if product_type is not None:
                rows = conn.execute(
                    "SELECT policy_json FROM policies WHERE product_type = ? ORDER BY created_at DESC",
                    (product_type.value,),
                ).fetchall()
            else:
                rows = conn.execute(
                    "SELECT policy_json FROM policies ORDER BY product_type ASC, created_at DESC"
                ).fetchall()
        return [Policy.model_validate_json(r["policy_json"]) for r in rows]

    def save_policy(self, policy: Policy) -> Policy:
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO policies
                (version, product_type, status, shadow_mode, policy_json,
                 created_by, approved_by, created_at, approved_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(version) DO UPDATE SET
                    status = excluded.status,
                    shadow_mode = excluded.shadow_mode,
                    policy_json = excluded.policy_json,
                    approved_by = excluded.approved_by,
                    approved_at = excluded.approved_at
                """,
                (
                    policy.version,
                    policy.product_type.value,
                    policy.status.value,
                    1 if policy.shadow_mode else 0,
                    policy.model_dump_json(),
                    policy.created_by,
                    policy.approved_by,
                    policy.created_at.isoformat(),
                    policy.approved_at.isoformat() if policy.approved_at else None,
                ),
            )
        self.append_audit_log(
            event_type="policy_saved",
            actor_id=policy.created_by,
            actor_role="fraud_risk_manager",
            entity_type="policy",
            entity_id=policy.version,
            summary=f"Policy {policy.version} ({policy.product_type.value}) saved with status {policy.status.value}.",
            details={"status": policy.status.value, "product_type": policy.product_type.value},
        )
        return policy

    def activate_policy(self, version: str, approved_by: str) -> Policy:
        policy = self.get_policy(version)
        if policy is None:
            raise KeyError(f"Policy version not found: {version}")
        if approved_by == policy.created_by:
            raise ValueError("Maker-checker violation: approved_by must differ from created_by")

        now = utc_now()
        with self.db.connection() as conn:
            # Archive currently active policy for the same product
            rows = conn.execute(
                "SELECT version, policy_json FROM policies WHERE product_type = ? AND status = 'active'",
                (policy.product_type.value,),
            ).fetchall()
            for r in rows:
                old_p = Policy.model_validate_json(r["policy_json"])
                old_p.status = PolicyStatus.ARCHIVED
                conn.execute(
                    "UPDATE policies SET status = 'archived', policy_json = ? WHERE version = ?",
                    (old_p.model_dump_json(), old_p.version),
                )

            policy.status = PolicyStatus.ACTIVE
            policy.approved_by = approved_by
            policy.approved_at = now
            conn.execute(
                """
                UPDATE policies
                SET status = 'active', approved_by = ?, approved_at = ?, policy_json = ?
                WHERE version = ?
                """,
                (approved_by, now.isoformat(), policy.model_dump_json(), version),
            )

        self.append_audit_log(
            event_type="policy_activated",
            actor_id=approved_by,
            actor_role="fraud_risk_manager",
            entity_type="policy",
            entity_id=version,
            summary=f"Policy {version} approved and activated by {approved_by}.",
            details={"created_by": policy.created_by, "approved_by": approved_by},
        )
        return policy

    # ------------------------------------------------------------------
    # Feedback & Maker-Checker
    # ------------------------------------------------------------------

    def record_feedback(
        self,
        case_id: str,
        feedback: FeedbackRequest,
        previous_action: Optional[str] = None,
        previous_p_fraud: Optional[float] = None,
    ) -> str:
        fb_id = f"fb_{uuid.uuid4().hex[:12]}"
        now_iso = utc_now().isoformat()
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO feedback_events
                (feedback_id, case_id, analyst_id, action, ground_truth_label,
                 reason, override_agent, previous_action, previous_p_fraud, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    fb_id,
                    case_id,
                    feedback.analyst_id,
                    feedback.action,
                    feedback.ground_truth_label,
                    feedback.reason,
                    1 if feedback.override_agent else 0,
                    previous_action,
                    previous_p_fraud,
                    now_iso,
                ),
            )
        self.append_audit_log(
            event_type="analyst_feedback",
            actor_id=feedback.analyst_id,
            actor_role="kyc_analyst",
            entity_type="case",
            entity_id=case_id,
            summary=f"Analyst {feedback.analyst_id} recorded '{feedback.action}' (override={feedback.override_agent}).",
            details=feedback.model_dump(),
        )
        return fb_id

    def list_feedback(self, limit: int = 500) -> list[dict[str, Any]]:
        with self.db.connection() as conn:
            rows = conn.execute(
                "SELECT * FROM feedback_events ORDER BY created_at DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [dict(r) for r in rows]

    # ------------------------------------------------------------------
    # Model Versions
    # ------------------------------------------------------------------

    def save_model_version(
        self,
        metrics: EvalMetricsSnapshot,
        artifact_path: str,
        is_champion: bool = False,
        metadata: Optional[dict[str, Any]] = None,
    ) -> None:
        with self.db.connection() as conn:
            if is_champion:
                conn.execute("UPDATE model_versions SET is_champion = 0")
            conn.execute(
                """
                INSERT INTO model_versions
                (version, artifact_path, is_champion, auc, precision_score, recall_score,
                 false_reject_rate, accuracy, eval_sample_count, metrics_json, metadata_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(version) DO UPDATE SET
                    artifact_path = excluded.artifact_path,
                    is_champion = excluded.is_champion,
                    auc = excluded.auc,
                    precision_score = excluded.precision_score,
                    recall_score = excluded.recall_score,
                    false_reject_rate = excluded.false_reject_rate,
                    accuracy = excluded.accuracy,
                    eval_sample_count = excluded.eval_sample_count,
                    metrics_json = excluded.metrics_json,
                    metadata_json = excluded.metadata_json
                """,
                (
                    metrics.model_version,
                    artifact_path,
                    1 if is_champion else 0,
                    metrics.auc,
                    metrics.precision,
                    metrics.recall,
                    metrics.false_reject_rate,
                    metrics.accuracy,
                    metrics.eval_sample_count,
                    metrics.model_dump_json(),
                    json.dumps(metadata or {}),
                    metrics.evaluated_at.isoformat(),
                ),
            )

    def get_champion_model(self) -> Optional[dict[str, Any]]:
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT * FROM model_versions WHERE is_champion = 1 ORDER BY created_at DESC LIMIT 1"
            ).fetchone()
        if not row:
            return None
        d = dict(row)
        d["metrics"] = EvalMetricsSnapshot.model_validate_json(row["metrics_json"])
        d["metadata"] = json.loads(row["metadata_json"])
        return d

    def list_model_versions(self) -> list[EvalMetricsSnapshot]:
        with self.db.connection() as conn:
            rows = conn.execute(
                "SELECT metrics_json FROM model_versions ORDER BY created_at ASC"
            ).fetchall()
        return [EvalMetricsSnapshot.model_validate_json(r["metrics_json"]) for r in rows]

    # ------------------------------------------------------------------
    # Graph Entities & Node Risk Overrides
    # ------------------------------------------------------------------

    def set_node_risk_override(
        self,
        node_id: str,
        propagated_risk: float,
        clamped_label: Optional[int] = None,
        cluster_id: Optional[str] = None,
        suspicious: Optional[bool] = None,
    ) -> None:
        now_iso = utc_now().isoformat()
        with self.db.connection() as conn:
            conn.execute(
                """
                UPDATE graph_entities
                SET propagated_risk = ?,
                    risk_override = ?,
                    clamped_label = COALESCE(?, clamped_label),
                    cluster_id = COALESCE(?, cluster_id),
                    suspicious = COALESCE(?, suspicious),
                    updated_at = ?
                WHERE node_id = ?
                """,
                (
                    propagated_risk,
                    propagated_risk,
                    clamped_label,
                    cluster_id,
                    (1 if suspicious else 0) if suspicious is not None else None,
                    now_iso,
                    node_id,
                ),
            )
            conn.execute(
                "UPDATE applications SET node_risk_override = ? WHERE case_id = ?",
                (propagated_risk, node_id),
            )

    def get_node_risk_overrides(self) -> dict[str, dict[str, Any]]:
        with self.db.connection() as conn:
            rows = conn.execute(
                """
                SELECT node_id, base_risk, propagated_risk, risk_override, clamped_label, cluster_id, suspicious
                FROM graph_entities
                WHERE node_type = 'case'
                """
            ).fetchall()
        return {r["node_id"]: dict(r) for r in rows}

    def get_case_propagated_risk(self, case_id: str) -> Optional[float]:
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT propagated_risk, risk_override FROM graph_entities WHERE node_id = ?",
                (case_id,),
            ).fetchone()
        if not row:
            return None
        val = row["risk_override"] if row["risk_override"] is not None else row["propagated_risk"]
        return float(val) if val is not None else None

    def update_case_linkage(
        self,
        case_id: str,
        linked_case_ids: list[str],
        cluster_id: Optional[str],
    ) -> None:
        with self.db.connection() as conn:
            conn.execute(
                "UPDATE cases SET linked_case_ids_json = ?, cluster_id = ? WHERE case_id = ?",
                (json.dumps(linked_case_ids), cluster_id, case_id),
            )

    # ------------------------------------------------------------------
    # Immutable Audit Log (SHA-256 hash chain)
    # ------------------------------------------------------------------

    @staticmethod
    def _compute_entry_hash(
        prev_hash: str,
        log_id: str,
        timestamp_iso: str,
        event_type: str,
        actor_id: str,
        entity_type: str,
        entity_id: str,
        payload_hash: str,
        summary: str,
    ) -> str:
        canonical = "|".join([
            prev_hash,
            log_id,
            timestamp_iso,
            event_type,
            actor_id,
            entity_type,
            entity_id,
            payload_hash,
            summary,
        ])
        return "sha256:" + hashlib.sha256(canonical.encode("utf-8")).hexdigest()

    def append_audit_log(
        self,
        *,
        event_type: str,
        actor_id: str,
        actor_role: str,
        entity_type: str,
        entity_id: str,
        summary: str,
        details: Optional[dict[str, Any]] = None,
    ) -> AuditLogEntry:
        log_id = f"log_{uuid.uuid4().hex[:16]}"
        now = utc_now()
        now_iso = now.isoformat()
        details_dict = details or {}
        details_json = json.dumps(details_dict, sort_keys=True, default=str)
        payload_hash = "sha256:" + hashlib.sha256(details_json.encode("utf-8")).hexdigest()

        with self.db.connection() as conn:
            prev_row = conn.execute(
                "SELECT entry_hash FROM audit_log ORDER BY seq DESC LIMIT 1"
            ).fetchone()
            prev_hash = prev_row["entry_hash"] if prev_row else GENESIS_HASH
            entry_hash = self._compute_entry_hash(
                prev_hash,
                log_id,
                now_iso,
                event_type,
                actor_id,
                entity_type,
                entity_id,
                payload_hash,
                summary,
            )
            conn.execute(
                """
                INSERT INTO audit_log
                (log_id, timestamp, event_type, actor_id, actor_role, entity_type,
                 entity_id, payload_hash, prev_hash, entry_hash, summary, details_json)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    log_id,
                    now_iso,
                    event_type,
                    actor_id,
                    actor_role,
                    entity_type,
                    entity_id,
                    payload_hash,
                    prev_hash,
                    entry_hash,
                    summary,
                    details_json,
                ),
            )

        return AuditLogEntry(
            log_id=log_id,
            timestamp=now,
            event_type=event_type,
            actor_id=actor_id,
            actor_role=actor_role,
            entity_type=entity_type,
            entity_id=entity_id,
            payload_hash=payload_hash,
            summary=summary,
            details=details_dict,
        )

    def list_audit_logs(
        self, limit: int = 100, entity_id: Optional[str] = None
    ) -> list[AuditLogEntry]:
        with self.db.connection() as conn:
            if entity_id:
                rows = conn.execute(
                    "SELECT * FROM audit_log WHERE entity_id = ? ORDER BY seq DESC LIMIT ?",
                    (entity_id, limit),
                ).fetchall()
            else:
                rows = conn.execute(
                    "SELECT * FROM audit_log ORDER BY seq DESC LIMIT ?",
                    (limit,),
                ).fetchall()
        return [
            AuditLogEntry(
                log_id=r["log_id"],
                timestamp=_parse_dt(r["timestamp"]),
                event_type=r["event_type"],
                actor_id=r["actor_id"],
                actor_role=r["actor_role"],
                entity_type=r["entity_type"],
                entity_id=r["entity_id"],
                payload_hash=r["payload_hash"],
                summary=r["summary"],
                details=json.loads(r["details_json"]),
            )
            for r in rows
        ]

    def verify_audit_chain(self) -> bool:
        """Verify integrity of the entire SHA-256 hash chain in audit_log."""
        with self.db.connection() as conn:
            rows = conn.execute("SELECT * FROM audit_log ORDER BY seq ASC").fetchall()
        expected_prev = GENESIS_HASH
        for r in rows:
            if r["prev_hash"] != expected_prev:
                return False
            expected_entry = self._compute_entry_hash(
                r["prev_hash"],
                r["log_id"],
                r["timestamp"],
                r["event_type"],
                r["actor_id"],
                r["entity_type"],
                r["entity_id"],
                r["payload_hash"],
                r["summary"],
            )
            if r["entry_hash"] != expected_entry:
                return False
            expected_prev = r["entry_hash"]
        return True

    # ------------------------------------------------------------------
    # Webhooks, Retention & Business Assumptions
    # ------------------------------------------------------------------

    def get_retention_config(self) -> RetentionConfig:
        with self.db.connection() as conn:
            row = conn.execute("SELECT config_json FROM retention_config WHERE id = 1").fetchone()
        if row is None:
            return RetentionConfig()
        return RetentionConfig.model_validate_json(row["config_json"])

    def save_retention_config(self, cfg: RetentionConfig) -> RetentionConfig:
        now = utc_now()
        cfg.updated_at = now
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO retention_config (id, config_json, updated_at)
                VALUES (1, ?, ?)
                ON CONFLICT(id) DO UPDATE SET config_json = excluded.config_json, updated_at = excluded.updated_at
                """,
                (cfg.model_dump_json(), now.isoformat()),
            )
        return cfg

    def get_business_assumptions(self) -> BusinessAssumptions:
        with self.db.connection() as conn:
            row = conn.execute("SELECT assumptions_json FROM business_assumptions WHERE id = 1").fetchone()
        if row is None:
            return BusinessAssumptions()
        return BusinessAssumptions.model_validate_json(row["assumptions_json"])

    def save_business_assumptions(self, assump: BusinessAssumptions) -> BusinessAssumptions:
        now_iso = utc_now().isoformat()
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO business_assumptions (id, assumptions_json, updated_at)
                VALUES (1, ?, ?)
                ON CONFLICT(id) DO UPDATE SET assumptions_json = excluded.assumptions_json, updated_at = excluded.updated_at
                """,
                (assump.model_dump_json(), now_iso),
            )
        return assump

    def list_webhooks(self) -> list[WebhookConfig]:
        with self.db.connection() as conn:
            rows = conn.execute("SELECT * FROM webhooks ORDER BY created_at DESC").fetchall()
        return [
            WebhookConfig(
                webhook_id=r["webhook_id"],
                url=r["url"],
                events=json.loads(r["events_json"]),
                enabled=bool(r["enabled"]),
                secret_masked=r["secret_masked"],
                created_at=_parse_dt(r["created_at"]),
            )
            for r in rows
        ]

    def save_webhook(self, wh: WebhookConfig) -> WebhookConfig:
        with self.db.connection() as conn:
            conn.execute(
                """
                INSERT INTO webhooks (webhook_id, url, events_json, enabled, secret_masked, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(webhook_id) DO UPDATE SET
                    url = excluded.url,
                    events_json = excluded.events_json,
                    enabled = excluded.enabled,
                    secret_masked = excluded.secret_masked
                """,
                (
                    wh.webhook_id,
                    wh.url,
                    json.dumps(wh.events),
                    1 if wh.enabled else 0,
                    wh.secret_masked,
                    wh.created_at.isoformat(),
                ),
            )
        return wh

    def delete_webhook(self, webhook_id: str) -> bool:
        with self.db.connection() as conn:
            cur = conn.execute("DELETE FROM webhooks WHERE webhook_id = ?", (webhook_id,))
            return cur.rowcount > 0
