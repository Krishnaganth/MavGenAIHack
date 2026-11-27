"""Guided Demo scenarios and live execution routes."""

from __future__ import annotations

import base64
import json
import logging
import uuid
from pathlib import Path
from typing import Any, Optional

from fastapi import APIRouter, Header, HTTPException, Query, Request

from app.api.pii import mask_log_payload, mask_session_response
from app.api.routes_sessions import attach_evidence_previews
from app.contracts.schemas import (
    DemoScenario,
    ProductType,
    SessionSubmitRequest,
    SessionSubmitResponse,
)

logger = logging.getLogger("sentinel_kyc.api.demo")

router = APIRouter(prefix="/api/demo", tags=["demo"])

PROJECT_ROOT = Path(__file__).resolve().parents[2]


def _resolve_demos_dir() -> Path:
    primary = PROJECT_ROOT / "data" / "samples" / "demos"
    if (primary / "manifest.json").exists():
        return primary
    fallback = PROJECT_ROOT / "tests" / "fixtures" / "demos"
    if (fallback / "manifest.json").exists():
        return fallback
    return primary


def _load_manifest() -> list[dict[str, Any]]:
    demos_dir = _resolve_demos_dir()
    manifest_path = demos_dir / "manifest.json"
    if not manifest_path.exists():
        raise HTTPException(status_code=404, detail="Demo scenarios manifest not found.")
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    return list(data.get("scenarios", []))


@router.get("/scenarios", response_model=list[DemoScenario])
def list_demo_scenarios() -> list[DemoScenario]:
    """List the 3 guided demo scenarios with descriptions & metadata."""
    raw_scenarios = _load_manifest()
    return [
        DemoScenario(
            scenario_id=item["scenario_id"],
            title=item["title"],
            description=item["description"],
            product_type=ProductType(item["product_type"]),
            expected_risk_band=item["expected_risk_band"],
            highlights=list(item.get("highlights", [])),
        )
        for item in raw_scenarios
    ]


@router.post("/run/{scenario_id}", response_model=SessionSubmitResponse)
def run_demo_scenario(
    scenario_id: str,
    request: Request,
    reveal_pii: bool = Query(default=False),
    role: Optional[str] = Query(default=None),
    x_user_role: Optional[str] = Header(default=None, alias="X-User-Role"),
) -> SessionSubmitResponse:
    """Read real sample artifacts for scenario_id and execute the live pipeline."""
    demos_dir = _resolve_demos_dir()
    scenario_dir = demos_dir / scenario_id
    payload_path = scenario_dir / "payload.json"
    if not scenario_dir.exists() or not payload_path.exists():
        raise HTTPException(status_code=404, detail=f"Demo scenario '{scenario_id}' not found.")

    payload = json.loads(payload_path.read_text(encoding="utf-8"))

    selfie_b64: str | None = None
    selfie_rel = payload.get("selfie_path")
    if selfie_rel and (scenario_dir / selfie_rel).exists():
        selfie_b64 = base64.b64encode((scenario_dir / selfie_rel).read_bytes()).decode("ascii")

    id_image_b64: str | None = None
    id_rel = payload.get("id_image_path")
    if id_rel and (scenario_dir / id_rel).exists():
        id_image_b64 = base64.b64encode((scenario_dir / id_rel).read_bytes()).decode("ascii")

    video_frames_b64: list[str] = []
    for rel_fp in payload.get("frame_paths", []):
        fp = scenario_dir / rel_fp
        if fp.exists():
            video_frames_b64.append(base64.b64encode(fp.read_bytes()).decode("ascii"))

    session_id = f"demo_{scenario_id}_{uuid.uuid4().hex[:8]}"
    submit_req = SessionSubmitRequest(
        session_id=session_id,
        product_type=ProductType(payload.get("product_type", "savings_account")),
        applicant_name=payload["applicant_name"],
        dob=payload["dob"],
        id_type=payload.get("id_type", "pan"),
        id_number=payload["id_number"],
        phone=payload["phone"],
        device_id=payload["device_id"],
        ip_address=payload["ip_address"],
        lighting_segment=payload.get("lighting_segment", "normal"),
        device_class=payload.get("device_class", "desktop"),
        region=payload.get("region", "IN-MH"),
        challenge_id="chal_det_001",
        challenge_response="4829",
        deterministic_test_mode=bool(payload.get("deterministic_test_mode", True)),
        selfie_b64=selfie_b64,
        video_frames_b64=video_frames_b64,
        id_image_b64=id_image_b64,
        shadow_mode=False,
    )

    orchestrator = request.app.state.orchestrator
    repo = request.app.state.repo

    logger.info(
        "Running live demo scenario: %s",
        mask_log_payload(
            {
                "scenario_id": scenario_id,
                "session_id": session_id,
                "applicant_name": submit_req.applicant_name,
                "device_id": submit_req.device_id,
                "ip_address": submit_req.ip_address,
            }
        ),
    )

    resp = orchestrator.screen_session(submit_req)

    attach_evidence_previews(
        repo,
        resp.case_id,
        selfie_b64=selfie_b64,
        video_frames_b64=video_frames_b64,
        id_image_b64=id_image_b64,
    )

    eff_role = next(
        (c.strip() for c in (x_user_role, role) if c is not None and c.strip()),
        None,
    )
    return mask_session_response(resp, reveal_pii=reveal_pii, user_role=eff_role)
