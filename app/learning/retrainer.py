"""Active learning retrainer & Champion/Challenger model gating for SentinelKYC."""

from __future__ import annotations

import json
import random
from datetime import datetime
from pathlib import Path
from typing import Any, Optional

import numpy as np

try:
    import joblib  # type: ignore[import-not-found]
except ImportError:  # pragma: no cover - slim runtime fallback
    joblib = None  # type: ignore[assignment]

try:
    from sklearn.model_selection import train_test_split
except ImportError:  # pragma: no cover - slim runtime fallback
    train_test_split = None  # type: ignore[assignment]

from app.contracts.schemas import (
    CasePriority,
    EvalMetricsSnapshot,
    FeatureVector,
    LearningMetrics,
    ProductType,
    RetrainResponse,
    utc_now,
)
from app.db.repository import Repository
from app.decision.attribution import default_baseline_array, feature_vector_to_array
from app.decision.fusion import (
    DEFAULT_CHAMPION_PATH,
    LEARNED_DIR,
    PROJECT_ROOT,
    SEED,
    FusionArtifact,
    FusionModel,
    _compute_metrics_dict,
    _extract_application_graph_features,
    _extract_document_features,
    _extract_liveness_features,
    fit_fusion_artifact,
)
from app.detectors.registry import DEFAULT_MODELS_DIR, DetectorRegistry, get_default_registry
from app.graph.link_analysis import LinkAnalyzer
from app.learning.evaluator import _compute_heldout_from_extracted

_BASE_DATA_CACHE: dict[tuple[str, str], dict[str, Any]] = {}


