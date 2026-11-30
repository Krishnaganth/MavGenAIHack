"""Onboarding session screening routes (JSON + multipart/form-data)."""

from __future__ import annotations

import base64
import logging
import tempfile
from io import BytesIO
from pathlib import Path
from typing import Any, Optional

from fastapi import APIRouter, Header, HTTPException, Query, Request, UploadFile
from PIL import Image

try:
    import cv2  # type: ignore[import-not-found]

    HAS_CV2 = True
except ImportError:
    cv2 = None  # type: ignore[assignment]
    HAS_CV2 = False

from app.api.pii import mask_log_payload, mask_session_response
from app.api.routes_governance import dispatch_webhooks
from app.contracts.schemas import (
    DecisionAction,
    ProductType,
    SessionSubmitRequest,
    SessionSubmitResponse,
)

logger = logging.getLogger("sentinel_kyc.api.sessions")

router = APIRouter(prefix="/api", tags=["sessions"])


def decode_b64_bytes(raw: Optional[str]) -> Optional[bytes]:
    if not raw:
        return None
    s = raw.strip()
    if "," in s and s.startswith("data:"):
        _, s = s.split(",", 1)
    try:
        return base64.b64decode(s)
    except Exception:  # noqa: BLE001
        return None


def make_thumbnail_b64(raw_bytes: Optional[bytes], max_dim: int = 400) -> Optional[str]:
    """Safely decode an image and encode a bounded JPEG thumbnail as base64."""
    if not raw_bytes:
        return None
    try:
        with Image.open(BytesIO(raw_bytes)) as img:
            rgb = img.convert("RGB")
            rgb.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
            buf = BytesIO()
            rgb.save(buf, format="JPEG", quality=82)
            return base64.b64encode(buf.getvalue()).decode("ascii")
    except Exception:  # noqa: BLE001
        return None


def _extract_video_frames_b64(video_bytes: bytes, max_frames: int = 8) -> list[str]:
    """Decode uploaded video bytes into sampled JPEG base64 frames."""
    if not HAS_CV2:
        return []
    frames_b64: list[str] = []
    tmp_path: Optional[Path] = None
    try:
        with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as tf:
            tf.write(video_bytes)
            tmp_path = Path(tf.name)
        cap = cv2.VideoCapture(str(tmp_path))
        if cap.isOpened():
            total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0)
            if total > 0:
                step = max(1, total // max_frames)
                idx = 0
                while idx < total and len(frames_b64) < max_frames:
                    cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
                    ok, frame = cap.read()
                    if ok and frame is not None:
                        ok_enc, buf = cv2.imencode(".jpg", frame)
                        if ok_enc:
                            frames_b64.append(base64.b64encode(buf.tobytes()).decode("ascii"))
                    idx += step
            else:
                while len(frames_b64) < max_frames:
                    ok, frame = cap.read()
                    if not ok or frame is None:
                        break
                    ok_enc, buf = cv2.imencode(".jpg", frame)
                    if ok_enc:
                        frames_b64.append(base64.b64encode(buf.tobytes()).decode("ascii"))
        cap.release()
    except Exception:  # noqa: BLE001
        return []
    finally:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)
    return frames_b64


def attach_evidence_previews(
    repo: Any,
    case_id: str,
    *,
    selfie_b64: Optional[str],
    video_frames_b64: list[str],
    id_image_b64: Optional[str],
) -> None:
    """Persist resized selfie/ID evidence thumbnails in case.artifacts."""
    case = repo.get_case(case_id)
    if case is None:
        return

    artifacts = dict(case.artifacts or {})
    selfie_raw = decode_b64_bytes(selfie_b64)
    if selfie_raw is None and video_frames_b64:
        selfie_raw = decode_b64_bytes(video_frames_b64[0])
    id_raw = decode_b64_bytes(id_image_b64)

    selfie_prev = make_thumbnail_b64(selfie_raw, max_dim=400)
    if selfie_prev:
        artifacts["selfie_preview_b64"] = selfie_prev

    id_prev = make_thumbnail_b64(id_raw, max_dim=480)
    if id_prev:
        artifacts["id_preview_b64"] = id_prev

    if "ela_heatmap_b64" in artifacts and isinstance(artifacts["ela_heatmap_b64"], str):
        ela_raw = decode_b64_bytes(artifacts["ela_heatmap_b64"])
        ela_thumb = make_thumbnail_b64(ela_raw, max_dim=480)
        if ela_thumb:
            artifacts["ela_heatmap_b64"] = ela_thumb

    updated_case = case.model_copy(update={"artifacts": artifacts})
    repo.save_case(updated_case)


def _parse_bool(val: Any, default: bool = False) -> bool:
    if val is None:
        return default
    if isinstance(val, bool):
        return val
    return str(val).strip().lower() in {"1", "true", "yes", "on"}


