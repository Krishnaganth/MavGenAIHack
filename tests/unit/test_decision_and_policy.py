"""Phase 1 unit tests for FusionModel, SessionOrchestrator, Exact Shapley, Guardrails, and Policy."""

from __future__ import annotations

import base64
import json
from pathlib import Path

import cv2
import numpy as np
import pytest

from app.contracts.detector_interface import DetectorInput
from app.contracts.schemas import (
    CaseStatus,
    DecisionAction,
    FeatureVector,
    Policy,
    PolicyStatus,
    PolicyThresholds,
    ProductCostMatrix,
    ProductType,
    SessionSubmitRequest,
)
from app.db.database import Database
from app.db.repository import Repository
from app.decision.attribution import compute_exact_shapley, feature_vector_to_array
from app.decision.explainer import build_escalation_summary
from app.decision.fusion import (
    DEFAULT_CHAMPION_PATH,
    FusionModel,
    train_and_register_champion,
)
from app.decision.guardrails import evaluate_guardrails
from app.decision.orchestrator import SessionOrchestrator
from app.decision.policy import select_policy_action
from app.detectors.liveness import LivenessDetector
from app.detectors.registry import DEFAULT_MODELS_DIR, get_default_registry
from app.graph.link_analysis import LinkAnalyzer
from app.learning.evaluator import evaluate_all

PROJECT_ROOT = Path(__file__).resolve().parents[2]
SAMPLES_DIR = PROJECT_ROOT / "data" / "samples"


def _b64(path: Path) -> str:
    return base64.b64encode(path.read_bytes()).decode("ascii")


def _clean_feature_vector(
    session_id: str = "fv_clean",
    product_type: ProductType = ProductType.SAVINGS_ACCOUNT,
) -> FeatureVector:
    return FeatureVector(
        session_id=session_id,
        product_type=product_type,
        liveness_score=0.92,
        deepfake_prob=0.05,
        replay_score=0.04,
        blink_detected=True,
        sharpness_score=0.90,
        moire_score=0.02,
        frame_consistency=0.96,
        doc_tamper_score=0.06,
        exif_anomaly_score=0.05,
        ocr_layout_score=0.95,
        id_format_valid=True,
        ai_generated_doc_score=0.05,
        face_similarity=0.92,
        name_match_score=1.0,
        dob_match=True,
        id_num_match=True,
        device_velocity_1h=1,
        ip_velocity_24h=1,
        phone_velocity_7d=1,
        shared_entity_count=0,
        ring_cluster_size=1,
        propagated_neighbor_risk=0.06,
    )


def test_champion_training_persistence_reload_and_eval_metrics(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "champion_eval.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()
    repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")

    model_deps = (
        PROJECT_ROOT / "app" / "decision" / "fusion.py",
        PROJECT_ROOT / "app" / "detectors" / "face_match.py",
        PROJECT_ROOT / "app" / "detectors" / "document.py",
    )
    needs_retrain = (
        not DEFAULT_CHAMPION_PATH.exists()
        or any(
            dep.exists() and dep.stat().st_mtime > DEFAULT_CHAMPION_PATH.stat().st_mtime
            for dep in model_deps
        )
    )
    if needs_retrain:
        artifact = train_and_register_champion(
            samples_dir=SAMPLES_DIR,
            models_dir=DEFAULT_MODELS_DIR,
            save_path=DEFAULT_CHAMPION_PATH,
            repo=repo,
            model_version="fusion_v1.0",
        )
        assert artifact.held_out_metrics["auc"] >= 0.80
    assert DEFAULT_CHAMPION_PATH.exists()

    fm1 = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=False)
    fm2 = FusionModel(model_path=DEFAULT_CHAMPION_PATH, auto_train=False)
    fv = _clean_feature_vector("reload_check")
    p1, cal1, u1 = fm1.predict(fv)
    p2, cal2, u2 = fm2.predict(fv)
    assert p1 == p2 and cal1 == cal2 and u1 == u2

    eval_res = evaluate_all(
        samples_dir=SAMPLES_DIR,
        models_dir=DEFAULT_MODELS_DIR,
        champion_path=DEFAULT_CHAMPION_PATH,
    )
    print("\n[EVAL_ALL METRICS]", json.dumps(eval_res, indent=2))

    assert eval_res["liveness"]["sample_count"] == 80
    assert eval_res["liveness"]["auc"] >= 0.80
    assert eval_res["documents"]["sample_count"] == 60
    assert eval_res["documents"]["auc"] >= 0.80
    comb = eval_res["heldout"]["combined_heldout"]
    assert comb["auc"] >= 0.80
    for key in ("auc", "precision", "recall", "false_reject_rate", "accuracy"):
        assert 0.0 <= comb[key] <= 1.0