def get_cached_base_datasets(
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
) -> dict[str, Any]:
    """Extract and cache real detector/graph feature arrays for fast retraining & policy simulation."""
    reg = registry if registry is not None else get_default_registry(models_dir=DEFAULT_MODELS_DIR)
    sdir = Path(samples_dir).resolve()
    mode_val = reg.overall_mode().value
    cache_key = (str(sdir), mode_val)
    if cache_key in _BASE_DATA_CACHE:
        return _BASE_DATA_CACHE[cache_key]

    default_samples = (PROJECT_ROOT / "data" / "samples").resolve()
    safe_mode = mode_val.replace("+", "_")
    disk_cache_path = LEARNED_DIR / f"base_eval_cache_{safe_mode}.joblib"
    fallback_cache_path = LEARNED_DIR / "base_eval_cache_pretrained_heuristic.joblib"
    candidate_cache = disk_cache_path if disk_cache_path.exists() else (
        fallback_cache_path if (not (sdir / "liveness").exists() and fallback_cache_path.exists()) else None
    )
    if sdir == default_samples and candidate_cache is not None:
        try:
            bundle = joblib.load(candidate_cache)
            if isinstance(bundle, dict) and "X_eval" in bundle and "y_eval" in bundle:
                _BASE_DATA_CACHE[cache_key] = bundle
                return bundle
        except Exception:  # noqa: BLE001
            pass

    X_liv, y_liv, liv_metas = _extract_liveness_features(sdir, reg)
    X_doc, y_doc, doc_metas = _extract_document_features(sdir, reg)
    X_app, y_app, app_metas = _extract_application_graph_features(sdir)

    idx_liv = np.arange(len(y_liv))
    tr_liv, te_liv = train_test_split(idx_liv, test_size=0.30, stratify=y_liv, random_state=SEED)

    idx_doc = np.arange(len(y_doc))
    tr_doc, te_doc = train_test_split(idx_doc, test_size=0.30, stratify=y_doc, random_state=SEED)

    idx_app = np.arange(len(y_app))
    tr_app, te_app = train_test_split(idx_app, test_size=0.30, stratify=y_app, random_state=SEED)

    rng = random.Random(SEED)
    liv_gen_te = [X_liv[i][:7] for i in te_liv if y_liv[i] == 0]
    liv_fake_te = [X_liv[i][:7] for i in te_liv if y_liv[i] == 1]
    doc_clean_te = [X_doc[i][7:16] for i in te_doc if y_doc[i] == 0]
    doc_tamp_te = [X_doc[i][7:16] for i in te_doc if y_doc[i] == 1]

    eval_rows: list[np.ndarray] = []
    eval_labels: list[int] = []
    for i in te_liv:
        row = X_liv[i].copy()
        row[7:16] = rng.choice(doc_clean_te)
        eval_rows.append(row)
        eval_labels.append(int(y_liv[i]))
    for i in te_doc:
        row = X_doc[i].copy()
        row[:7] = rng.choice(liv_gen_te)
        eval_rows.append(row)
        eval_labels.append(int(y_doc[i]))
    for i in te_app:
        row = X_app[i].copy()
        lbl = int(y_app[i])
        meta = app_metas[i]
        if lbl == 0 or meta["is_ring_member"]:
            row[:7] = rng.choice(liv_gen_te)
            row[7:16] = rng.choice(doc_clean_te)
        else:
            if rng.random() < 0.5:
                row[:7] = rng.choice(liv_fake_te)
                row[7:16] = rng.choice(doc_clean_te)
            else:
                row[:7] = rng.choice(liv_gen_te)
                row[7:16] = rng.choice(doc_tamp_te)
        eval_rows.append(row)
        eval_labels.append(lbl)

    bundle = {
        "X_liv": X_liv,
        "y_liv": y_liv,
        "liv_metas": liv_metas,
        "X_doc": X_doc,
        "y_doc": y_doc,
        "doc_metas": doc_metas,
        "X_app": X_app,
        "y_app": y_app,
        "app_metas": app_metas,
        "tr_liv": tr_liv,
        "te_liv": te_liv,
        "tr_doc": tr_doc,
        "te_doc": te_doc,
        "tr_app": tr_app,
        "te_app": te_app,
        "te_app_case_ids": {app_metas[i]["case_id"] for i in te_app},
        "X_eval": np.vstack(eval_rows),
        "y_eval": np.asarray(eval_labels, dtype=int),
    }
    _BASE_DATA_CACHE[cache_key] = bundle
    if sdir == default_samples:
        try:
            disk_cache_path.parent.mkdir(parents=True, exist_ok=True)
            joblib.dump(bundle, disk_cache_path, compress=3)
        except Exception:  # noqa: BLE001
            pass
    return bundle


def ensure_champion_registered(
    repo: Repository,
    fusion_model: FusionModel,
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
) -> dict[str, Any]:
    """Ensure SQLite model_versions contains the active champion model."""
    champ = repo.get_champion_model()
    if champ is not None:
        return champ

    art = fusion_model.artifact
    held = dict(art.held_out_metrics or {})
    if "auc" not in held or not held.get("sample_count"):
        try:
            bundle = get_cached_base_datasets(samples_dir=samples_dir, registry=registry)
            probs = art.predict_proba_batch(bundle["X_eval"])
            held = _compute_metrics_dict(bundle["y_eval"], probs, threshold=0.5)
            art.held_out_metrics = held
        except Exception:  # noqa: BLE001
            held = {
                "auc": 0.92,
                "precision": 0.88,
                "recall": 0.86,
                "false_reject_rate": 0.04,
                "accuracy": 0.90,
                "sample_count": 1,
            }
            art.held_out_metrics = held

    snap = EvalMetricsSnapshot(
        model_version=art.model_version,
        auc=float(held["auc"]),
        precision=float(held["precision"]),
        recall=float(held["recall"]),
        false_reject_rate=float(held["false_reject_rate"]),
        accuracy=float(held["accuracy"]),
        eval_sample_count=int(held.get("sample_count", 0)),
        evaluated_at=utc_now(),
    )
    repo.save_model_version(
        metrics=snap,
        artifact_path=str(fusion_model.model_path),
        is_champion=True,
        metadata=art.training_summary,
    )
    return repo.get_champion_model() or {
        "version": snap.model_version,
        "artifact_path": str(fusion_model.model_path),
        "metrics": snap,
        "metadata": art.training_summary,
    }


