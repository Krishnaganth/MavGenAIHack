"""System telemetry, health probe, and challenge-agent routes."""

from __future__ import annotations

import json
import random
import uuid
from datetime import timedelta
from typing import Any

from fastapi import APIRouter, Query, Request

from app.api.auth import is_clerk_auth_required
from app.contracts.schemas import (
    ChallengePrompt,
    ProductType,
    SystemStatus,
    utc_now,
)

router = APIRouter(prefix="/api", tags=["system"])

_CHALLENGE_POOL: list[dict[str, str]] = [
    {
        "challenge_type": "blink",
        "prompt_text": "Look directly into the camera and blink naturally twice, then confirm code {digits}.",
    },
    {
        "challenge_type": "head_turn",
        "prompt_text": "Slowly turn your head 15 degrees to the left, return to center, and enter code {digits}.",
    },
    {
        "challenge_type": "spoken_phrase",
        "prompt_text": "Read aloud clearly: 'Sentinel verify session {digits}' while keeping your face centered.",
    },
    {
        "challenge_type": "read_digits",
        "prompt_text": "Display or read the one-time verification digits: {digits}.",
    },
    {
        "challenge_type": "hold_pose",
        "prompt_text": "Hold a steady neutral expression inside the frame for 2 seconds with token {digits}.",
    },
]


@router.get("/health")
def health_check(request: Request) -> dict[str, Any]:
    """Liveness probe for run.py startup and automated checks."""
    repo = request.app.state.repo
    registry = request.app.state.registry
    fusion_model = request.app.state.fusion_model

    with repo.db.connection() as conn:
        app_row = conn.execute("SELECT COUNT(*) AS cnt FROM applications").fetchone()
    db_seeded = bool(app_row and int(app_row["cnt"]) > 0)

    return {
        "status": "ok",
        "db_seeded": db_seeded,
        "db_backend": repo.db.backend,
        "clerk_auth_enabled": is_clerk_auth_required(),
        "model_version": fusion_model.model_version,
        "version": fusion_model.model_version,
        "detector_mode": registry.overall_mode().value,
    }


@router.get("/system/status", response_model=SystemStatus)
def system_status(request: Request) -> SystemStatus:
    """Runtime operational telemetry (ONNX models, heuristic fallback, versions, case counts)."""
    repo = request.app.state.repo
    registry = request.app.state.registry
    fusion_model = request.app.state.fusion_model

    models_loaded = registry.models_loaded()
    detector_mode = registry.overall_mode()

    active_policies: dict[str, str] = {}
    shadow_enabled = False
    for pt in ProductType:
        pol = repo.get_active_policy(pt)
        active_policies[pt.value] = pol.version
        if pol.shadow_mode:
            shadow_enabled = True

    with repo.db.connection() as conn:
        rows = conn.execute("SELECT status, decision_json, is_seeded FROM cases").fetchall()

    total_cases = len(rows)
    pending_cases = sum(1 for r in rows if r["status"] in ("open", "pending_checker"))

    live_latencies: list[float] = []
    all_latencies: list[float] = []
    for r in rows:
        try:
            dec = json.loads(r["decision_json"])
            lat = float(dec.get("latency_ms", 0.0))
            all_latencies.append(lat)
            if not r["is_seeded"]:
                live_latencies.append(lat)
        except Exception:  # noqa: BLE001
            continue

    chosen_lats = live_latencies if live_latencies else all_latencies
    avg_latency_ms = round(sum(chosen_lats) / len(chosen_lats), 2) if chosen_lats else 0.0

    retention = repo.get_retention_config()

    return SystemStatus(
        status="ok",
        detector_mode=detector_mode,
        models_loaded=models_loaded,
        active_model_version=fusion_model.model_version,
        active_policies=active_policies,
        shadow_mode_enabled=shadow_enabled,
        total_cases=total_cases,
        pending_cases=pending_cases,
        avg_latency_ms=avg_latency_ms,
        pii_masking_enabled=bool(retention.mask_pii_in_ui),
        synthetic_data_notice=(
            "SYNTHETIC PILOT PROTOTYPE - MOCK IDS ONLY. "
            "Role switcher uses demo role selection without authentication."
        ),
    )


@router.get("/challenge/next", response_model=ChallengePrompt)
def next_challenge(
    deterministic: bool = Query(default=False),
) -> ChallengePrompt:
    """Issue a randomized liveness challenge (or deterministic prompt for Playwright)."""
    now = utc_now()
    if deterministic:
        return ChallengePrompt(
            challenge_id="chal_det_001",
            challenge_type="blink",
            prompt_text="Look directly into the camera and blink naturally twice, then enter token 4829.",
            expected_answer="4829",
            deterministic_token="DET-BLINK-4829",
            expires_at=now + timedelta(minutes=15),
        )

    digits = f"{random.randint(1000, 9999)}"
    choice = random.choice(_CHALLENGE_POOL)
    return ChallengePrompt(
        challenge_id=f"chal_{uuid.uuid4().hex[:10]}",
        challenge_type=choice["challenge_type"],  # type: ignore[arg-type]
        prompt_text=choice["prompt_text"].format(digits=digits),
        expected_answer=digits,
        deterministic_token=None,
        expires_at=now + timedelta(minutes=5),
    )