def test_orchestrator_guided_demos_and_exact_shapley(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "orchestrator_demos.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()
    repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")

    # Ensure champion model is available
    fm = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=True)
    reg = get_default_registry(models_dir=DEFAULT_MODELS_DIR)
    orch = SessionOrchestrator(repo=repo, registry=reg, fusion_model=fm)

    demo_manifest = json.loads((SAMPLES_DIR / "demos" / "manifest.json").read_text(encoding="utf-8"))
    outputs = {}
    baseline_p = float(fm.predict_proba_batch(fm.baseline_vector.reshape(1, -1))[0])

    for sc in demo_manifest["scenarios"]:
        sid = sc["scenario_id"]
        d = SAMPLES_DIR / "demos" / sid
        req = SessionSubmitRequest(
            session_id=f"unit_{sid}",
            product_type=ProductType(sc["product_type"]),
            applicant_name=sc["applicant_name"],
            dob=sc["dob"],
            id_type=sc["id_type"],
            id_number=sc["id_number"],
            phone=sc["phone"],
            device_id=sc["device_id"],
            ip_address=sc["ip_address"],
            lighting_segment=sc["lighting_segment"],
            device_class=sc["device_class"],
            region=sc["region"],
            deterministic_test_mode=True,
            selfie_b64=_b64(d / sc["selfie_path"]),
            video_frames_b64=[_b64(d / fp) for fp in sc["frame_paths"]],
            id_image_b64=_b64(d / sc["id_image_path"]),
        )
        resp = orch.screen_session(req)
        outputs[sid] = resp

        # Exact Shapley efficiency & non-empty attributions on every decision
        assert len(resp.decision.attributions) == 7
        assert all(len(a.explanation) > 0 for a in resp.decision.attributions)
        shap_sum = sum(a.shapley_value for a in resp.decision.attributions)
        raw_p = float(fm.predict_proba_batch(feature_vector_to_array(resp.feature_vector).reshape(1, -1))[0])
        assert abs(shap_sum - (raw_p - baseline_p)) < 1e-10
        assert abs(shap_sum - (resp.decision.p_fraud - baseline_p)) < 1e-4

        esc = build_escalation_summary(
            case_id=resp.case_id,
            session_id=resp.session_id,
            fv=resp.feature_vector,
            p_fraud=resp.decision.p_fraud,
            uncertainty=resp.decision.uncertainty,
            action=resp.decision.action,
            attributions=resp.decision.attributions,
            guardrails=evaluate_guardrails(resp.feature_vector, p_fraud=resp.decision.p_fraud),
            discrepancies=resp.discrepancies,
            linked_case_ids=resp.linked_case_ids,
            cluster_id=resp.cluster_id,
            signal_results=resp.signal_results,
        )
        assert resp.case_id in esc

    # Guided demo scenario assertions
    gen_resp = outputs["demo_genuine"]
    assert gen_resp.decision.action == DecisionAction.APPROVE
    assert gen_resp.case_status == CaseStatus.APPROVED

    forged_resp = outputs["demo_forged_id"]
    assert forged_resp.decision.action in (DecisionAction.HUMAN_REVIEW, DecisionAction.REJECT)
    assert len(forged_resp.discrepancies) >= 1

    ring_resp = outputs["demo_mule_ring"]
    assert ring_resp.decision.action in (DecisionAction.HUMAN_REVIEW, DecisionAction.REJECT)
    assert ring_resp.cluster_id is not None
    assert len(ring_resp.linked_case_ids) >= 3
    assert ring_resp.feature_vector.device_velocity_1h >= 2 or ring_resp.feature_vector.ip_velocity_24h >= 2

    # Shadow mode logs would-have-done action while allowing onboarding
    sc_forged = demo_manifest["scenarios"][1]
    d_forged = SAMPLES_DIR / "demos" / "demo_forged_id"
    shadow_resp = orch.screen_session(
        SessionSubmitRequest(
            session_id="unit_shadow_forged",
            product_type=ProductType.SAVINGS_ACCOUNT,
            applicant_name=sc_forged["applicant_name"],
            dob=sc_forged["dob"],
            id_type=sc_forged["id_type"],
            id_number=sc_forged["id_number"],
            phone=sc_forged["phone"],
            device_id="dev_shadow_01",
            ip_address="10.200.1.55",
            selfie_b64=_b64(d_forged / sc_forged["selfie_path"]),
            video_frames_b64=[_b64(d_forged / fp) for fp in sc_forged["frame_paths"]],
            id_image_b64=_b64(d_forged / sc_forged["id_image_path"]),
            shadow_mode=True,
        )
    )
    assert shadow_resp.decision.action == DecisionAction.APPROVE
    assert shadow_resp.decision.shadow_would_have_done in (
        DecisionAction.HUMAN_REVIEW,
        DecisionAction.REJECT,
    )
    assert repo.verify_audit_chain() is True