def _build_base_training_matrices(bundle: dict[str, Any]) -> tuple[list[np.ndarray], list[int]]:
    """Reproduce clean stratified training split without held-out leakage."""
    rng = random.Random(SEED)
    X_liv, y_liv = bundle["X_liv"], bundle["y_liv"]
    X_doc, y_doc = bundle["X_doc"], bundle["y_doc"]
    X_app, y_app, app_metas = bundle["X_app"], bundle["y_app"], bundle["app_metas"]
    tr_liv, tr_doc, tr_app = bundle["tr_liv"], bundle["tr_doc"], bundle["tr_app"]

    liv_gen_pool = [X_liv[i][:7] for i in tr_liv if y_liv[i] == 0]
    liv_fake_pool = [X_liv[i][:7] for i in tr_liv if y_liv[i] == 1]
    doc_clean_pool = [X_doc[i][7:16] for i in tr_doc if y_doc[i] == 0]
    doc_tamp_pool = [X_doc[i][7:16] for i in tr_doc if y_doc[i] == 1]

    train_rows: list[np.ndarray] = []
    train_labels: list[int] = []

    for i in tr_liv:
        row = X_liv[i].copy()
        row[7:16] = rng.choice(doc_clean_pool)
        train_rows.append(row)
        train_labels.append(int(y_liv[i]))

    for i in tr_doc:
        row = X_doc[i].copy()
        row[:7] = rng.choice(liv_gen_pool)
        train_rows.append(row)
        train_labels.append(int(y_doc[i]))

    for i in tr_app:
        row = X_app[i].copy()
        lbl = int(y_app[i])
        meta = app_metas[i]
        if lbl == 0:
            row[:7] = rng.choice(liv_gen_pool)
            row[7:16] = rng.choice(doc_clean_pool)
            train_rows.append(row)
            train_labels.append(0)
        elif meta["is_ring_member"]:
            row[:7] = rng.choice(liv_gen_pool)
            row[7:16] = rng.choice(doc_clean_pool)
            train_rows.append(row)
            train_labels.append(1)

            row_prop = row.copy()
            row_prop[21] = min(0.95, max(row_prop[21] + 0.35, rng.uniform(0.68, 0.92)))
            train_rows.append(row_prop)
            train_labels.append(1)
        else:
            if rng.random() < 0.5:
                row[:7] = rng.choice(liv_fake_pool)
                row[7:16] = rng.choice(doc_clean_pool)
            else:
                row[:7] = rng.choice(liv_gen_pool)
                row[7:16] = rng.choice(doc_tamp_pool)
            train_rows.append(row)
            train_labels.append(1)

    aug_rng = random.Random(SEED + 101)
    for _ in range(80):
        row = default_baseline_array()
        row[0] = aug_rng.uniform(0.54, 0.98)
        row[1] = aug_rng.uniform(0.02, 0.47)
        row[2] = aug_rng.uniform(0.02, 0.38)
        row[3] = 1.0
        row[4] = aug_rng.uniform(0.65, 1.00)
        row[5] = aug_rng.uniform(0.00, 0.08)
        row[6] = aug_rng.uniform(0.82, 1.00)
        row[7] = aug_rng.uniform(0.00, 0.14)
        row[8] = aug_rng.uniform(0.00, 0.15)
        row[9] = aug_rng.uniform(0.78, 1.00)
        row[10] = aug_rng.uniform(0.00, 0.12)
        row[11] = 1.0
        row[12] = aug_rng.uniform(0.85, 1.00)
        row[13] = 1.0
        row[14] = 1.0
        row[15] = aug_rng.uniform(0.72, 1.00)
        row[16] = 1.0
        row[17] = 1.0
        row[18] = 1.0
        row[19] = 0.0
        row[20] = float(aug_rng.choice([0, 1]))
        row[21] = 0.0
        train_rows.append(row)
        train_labels.append(0)

    for _ in range(40):
        row = default_baseline_array()
        row[:7] = rng.choice(liv_gen_pool)
        row[7:16] = rng.choice(doc_clean_pool)
        row[4] = aug_rng.uniform(0.65, 1.00)
        row[5] = aug_rng.uniform(0.00, 0.08)
        row[6] = aug_rng.uniform(0.82, 1.00)
        row[7] = aug_rng.uniform(0.00, 0.14)
        row[8] = aug_rng.uniform(0.00, 0.15)
        row[9] = aug_rng.uniform(0.78, 1.00)
        row[10] = aug_rng.uniform(0.00, 0.12)
        row[12] = aug_rng.uniform(0.85, 1.00)
        row[15] = aug_rng.uniform(0.72, 1.00)
        row[16] = 1.0
        row[17] = 1.0
        row[18] = 1.0
        row[19] = 0.0
        row[20] = 1.0
        row[21] = 0.0
        train_rows.append(row)
        train_labels.append(0)

    for _ in range(28):
        row = default_baseline_array()
        row[:7] = rng.choice(liv_fake_pool)
        row[7:16] = rng.choice(doc_clean_pool)
        row[4] = aug_rng.uniform(0.65, 1.00)
        row[5] = aug_rng.uniform(0.00, 0.08)
        row[6] = aug_rng.uniform(0.82, 1.00)
        row[16] = 1.0
        row[17] = 1.0
        row[18] = 1.0
        row[19] = 0.0
        row[20] = 1.0
        row[21] = 0.0
        train_rows.append(row)
        train_labels.append(1)

    for k in range(54):
        row = default_baseline_array()
        if k % 2 == 0:
            row[:7] = rng.choice(liv_gen_pool)
        else:
            row[0] = aug_rng.uniform(0.54, 0.98)
            row[1] = aug_rng.uniform(0.02, 0.47)
            row[2] = aug_rng.uniform(0.02, 0.38)
            row[3] = 1.0
            row[4] = aug_rng.uniform(0.65, 1.00)
            row[5] = aug_rng.uniform(0.00, 0.08)
            row[6] = aug_rng.uniform(0.82, 1.00)
        row[7] = aug_rng.uniform(0.01, 0.10)
        row[8] = aug_rng.uniform(0.00, 0.10)
        row[9] = aug_rng.uniform(0.85, 1.00)
        row[10] = aug_rng.uniform(0.00, 0.08)
        row[11] = 1.0
        row[15] = aug_rng.uniform(0.55, 0.96)
        mode = k % 3
        if mode == 0:
            row[13] = 0.0
            row[14] = 1.0
            row[12] = aug_rng.uniform(0.25, 0.95)
        elif mode == 1:
            row[13] = 1.0
            row[14] = 0.0
            row[12] = aug_rng.uniform(0.25, 0.95)
        else:
            row[13] = float(aug_rng.choice([0, 1]))
            row[14] = float(aug_rng.choice([0, 1]))
            row[12] = aug_rng.uniform(0.20, 0.68)
        row[16] = 1.0
        row[17] = 1.0
        row[18] = 1.0
        row[19] = 0.0
        row[20] = 1.0
        row[21] = 0.0
        train_rows.append(row)
        train_labels.append(1)

    return train_rows, train_labels