async def _parse_multipart_session(request: Request) -> SessionSubmitRequest:
    form = await request.form()

    def _get_str(key: str, default: Optional[str] = None) -> Optional[str]:
        val = form.get(key)
        if val is None or isinstance(val, UploadFile):
            return default
        s = str(val).strip()
        return s if s else default

    selfie_b64 = _get_str("selfie_b64")
    id_image_b64 = _get_str("id_image_b64")
    video_frames_b64: list[str] = []

    for field_name in ("selfie", "selfie_file"):
        item = form.get(field_name)
        if hasattr(item, "read"):
            raw = await item.read()
            if raw:
                selfie_b64 = base64.b64encode(raw).decode("ascii")
                break

    for field_name in ("id_image", "id_card", "id_file"):
        item = form.get(field_name)
        if hasattr(item, "read"):
            raw = await item.read()
            if raw:
                id_image_b64 = base64.b64encode(raw).decode("ascii")
                break

    for field_name in ("video_frames", "video"):
        for item in form.getlist(field_name):
            if hasattr(item, "read"):
                raw = await item.read()
                if not raw:
                    continue
                fname = (getattr(item, "filename", "") or "").lower()
                ctype = (getattr(item, "content_type", "") or "").lower()
                if ctype.startswith("video/") or fname.endswith((".mp4", ".webm", ".avi", ".mov")):
                    extracted = _extract_video_frames_b64(raw)
                    if extracted:
                        video_frames_b64.extend(extracted)
                    elif not selfie_b64:
                        selfie_b64 = base64.b64encode(raw).decode("ascii")
                else:
                    video_frames_b64.append(base64.b64encode(raw).decode("ascii"))
            elif isinstance(item, str) and item.strip():
                video_frames_b64.append(item.strip())

    try:
        product_type = ProductType(_get_str("product_type", "savings_account") or "savings_account")
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=f"Invalid product_type: {exc}") from exc

    payload: dict[str, Any] = {
        "session_id": _get_str("session_id"),
        "product_type": product_type,
        "applicant_name": _get_str("applicant_name") or "",
        "dob": _get_str("dob") or "",
        "id_type": _get_str("id_type", "pan") or "pan",
        "id_number": _get_str("id_number") or "",
        "phone": _get_str("phone") or "",
        "email": _get_str("email"),
        "address": _get_str("address"),
        "device_id": _get_str("device_id") or "dev_upload_web",
        "ip_address": _get_str("ip_address") or "127.0.0.1",
        "user_agent": _get_str("user_agent"),
        "lighting_segment": _get_str("lighting_segment", "normal") or "normal",
        "device_class": _get_str("device_class", "desktop") or "desktop",
        "region": _get_str("region", "IN-MH") or "IN-MH",
        "challenge_id": _get_str("challenge_id"),
        "challenge_response": _get_str("challenge_response"),
        "deterministic_test_mode": _parse_bool(_get_str("deterministic_test_mode"), False),
        "selfie_b64": selfie_b64,
        "video_frames_b64": video_frames_b64,
        "id_image_b64": id_image_b64,
        "shadow_mode": _parse_bool(_get_str("shadow_mode"), False),
    }
    try:
        return SessionSubmitRequest.model_validate(payload)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc


def _run_session_live(
    request: Request,
    submit_req: SessionSubmitRequest,
    *,
    reveal_pii: bool = False,
    user_role: Optional[str] = None,
) -> SessionSubmitResponse:
    orchestrator = request.app.state.orchestrator
    repo = request.app.state.repo

    safe_log = mask_log_payload(
        {
            "session_id": submit_req.session_id,
            "product_type": submit_req.product_type.value,
            "applicant_name": submit_req.applicant_name,
            "id_number": submit_req.id_number,
            "phone": submit_req.phone,
            "ip_address": submit_req.ip_address,
            "device_id": submit_req.device_id,
        }
    )
    logger.info("Screening live session: %s", safe_log)

    resp = orchestrator.screen_session(submit_req)

    attach_evidence_previews(
        repo,
        resp.case_id,
        selfie_b64=submit_req.selfie_b64,
        video_frames_b64=submit_req.video_frames_b64,
        id_image_b64=submit_req.id_image_b64,
    )

    wh_payload = {
        "session_id": resp.session_id,
        "case_id": resp.case_id,
        "p_fraud": resp.decision.p_fraud,
        "action": resp.decision.action.value,
        "cluster_id": resp.cluster_id,
        "policy_version": resp.decision.policy_version,
    }
    if resp.decision.action == DecisionAction.REJECT:
        dispatch_webhooks(repo, "reject", wh_payload)
    if resp.decision.p_fraud >= 0.80:
        dispatch_webhooks(repo, "high_risk", wh_payload)
    if resp.cluster_id is not None:
        dispatch_webhooks(repo, "ring_detected", wh_payload)

    return mask_session_response(resp, reveal_pii=reveal_pii, user_role=user_role)


def _effective_role(role_param: Optional[str], x_user_role: Optional[str]) -> Optional[str]:
    for candidate in (x_user_role, role_param):
        if candidate is not None and candidate.strip():
            return candidate.strip()
    return None


@router.post("/sessions", response_model=SessionSubmitResponse)
async def submit_session(
    request: Request,
    reveal_pii: bool = Query(default=False),
    role: Optional[str] = Query(default=None),
    x_user_role: Optional[str] = Header(default=None, alias="X-User-Role"),
) -> SessionSubmitResponse:
    """Screen a live onboarding / KYC session (accepts JSON or multipart/form-data)."""
    content_type = (request.headers.get("content-type") or "").lower()
    if "multipart/form-data" in content_type or "application/x-www-form-urlencoded" in content_type:
        submit_req = await _parse_multipart_session(request)
    else:
        try:
            body = await request.json()
            submit_req = SessionSubmitRequest.model_validate(body)
        except Exception as exc:
            raise HTTPException(status_code=422, detail=f"Invalid SessionSubmitRequest JSON: {exc}") from exc

    return _run_session_live(
        request,
        submit_req,
        reveal_pii=reveal_pii,
        user_role=_effective_role(role, x_user_role),
    )


@router.post("/sessions/upload", response_model=SessionSubmitResponse)
async def upload_session(
    request: Request,
    reveal_pii: bool = Query(default=False),
    role: Optional[str] = Query(default=None),
    x_user_role: Optional[str] = Header(default=None, alias="X-User-Role"),
) -> SessionSubmitResponse:
    """Multipart form-data variant for Red-Team / file upload flows."""
    submit_req = await _parse_multipart_session(request)
    return _run_session_live(
        request,
        submit_req,
        reveal_pii=reveal_pii,
        user_role=_effective_role(role, x_user_role),
    )