def test_guardrails_and_exact_shapley_standalone(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "guardrails.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()
    policy_sav = repo.get_active_policy(ProductType.SAVINGS_ACCOUNT)
    fm = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=True)

    clean_fv = _clean_feature_vector("gr_base")

    # 1. Invalid Aadhaar Verhoeff / PAN -> blocks auto-approve and escalates to human_review
    bad_id_fv = clean_fv.model_copy(update={"id_format_valid": False})
    gr_id = evaluate_guardrails(bad_id_fv, policy=policy_sav, p_fraud=0.10)
    assert "GR-ID-FORMAT" in gr_id.triggered_rules
    assert gr_id.block_approve is True
    assert gr_id.min_action == DecisionAction.HUMAN_REVIEW
    res_id = select_policy_action(
        fv=bad_id_fv, p_fraud=0.10, uncertainty=0.05, policy=policy_sav, guardrails=gr_id
    )
    assert res_id.action == DecisionAction.HUMAN_REVIEW

    # 2. Borderline liveness -> routes to re-capture rather than reject (even at high p_fraud)
    border_fv = clean_fv.model_copy(
        update={"deepfake_prob": 0.52, "liveness_score": 0.48, "blink_detected": False}
    )
    gr_border = evaluate_guardrails(border_fv, policy=policy_sav, p_fraud=0.88)
    assert "GR-BORDERLINE-LIVENESS" in gr_border.triggered_rules
    res_border = select_policy_action(
        fv=border_fv, p_fraud=0.88, uncertainty=0.12, policy=policy_sav, guardrails=gr_border
    )
    assert res_border.action == DecisionAction.RE_CAPTURE

    # 3. Unreadable capture -> forced re-capture
    unreadable_fv = clean_fv.model_copy(update={"sharpness_score": 0.0})
    gr_unr = evaluate_guardrails(unreadable_fv, policy=policy_sav)
    assert "GR-UNREADABLE-CAPTURE" in gr_unr.triggered_rules
    assert gr_unr.forced_action == DecisionAction.RE_CAPTURE

    # 4. Confirmed fraud ring escalation
    ring_fv = clean_fv.model_copy(
        update={"ring_cluster_size": 5, "propagated_neighbor_risk": 0.80}
    )
    gr_ring = evaluate_guardrails(
        ring_fv, policy=policy_sav, p_fraud=0.30, confirmed_fraud_neighbors=2
    )
    assert "GR-MULE-RING" in gr_ring.triggered_rules
    assert gr_ring.block_approve is True
    assert gr_ring.min_action == DecisionAction.HUMAN_REVIEW

    # 5. Severe doc forgery + mismatch
    forged_fv = clean_fv.model_copy(update={"doc_tamper_score": 0.90, "dob_match": False})
    gr_forged = evaluate_guardrails(forged_fv, policy=policy_sav, p_fraud=0.92)
    assert "GR-DOC-FORGERY-MISMATCH" in gr_forged.triggered_rules
    assert gr_forged.min_action == DecisionAction.REJECT

    # 6. Direct Shapley efficiency check on non-baseline vector
    atts, base_pred = compute_exact_shapley(
        forged_fv, fm.predict_proba_batch, baseline=fm.baseline_vector
    )
    p_pred = float(fm.predict_proba_batch(feature_vector_to_array(forged_fv).reshape(1, -1))[0])
    assert len(atts) == 7
    assert abs(sum(a.shapley_value for a in atts) - (p_pred - base_pred)) < 1e-4