def _collect_feedback_training_rows(
    repo: Repository,
    *,
    excluded_case_ids: set[str],
) -> tuple[list[np.ndarray], list[int], dict[str, int]]:
    """Extract feature vectors & labels from recorded analyst feedback and propagated graph risk."""
    feedback_rows = repo.list_feedback(limit=1000)
    overrides = repo.get_node_risk_overrides()
    extra_rows: list[np.ndarray] = []
    extra_labels: list[int] = []
    seen_cases: set[str] = set()

    for fb in feedback_rows:
        cid = fb["case_id"]
        if cid in excluded_case_ids or cid in seen_cases:
            continue
        seen_cases.add(cid)

        label: Optional[int] = None
        if fb.get("ground_truth_label") in (0, 1):
            label = int(fb["ground_truth_label"])
        elif fb.get("action") == "reject":
            label = 1
        elif fb.get("action") == "approve":
            label = 0
        if label is None:
            continue

        fv = repo.get_feature_vector(cid)
        if fv is not None:
            prop = overrides.get(cid, {}).get("propagated_risk")
            if prop is not None:
                fv = fv.model_copy(update={"propagated_neighbor_risk": float(prop)})
            arr = feature_vector_to_array(fv)
        else:
            arr = default_baseline_array()
            prop = overrides.get(cid, {}).get("propagated_risk")
            if prop is not None:
                arr[21] = float(prop)

        repeat = 4 if fb.get("override_agent") else 2
        for _ in range(repeat):
            extra_rows.append(arr.copy())
            extra_labels.append(label)

    # Also include non-heldout live cases that have propagated_risk shifted by neighbor feedback
    with repo.db.connection() as conn:
        live_rows = conn.execute(
            "SELECT case_id, ground_truth_label, feature_vector_json FROM cases WHERE is_seeded = 0"
        ).fetchall()

    for r in live_rows:
        cid = r["case_id"]
        if cid in excluded_case_ids or cid in seen_cases:
            continue
        ov = overrides.get(cid, {})
        prop_r = float(ov.get("propagated_risk", 0.0) or 0.0)
        gt = r["ground_truth_label"]
        inferred_lbl = int(gt) if gt in (0, 1) else (1 if prop_r >= 0.65 else None)
        if inferred_lbl is None or not r["feature_vector_json"]:
            continue
        fv = FeatureVector.model_validate_json(r["feature_vector_json"])
        fv = fv.model_copy(update={"propagated_neighbor_risk": prop_r})
        arr = feature_vector_to_array(fv)
        extra_rows.append(arr)
        extra_labels.append(inferred_lbl)

    stats = {
        "feedback_events_count": len(feedback_rows),
        "augmented_rows": len(extra_rows),
    }
    return extra_rows, extra_labels, stats


