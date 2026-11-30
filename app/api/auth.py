"""Clerk Free-Tier RS256 JWT verification middleware for SentinelKYC."""

from __future__ import annotations

import os
from functools import lru_cache
from typing import Any, Optional

import jwt
from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

_TRUE_VALUES = {"1", "true", "yes", "on"}
_PUBLIC_PATHS = {"/api/health", "/docs", "/openapi.json", "/redoc"}


def is_clerk_auth_required() -> bool:
    """Return True when CLERK_AUTH_REQUIRED enforces Bearer JWT auth on /api/*."""
    return os.environ.get("CLERK_AUTH_REQUIRED", "0").strip().lower() in _TRUE_VALUES


def get_clerk_issuer() -> Optional[str]:
    """Return configured Clerk JWT issuer URL (without trailing slash)."""
    val = (os.environ.get("CLERK_ISSUER") or "").strip().rstrip("/")
    return val or None


def get_clerk_jwks_url() -> Optional[str]:
    """Return CLERK_JWKS_URL or derive it from CLERK_ISSUER + /.well-known/jwks.json."""
    explicit = (os.environ.get("CLERK_JWKS_URL") or "").strip()
    if explicit:
        return explicit
    issuer = get_clerk_issuer()
    if issuer:
        return f"{issuer}/.well-known/jwks.json"
    return None


def is_clerk_configured() -> bool:
    """Return True if Clerk JWKS / issuer configuration is present."""
    return get_clerk_jwks_url() is not None


@lru_cache(maxsize=4)
def _get_jwk_client(jwks_url: str) -> jwt.PyJWKClient:
    return jwt.PyJWKClient(jwks_url, cache_keys=True, lifespan=3600)


def _extract_clerk_user(claims: dict[str, Any]) -> dict[str, Any]:
    email = (
        claims.get("email")
        or claims.get("primary_email")
        or claims.get("email_address")
    )
    public_meta = claims.get("public_metadata")
    meta = claims.get("metadata")
    role = (
        claims.get("role")
        or (public_meta.get("role") if isinstance(public_meta, dict) else None)
        or (meta.get("role") if isinstance(meta, dict) else None)
        or claims.get("org_role")
        or "kyc_analyst"
    )
    return {
        "sub": str(claims.get("sub", "")),
        "email": str(email) if email else None,
        "role": str(role),
        "claims": claims,
    }


def verify_clerk_token(
    token: str,
    *,
    jwks_url: Optional[str] = None,
    issuer: Optional[str] = None,
    jwk_client: Optional[Any] = None,
) -> dict[str, Any]:
    """Verify an RS256 Clerk session JWT and return normalized clerk_user info."""
    resolved_jwks = (jwks_url or "").strip() or get_clerk_jwks_url()
    resolved_issuer = (issuer or "").strip().rstrip("/") or get_clerk_issuer()

    if jwk_client is None:
        if not resolved_jwks:
            raise ValueError("CLERK_JWKS_URL or CLERK_ISSUER is not configured.")
        jwk_client = _get_jwk_client(resolved_jwks)

    signing_key = jwk_client.get_signing_key_from_jwt(token)
    decode_kwargs: dict[str, Any] = {
        "algorithms": ["RS256"],
        "options": {"verify_aud": False, "require": ["exp", "sub"]},
    }
    if resolved_issuer:
        decode_kwargs["issuer"] = resolved_issuer

    claims = jwt.decode(token, signing_key.key, **decode_kwargs)
    return _extract_clerk_user(claims)


def _extract_bearer_token(request: Request) -> Optional[str]:
    auth_header = request.headers.get("Authorization") or ""
    if not auth_header:
        return None
    parts = auth_header.split(None, 1)
    if len(parts) == 2 and parts[0].lower() == "bearer" and parts[1].strip():
        return parts[1].strip()
    return None


def _is_protected_api_path(path: str) -> bool:
    if path in _PUBLIC_PATHS:
        return False
    return path == "/api" or path.startswith("/api/")


class ClerkAuthMiddleware(BaseHTTPMiddleware):
    """Verify Clerk Bearer JWTs on /api/* when configured or required."""

    async def dispatch(self, request: Request, call_next: Any) -> Any:
        request.state.clerk_user = None

        if request.method.upper() == "OPTIONS":
            return await call_next(request)

        path = request.url.path
        if not _is_protected_api_path(path):
            return await call_next(request)

        token = _extract_bearer_token(request)
        required = is_clerk_auth_required()
        configured = is_clerk_configured()

        if token is not None:
            if configured:
                try:
                    request.state.clerk_user = verify_clerk_token(token)
                except Exception as exc:  # noqa: BLE001
                    return JSONResponse(
                        status_code=401,
                        content={"detail": f"Invalid or expired authentication token: {exc}"},
                    )
            elif required:
                return JSONResponse(
                    status_code=401,
                    content={"detail": "Authentication required: CLERK_JWKS_URL / CLERK_ISSUER not configured."},
                )
        elif required:
            return JSONResponse(
                status_code=401,
                content={"detail": "Authentication required: missing Bearer token."},
            )

        return await call_next(request)