def test_product_aware_policy_all_5_actions_and_threshold_mutation(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "policy_test.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()

    policy_sav = repo.get_active_policy(ProductType.SAVINGS_ACCOUNT)
    policy_loan = repo.get_active_policy(ProductType.LOAN)
    policy_wallet = repo.get_active_policy(ProductType.WALLET)

    clean_fv = _clean_feature_vector("pol_base")

    # Cover all 5 actions across product policies
    seen_actions: set[DecisionAction] = set()

    # 1. APPROVE (wallet / savings low risk)
    r_app = select_policy_action(
        fv=clean_fv.model_copy(update={"product_type": ProductType.WALLET}),
        p_fraud=0.08,
        uncertainty=0.04,
        policy=policy_wallet,
        guardrails=evaluate_guardrails(clean_fv, policy=policy_wallet, p_fraud=0.08),
    )
    assert r_app.action == DecisionAction.APPROVE
    seen_actions.add(r_app.action)

    # 2. RE_CAPTURE (borderline liveness)
    border_fv = clean_fv.model_copy(
        update={"deepfake_prob": 0.50, "liveness_score": 0.50, "blink_detected": False}
    )
    r_rec = select_policy_action(
        fv=border_fv,
        p_fraud=0.38,
        uncertainty=0.14,
        policy=policy_sav,
        guardrails=evaluate_guardrails(border_fv, policy=policy_sav, p_fraud=0.38),
    )
    assert r_rec.action == DecisionAction.RE_CAPTURE
    seen_actions.add(r_rec.action)

    # 3. LIVE_AGENT_CALL (loan moderate risk + uncertainty)
    loan_fv = clean_fv.model_copy(update={"product_type": ProductType.LOAN, "doc_tamper_score": 0.45})
    r_vcip = select_policy_action(
        fv=loan_fv,
        p_fraud=0.42,
        uncertainty=0.25,
        policy=policy_loan,
        guardrails=evaluate_guardrails(loan_fv, policy=policy_loan, p_fraud=0.42),
    )
    assert r_vcip.action == DecisionAction.LIVE_AGENT_CALL
    seen_actions.add(r_vcip.action)

    # 4. HUMAN_REVIEW (ring / moderate-high risk)
    ring_fv = clean_fv.model_copy(update={"ring_cluster_size": 4, "propagated_neighbor_risk": 0.78})
    r_rev = select_policy_action(
        fv=ring_fv,
        p_fraud=0.72,
        uncertainty=0.10,
        policy=policy_sav,
        guardrails=evaluate_guardrails(ring_fv, policy=policy_sav, p_fraud=0.72),
    )
    assert r_rev.action == DecisionAction.HUMAN_REVIEW
    seen_actions.add(r_rev.action)

    # 5. REJECT (extreme fraud across multiple modalities)
    bad_fv = clean_fv.model_copy(
        update={
            "deepfake_prob": 0.93,
            "liveness_score": 0.07,
            "doc_tamper_score": 0.91,
            "dob_match": False,
        }
    )
    r_rej = select_policy_action(
        fv=bad_fv,
        p_fraud=0.96,
        uncertainty=0.03,
        policy=policy_sav,
        guardrails=evaluate_guardrails(bad_fv, policy=policy_sav, p_fraud=0.96),
    )
    assert r_rej.action == DecisionAction.REJECT
    seen_actions.add(r_rej.action)

    assert seen_actions == set(DecisionAction)

    # Product-aware differentiation: same p_fraud=0.22 is APPROVE on wallet vs RE_CAPTURE on loan
    r_wallet_mid = select_policy_action(
        fv=clean_fv.model_copy(update={"product_type": ProductType.WALLET}),
        p_fraud=0.22,
        uncertainty=0.05,
        policy=policy_wallet,
        guardrails=evaluate_guardrails(clean_fv, policy=policy_wallet, p_fraud=0.22),
    )
    r_loan_mid = select_policy_action(
        fv=clean_fv.model_copy(update={"product_type": ProductType.LOAN}),
        p_fraud=0.22,
        uncertainty=0.05,
        policy=policy_loan,
        guardrails=evaluate_guardrails(clean_fv, policy=policy_loan, p_fraud=0.22),
    )
    assert r_wallet_mid.action == DecisionAction.APPROVE
    assert r_loan_mid.action != DecisionAction.APPROVE

    # Changing policy thresholds alters decisions & versions cleanly
    r_sav_before = select_policy_action(
        fv=clean_fv,
        p_fraud=0.22,
        uncertainty=0.05,
        policy=policy_sav,
        guardrails=evaluate_guardrails(clean_fv, policy=policy_sav, p_fraud=0.22),
    )
    assert r_sav_before.action == DecisionAction.APPROVE

    tighter_policy = Policy(
        version="savings_v2.0",
        product_type=ProductType.SAVINGS_ACCOUNT,
        thresholds=PolicyThresholds(
            approve_below=0.10,
            recapture_below=0.20,
            live_agent_below=0.40,
            human_review_below=0.60,
            uncertainty_escalation_threshold=0.20,
        ),
        cost_weights=ProductCostMatrix(
            missed_fraud=90000.0,
            false_reject=1500.0,
            manual_review=140.0,
            recapture=35.0,
            live_agent_call=200.0,
        ),
        rules=policy_sav.rules,
        status=PolicyStatus.PENDING_APPROVAL,
        created_by="risk_maker_1",
    )
    repo.save_policy(tighter_policy)
    activated = repo.activate_policy("savings_v2.0", approved_by="risk_checker_1")
    assert activated.status == PolicyStatus.ACTIVE
    assert repo.get_active_policy(ProductType.SAVINGS_ACCOUNT).version == "savings_v2.0"

    r_sav_after = select_policy_action(
        fv=clean_fv,
        p_fraud=0.22,
        uncertainty=0.05,
        policy=activated,
        guardrails=evaluate_guardrails(clean_fv, policy=activated, p_fraud=0.22),
    )
    assert r_sav_after.action != r_sav_before.action
    assert r_sav_after.action in (DecisionAction.LIVE_AGENT_CALL, DecisionAction.HUMAN_REVIEW)


def test_ring_neighbor_feedback_shifts_p_fraud_and_persists(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "ring_shift.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()
    repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")

    fm = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=True)
    reg = get_default_registry(models_dir=DEFAULT_MODELS_DIR)
    orch = SessionOrchestrator(repo=repo, registry=reg, fusion_model=fm)

    demo_manifest = json.loads((SAMPLES_DIR / "demos" / "manifest.json").read_text(encoding="utf-8"))
    sc_gen = demo_manifest["scenarios"][0]
    d_gen = SAMPLES_DIR / "demos" / "demo_genuine"

    # Submit two linked clean-biometric applicants sharing a device & IP
    anchor_resp = orch.screen_session(
        SessionSubmitRequest(
            session_id="unit_ring_anchor",
            product_type=ProductType.SAVINGS_ACCOUNT,
            applicant_name=sc_gen["applicant_name"],
            dob=sc_gen["dob"],
            id_type=sc_gen["id_type"],
            id_number=sc_gen["id_number"],
            phone="+919800009998",
            device_id="dev_linked_pair_01",
            ip_address="10.55.55.10",
            selfie_b64=_b64(d_gen / sc_gen["selfie_path"]),
            video_frames_b64=[_b64(d_gen / fp) for fp in sc_gen["frame_paths"]],
            id_image_b64=_b64(d_gen / sc_gen["id_image_path"]),
        )
    )
    peer_resp = orch.screen_session(
        SessionSubmitRequest(
            session_id="unit_ring_peer",
            product_type=ProductType.SAVINGS_ACCOUNT,
            applicant_name=sc_gen["applicant_name"],
            dob=sc_gen["dob"],
            id_type=sc_gen["id_type"],
            id_number=sc_gen["id_number"],
            phone="+919800009999",
            device_id="dev_linked_pair_01",
            ip_address="10.55.55.10",
            selfie_b64=_b64(d_gen / sc_gen["selfie_path"]),
            video_frames_b64=[_b64(d_gen / fp) for fp in sc_gen["frame_paths"]],
            id_image_b64=_b64(d_gen / sc_gen["id_image_path"]),
        )
    )
    p_before = peer_resp.decision.p_fraud
    assert anchor_resp.case_id in peer_resp.linked_case_ids

    # Analyst confirms fraud on the linked neighbor
    LinkAnalyzer(repo).apply_feedback_propagation(anchor_resp.case_id, label=1)

    # Re-open DB/Orchestrator from disk to prove state persisted across restart
    repo_reloaded = Repository(Database(db_file))
    fm_reloaded = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo_reloaded, auto_train=False)
    orch_reloaded = SessionOrchestrator(repo=repo_reloaded, registry=reg, fusion_model=fm_reloaded)

    rescored = orch_reloaded.rescore_case(peer_resp.case_id)
    assert rescored is not None
    p_after = rescored.decision.p_fraud
    shift = p_after - p_before
    print(f"\n[RING SHIFT] p_before={p_before:.4f}, p_after={p_after:.4f}, shift={shift:+.4f}")
    assert shift >= 0.05, f"Expected p_fraud shift >= 0.05 after ring feedback, got {shift:.4f}"


