"""FastAPI application entrypoint for SentinelKYC."""

from __future__ import annotations

import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from app.api import (
    routes_cases,
    routes_demo,
    routes_governance,
    routes_graph,
    routes_learning,
    routes_policies,
    routes_reports,
    routes_sessions,
    routes_system,
)
from app.api.auth import ClerkAuthMiddleware
from app.db.database import PROJECT_ROOT, Database
from app.db.repository import Repository
from app.decision.fusion import DEFAULT_CHAMPION_PATH, FusionModel
from app.decision.orchestrator import SessionOrchestrator
from app.detectors.registry import get_default_registry
from app.learning.retrainer import ensure_champion_registered

UI_DIST_DIR = PROJECT_ROOT / "ui" / "dist"


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize SQLite DB, seed synthetic pilot data, load detectors & champion fusion model."""
    db = Database()
    repo = Repository(db)
    repo.seed_if_empty()

    registry = get_default_registry()
    champ_rec = repo.get_champion_model()
    champ_path = DEFAULT_CHAMPION_PATH
    if champ_rec and champ_rec.get("artifact_path"):
        cand = Path(str(champ_rec["artifact_path"]))
        if cand.exists():
            champ_path = cand

    fusion_model = FusionModel(
        model_path=champ_path,
        repo=repo,
        auto_train=True,
    )
    ensure_champion_registered(repo, fusion_model, registry=registry)
    orchestrator = SessionOrchestrator(
        repo=repo,
        registry=registry,
        fusion_model=fusion_model,
    )

    app.state.db = db
    app.state.repo = repo
    app.state.registry = registry
    app.state.fusion_model = fusion_model
    app.state.orchestrator = orchestrator

    yield


def create_app() -> FastAPI:
    app = FastAPI(
        title="SentinelKYC API",
        description=(
            "Agentic AI Deepfake & Synthetic Identity Defense pilot API. "
            "Synthetic pilot data only — no real customer PII."
        ),
        version="1.0.0",
        docs_url="/docs",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    extra_origins = [
        o.strip()
        for o in os.environ.get("CORS_ORIGINS", "").split(",")
        if o.strip()
    ]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:8000",
            "http://127.0.0.1:8000",
            *extra_origins,
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(ClerkAuthMiddleware)

    app.include_router(routes_system.router)
    app.include_router(routes_sessions.router)
    app.include_router(routes_demo.router)
    app.include_router(routes_cases.router)
    app.include_router(routes_reports.router)
    app.include_router(routes_graph.router)
    app.include_router(routes_learning.router)
    app.include_router(routes_policies.router)
    app.include_router(routes_governance.router)

    assets_dir = UI_DIST_DIR / "assets"
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="ui-assets")

    @app.get("/", include_in_schema=False)
    def serve_root() -> Any:
        index_path = UI_DIST_DIR / "index.html"
        if index_path.is_file():
            return FileResponse(str(index_path))
        return JSONResponse(
            {
                "service": "SentinelKYC API",
                "status": "ok",
                "ui_built": False,
                "docs_url": "/docs",
                "openapi_url": "/openapi.json",
                "message": "Built React SPA (ui/dist/index.html) not found yet. Use /docs or Vite dev server on :5173.",
            }
        )

    @app.get("/{full_path:path}", include_in_schema=False)
    def spa_fallback(full_path: str) -> Any:
        norm = full_path.lstrip("/")
        if norm == "api" or norm.startswith("api/"):
            raise HTTPException(status_code=404, detail="API endpoint not found.")

        index_path = UI_DIST_DIR / "index.html"
        if not index_path.is_file():
            return JSONResponse(
                {
                    "service": "SentinelKYC API",
                    "status": "ok",
                    "ui_built": False,
                    "requested_path": f"/{norm}",
                    "docs_url": "/docs",
                }
            )

        # Serve exact static file inside ui/dist if present (with traversal guard)
        try:
            dist_root = UI_DIST_DIR.resolve()
            candidate = (UI_DIST_DIR / norm).resolve()
            if (
                norm
                and candidate.is_file()
                and dist_root in candidate.parents
            ):
                return FileResponse(str(candidate))
        except Exception:  # noqa: BLE001
            pass

        return FileResponse(str(index_path))

    return app


app = create_app()