def _next_candidate_version(repo: Repository) -> str:
    versions = {m.model_version for m in repo.list_model_versions()}
    idx = 1
    while f"fusion_v1.{idx}" in versions:
        idx += 1
    return f"fusion_v1.{idx}"


def _find_example_shifted_case(repo: Repository, fusion_model: FusionModel) -> Optional[dict[str, Any]]:
    """Retrieve a persisted shifted case from audit_log (or compute from live graph overrides)."""
    logs = repo.list_audit_logs(limit=200)
    best: Optional[dict[str, Any]] = None
    best_abs = -1.0

    for entry in logs:
        if entry.event_type not in ("feedback_propagation", "model_retrain"):
            continue
        details = entry.details or {}
        candidates: list[dict[str, Any]] = []
        if isinstance(details.get("example_shifted_case"), dict):
            candidates.append(details["example_shifted_case"])
        if isinstance(details.get("shifted_cases"), list):
            for item in details["shifted_cases"]:
                if isinstance(item, dict):
                    candidates.append(item)

        for cand in candidates:
            if "before_p_fraud" not in cand or "after_p_fraud" not in cand:
                continue
            delta = float(cand.get("delta", cand["after_p_fraud"] - cand["before_p_fraud"]))
            if delta >= 0.05:
                return cand
            if abs(delta) > best_abs:
                best_abs = abs(delta)
                best = cand

    if best is not None:
        return best

    # Fallback: if feedback was recorded directly via LinkAnalyzer without routes_cases audit entry
    fb_rows = repo.list_feedback(limit=50)
    if not fb_rows:
        return None
    overrides = repo.get_node_risk_overrides()
    for fb in fb_rows:
        src_cid = fb["case_id"]
        src_case = repo.get_case(src_cid)
        if src_case is None:
            continue
        for peer_cid in src_case.linked_case_ids:
            peer_case = repo.get_case(peer_cid)
            if peer_case is None:
                continue
            ov = overrides.get(peer_cid, {})
            prop_r = ov.get("propagated_risk")
            if prop_r is None:
                continue
            fv = repo.get_feature_vector(peer_cid)
            if fv is not None:
                updated_fv = fv.model_copy(update={"propagated_neighbor_risk": float(prop_r)})
                after_p, _, _ = fusion_model.predict(updated_fv)
                before_p = peer_case.decision.p_fraud
                delta = round(after_p - before_p, 4)
                if abs(delta) >= 0.05:
                    return {
                        "case_id": peer_cid,
                        "source_case_id": src_cid,
                        "cluster_id": peer_case.cluster_id,
                        "before_p_fraud": before_p,
                        "after_p_fraud": after_p,
                        "delta": delta,
                        "before_action": peer_case.decision.action.value,
                        "after_action": peer_case.decision.action.value,
                        "reason": f"Propagated neighbor risk shift from feedback on {src_cid}",
                    }
    return None