def test_clean_id_with_mismatched_form_triggers_cross_check_guardrail(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "cross_check_mismatch.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()
    repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")

    fm = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=True)
    reg = get_default_registry(models_dir=DEFAULT_MODELS_DIR)
    orch = SessionOrchestrator(repo=repo, registry=reg, fusion_model=fm)

    doc_dir = SAMPLES_DIR / "documents" / "doc_000"
    resp = orch.screen_session(
        SessionSubmitRequest(
            session_id="unit_clean_doc_form_mismatch",
            product_type=ProductType.SAVINGS_ACCOUNT,
            applicant_name="Zoravar Chatterjee",
            dob="1970-01-01",
            id_type="aadhaar",
            id_number="258527722171",
            phone="+919800007777",
            device_id="dev_clean_doc_mismatch_01",
            ip_address="10.240.88.12",
            deterministic_test_mode=True,
            selfie_b64=_b64(doc_dir / "selfie.png"),
            video_frames_b64=[_b64(doc_dir / "selfie.png")],
            id_image_b64=_b64(doc_dir / "id_card.jpg"),
        )
    )
    assert "GR-CROSS-CHECK-MISMATCH" in resp.decision.guardrail_triggered
    assert resp.decision.action != DecisionAction.APPROVE
    assert resp.decision.action in (DecisionAction.HUMAN_REVIEW, DecisionAction.REJECT)

    # Also verify standalone guardrail blocks APPROVE on clean FeatureVector with mismatched DOB/name
    policy_sav = repo.get_active_policy(ProductType.SAVINGS_ACCOUNT)
    mismatch_fv = _clean_feature_vector("standalone_mismatch").model_copy(
        update={"dob_match": False, "name_match_score": 0.45}
    )
    gr = evaluate_guardrails(mismatch_fv, policy=policy_sav, p_fraud=0.05)
    assert "GR-CROSS-CHECK-MISMATCH" in gr.triggered_rules
    assert gr.block_approve is True
    pol_res = select_policy_action(
        fv=mismatch_fv, p_fraud=0.05, uncertainty=0.02, policy=policy_sav, guardrails=gr
    )
    assert pol_res.action != DecisionAction.APPROVE


def test_fusion_clean_domain_generalization_and_mild_blur_robustness(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    db_file = tmp_path / "blur_robustness.db"
    monkeypatch.setenv("SENTINEL_DB_PATH", str(db_file))
    repo = Repository()
    repo.seed_if_empty(dataset_path=SAMPLES_DIR / "applications_500.json")

    fm = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=False)
    p_clean, _, _ = fm.predict(_clean_feature_vector("clean_domain_check"))
    assert p_clean < 0.20, f"Expected clean FeatureVector p_fraud < 0.20, got {p_clean:.4f}"

    reg = get_default_registry(models_dir=DEFAULT_MODELS_DIR)
    orch = SessionOrchestrator(repo=repo, registry=reg, fusion_model=fm)

    demo_manifest = json.loads((SAMPLES_DIR / "demos" / "manifest.json").read_text(encoding="utf-8"))
    sc_gen = demo_manifest["scenarios"][0]
    d_gen = SAMPLES_DIR / "demos" / "demo_genuine"

    gen_resp = orch.screen_session(
        SessionSubmitRequest(
            session_id="unit_demo_genuine_unblurred",
            product_type=ProductType.SAVINGS_ACCOUNT,
            applicant_name=sc_gen["applicant_name"],
            dob=sc_gen["dob"],
            id_type=sc_gen["id_type"],
            id_number=sc_gen["id_number"],
            phone="+919800001111",
            device_id="dev_blur_test_01",
            ip_address="10.240.77.11",
            deterministic_test_mode=True,
            selfie_b64=_b64(d_gen / sc_gen["selfie_path"]),
            video_frames_b64=[_b64(d_gen / fp) for fp in sc_gen["frame_paths"]],
            id_image_b64=_b64(d_gen / sc_gen["id_image_path"]),
        )
    )
    assert gen_resp.decision.p_fraud < 0.20

    # Measure sharpness drop on demo_genuine frames under mild 3x3 Gaussian blur (sigma=0.8)
    blurred_frames: list[bytes] = []
    for fp in sc_gen["frame_paths"]:
        arr = np.frombuffer((d_gen / fp).read_bytes(), dtype=np.uint8)
        img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
        assert img is not None
        blurred = cv2.GaussianBlur(img, (3, 3), 0.8)
        ok, enc = cv2.imencode(".png", blurred)
        assert ok
        blurred_frames.append(enc.tobytes())

    liv_sig = LivenessDetector(models_dir=DEFAULT_MODELS_DIR).detect(
        DetectorInput(session_id="blur_sharpness_probe", video_frames=blurred_frames)
    )
    blurred_sharpness = float(liv_sig.details["sharpness_score"])

    blurred_fv = gen_resp.feature_vector.model_copy(
        update={"sharpness_score": blurred_sharpness}
    )
    p_blurred, _, _ = fm.predict(blurred_fv)
    assert p_blurred < 0.25, (
        f"Expected demo_genuine under 3x3 Gaussian blur sharpness ({blurred_sharpness:.4f}) "
        f"to keep FusionModel p_fraud < 0.25, got {p_blurred:.4f}"
    )