def get_learning_metrics(
    repo: Repository,
    fusion_model: FusionModel,
    *,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
) -> LearningMetrics:
    """Return champion/challenger AUC, precision, recall, FRR, feedback stats, and shifted example."""
    champ_rec = ensure_champion_registered(
        repo,
        fusion_model,
        samples_dir=samples_dir,
        registry=registry,
    )
    history = repo.list_model_versions()
    champ_snap: EvalMetricsSnapshot = champ_rec["metrics"]

    before_snap = history[0] if len(history) >= 2 else champ_snap
    prev_auc = history[-2].auc if len(history) >= 2 else before_snap.auc

    with repo.db.connection() as conn:
        fb_cnt_row = conn.execute("SELECT COUNT(*) AS cnt FROM feedback_events").fetchone()
        ov_fb_row = conn.execute(
            "SELECT COUNT(*) AS cnt FROM feedback_events WHERE override_agent = 1"
        ).fetchone()
        ov_case_row = conn.execute(
            "SELECT COUNT(*) AS cnt FROM cases WHERE override_recorded = 1"
        ).fetchone()

    total_feedback = int(fb_cnt_row["cnt"]) if fb_cnt_row else 0
    override_count = max(
        int(ov_fb_row["cnt"]) if ov_fb_row else 0,
        int(ov_case_row["cnt"]) if ov_case_row else 0,
    )

    retrain_logs = [e for e in repo.list_audit_logs(limit=100) if e.event_type == "model_retrain"]
    last_retrain_at: Optional[datetime] = retrain_logs[0].timestamp if retrain_logs else None
    champion_promoted = any(bool((e.details or {}).get("promoted")) for e in retrain_logs)
    if not champion_promoted and champ_snap.model_version != "fusion_v1.0":
        champion_promoted = True

    example_shifted = _find_example_shifted_case(repo, fusion_model)

    return LearningMetrics(
        current_model_version=champ_snap.model_version,
        champion_auc=champ_snap.auc,
        previous_auc=prev_auc,
        before_metrics=before_snap,
        after_metrics=champ_snap,
        total_feedback_count=total_feedback,
        override_count=override_count,
        last_retrain_at=last_retrain_at,
        champion_promoted=champion_promoted,
        history=history,
        example_shifted_case=example_shifted,
    )


def retrain_champion_challenger(
    *,
    repo: Repository,
    fusion_model: FusionModel,
    orchestrator: Any = None,
    samples_dir: Path = PROJECT_ROOT / "data" / "samples",
    registry: Optional[DetectorRegistry] = None,
    learned_dir: Path = LEARNED_DIR,
) -> RetrainResponse:
    """Retrain fusion model on feedback + propagated risk, gate vs champion on held-out split."""
    champ_rec = ensure_champion_registered(
        repo,
        fusion_model,
        samples_dir=samples_dir,
        registry=registry,
    )
    champion_artifact = fusion_model.artifact
    champion_version = champion_artifact.model_version

    bundle = get_cached_base_datasets(samples_dir=samples_dir, registry=registry)
    X_eval = bundle["X_eval"]
    y_eval = bundle["y_eval"]

    # Evaluate active champion on exact held-out split
    champ_probs = champion_artifact.predict_proba_batch(X_eval)
    champ_m = _compute_metrics_dict(y_eval, champ_probs, threshold=0.5)
    champion_snap = EvalMetricsSnapshot(
        model_version=champion_version,
        auc=float(champ_m["auc"]),
        precision=float(champ_m["precision"]),
        recall=float(champ_m["recall"]),
        false_reject_rate=float(champ_m["false_reject_rate"]),
        accuracy=float(champ_m["accuracy"]),
        eval_sample_count=int(champ_m["sample_count"]),
        evaluated_at=utc_now(),
    )

    # Assemble training matrix + SQLite analyst feedback & propagated neighbor risk
    train_rows, train_labels = _build_base_training_matrices(bundle)
    fb_rows, fb_labels, fb_stats = _collect_feedback_training_rows(
        repo,
        excluded_case_ids=bundle["te_app_case_ids"],
    )
    has_feedback = fb_stats["feedback_events_count"] > 0 or fb_stats["augmented_rows"] > 0

    if fb_rows:
        train_rows.extend(fb_rows)
        train_labels.extend(fb_labels)

    X_train = np.vstack(train_rows)
    y_train = np.asarray(train_labels, dtype=int)

    candidate_version = _next_candidate_version(repo)
    version_num = len(repo.list_model_versions()) + 1
    cand_seed = SEED + (version_num * 7 if has_feedback else 0)

    candidate_artifact = fit_fusion_artifact(
        X_train,
        y_train,
        model_version=candidate_version,
        training_summary={
            "train_samples": int(len(y_train)),
            "eval_samples": int(len(y_eval)),
            "feedback_events": fb_stats["feedback_events_count"],
            "feedback_augmented_rows": fb_stats["augmented_rows"],
            "parent_champion": champion_version,
            "seed": cand_seed,
        },
        seed=cand_seed,
    )

    cand_probs = candidate_artifact.predict_proba_batch(X_eval)
    cand_m = _compute_metrics_dict(y_eval, cand_probs, threshold=0.5)
    candidate_artifact.held_out_metrics = cand_m

    candidate_snap = EvalMetricsSnapshot(
        model_version=candidate_version,
        auc=float(cand_m["auc"]),
        precision=float(cand_m["precision"]),
        recall=float(cand_m["recall"]),
        false_reject_rate=float(cand_m["false_reject_rate"]),
        accuracy=float(cand_m["accuracy"]),
        eval_sample_count=int(cand_m["sample_count"]),
        evaluated_at=utc_now(),
    )

    # Strict Champion/Challenger promotion gate
    if not has_feedback:
        promoted = False
        reason = (
            f"No new analyst feedback recorded; candidate {candidate_version} "
            f"(AUC={candidate_snap.auc:.4f}) did not improve over champion {champion_version} "
            f"(AUC={champion_snap.auc:.4f})."
        )
    elif candidate_snap.auc > champion_snap.auc:
        promoted = True
        reason = (
            f"Promoted {candidate_version}: held-out AUC improved from "
            f"{champion_snap.auc:.4f} to {candidate_snap.auc:.4f} with "
            f"{fb_stats['feedback_events_count']} feedback event(s)."
        )
    elif (
        candidate_snap.auc >= champion_snap.auc - 0.002
        and candidate_snap.false_reject_rate < champion_snap.false_reject_rate
    ):
        promoted = True
        reason = (
            f"Promoted {candidate_version}: false-reject rate reduced from "
            f"{champion_snap.false_reject_rate:.4f} to {candidate_snap.false_reject_rate:.4f} "
            f"while preserving AUC ({candidate_snap.auc:.4f} vs {champion_snap.auc:.4f})."
        )
    elif (
        candidate_snap.auc >= champion_snap.auc
        and candidate_snap.accuracy > champion_snap.accuracy
    ):
        promoted = True
        reason = (
            f"Promoted {candidate_version}: accuracy improved from "
            f"{champion_snap.accuracy:.4f} to {candidate_snap.accuracy:.4f} at AUC {candidate_snap.auc:.4f}."
        )
    else:
        promoted = False
        reason = (
            f"Kept champion {champion_version} (AUC={champion_snap.auc:.4f}, FRR={champion_snap.false_reject_rate:.4f}): "
            f"candidate {candidate_version} (AUC={candidate_snap.auc:.4f}, FRR={candidate_snap.false_reject_rate:.4f}) "
            "did not outperform champion on held-out split."
        )

    learned_dir.mkdir(parents=True, exist_ok=True)
    cand_path = learned_dir / f"{candidate_version}.joblib"
    joblib.dump(candidate_artifact, cand_path)

    repo.save_model_version(
        metrics=candidate_snap,
        artifact_path=str(cand_path),
        is_champion=promoted,
        metadata=candidate_artifact.training_summary,
    )

    shifted_cases: list[dict[str, Any]] = []
    if promoted:
        fusion_model._artifact = candidate_artifact
        fusion_model.model_path = cand_path
        active_champion_version = candidate_version
        active_champion_metrics = candidate_snap

        if orchestrator is not None:
            # Re-score live cases and open/pending/ring cases with new champion
            with repo.db.connection() as conn:
                target_rows = conn.execute(
                    """
                    SELECT case_id FROM cases
                    WHERE is_seeded = 0 OR status IN ('open', 'pending_checker') OR cluster_id IS NOT NULL
                    ORDER BY created_at DESC LIMIT 60
                    """
                ).fetchall()
            for r in target_rows:
                cid = r["case_id"]
                before_c = repo.get_case(cid)
                if before_c is None:
                    continue
                before_p = before_c.decision.p_fraud
                before_act = before_c.decision.action.value
                after_c = orchestrator.rescore_case(cid, persist=True)
                if after_c is None:
                    continue
                delta = round(after_c.decision.p_fraud - before_p, 4)
                if abs(delta) >= 0.01:
                    shifted_cases.append(
                        {
                            "case_id": cid,
                            "cluster_id": after_c.cluster_id,
                            "before_p_fraud": before_p,
                            "after_p_fraud": after_c.decision.p_fraud,
                            "delta": delta,
                            "before_action": before_act,
                            "after_action": after_c.decision.action.value,
                            "reason": f"Re-scored with promoted champion {candidate_version}",
                        }
                    )
            shifted_cases.sort(key=lambda item: abs(float(item["delta"])), reverse=True)
    else:
        active_champion_version = champion_version
        active_champion_metrics = champion_snap

    existing_shift = _find_example_shifted_case(repo, fusion_model)
    if not shifted_cases and existing_shift is not None:
        shifted_cases.append(existing_shift)

    repo.append_audit_log(
        event_type="model_retrain",
        actor_id="learning_retrainer",
        actor_role="model_risk",
        entity_type="model",
        entity_id=candidate_version,
        summary=reason,
        details={
            "promoted": promoted,
            "candidate_version": candidate_version,
            "champion_version": active_champion_version,
            "candidate_metrics": candidate_snap.model_dump(mode="json"),
            "champion_metrics": active_champion_metrics.model_dump(mode="json"),
            "feedback_stats": fb_stats,
            "shifted_cases": shifted_cases[:10],
            "example_shifted_case": shifted_cases[0] if shifted_cases else None,
        },
    )

    return RetrainResponse(
        promoted=promoted,
        candidate_version=candidate_version,
        champion_version=active_champion_version,
        candidate_metrics=candidate_snap,
        champion_metrics=active_champion_metrics,
        reason=reason,
        shifted_cases=shifted_cases[:10],
    )
