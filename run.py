"""Unified CLI startup script for SentinelKYC."""

from __future__ import annotations

import argparse
from pathlib import Path

import uvicorn

from app.db.database import PROJECT_ROOT, Database
from app.db.repository import Repository
from app.decision.fusion import DEFAULT_CHAMPION_PATH, FusionModel


def ensure_bootstrap() -> dict[str, object]:
    """Ensure synthetic samples, SQLite seed data, and champion model exist offline."""
    samples_apps = PROJECT_ROOT / "data" / "samples" / "applications_500.json"
    demos_manifest = PROJECT_ROOT / "data" / "samples" / "demos" / "manifest.json"
    if not samples_apps.exists() or not demos_manifest.exists():
        from data.generate_data import main as generate_data_main

        generate_data_main()

    db = Database()
    repo = Repository(db)
    seeded = repo.seed_if_empty()
    fusion = FusionModel(model_path=DEFAULT_CHAMPION_PATH, repo=repo, auto_train=True)
    ui_index = PROJECT_ROOT / "ui" / "dist" / "index.html"

    return {
        "db_path": db.db_path,
        "seeded_records": seeded,
        "model_version": fusion.model_version,
        "ui_built": ui_index.exists(),
        "ui_index_path": str(ui_index),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Start SentinelKYC server.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Bind port (default: 8000)")
    parser.add_argument(
        "--dev",
        action="store_true",
        help="Enable uvicorn auto-reload for backend development alongside Vite (:5173).",
    )
    args = parser.parse_args()

    info = ensure_bootstrap()
    print(
        f"[SentinelKYC] DB={info['db_path']} | seeded_now={info['seeded_records']} "
        f"| model={info['model_version']} | ui_built={info['ui_built']}"
    )
    if args.dev:
        print("[SentinelKYC] Dev mode active: CORS enabled for http://localhost:5173 / http://127.0.0.1:5173")
    elif not info["ui_built"]:
        print("[SentinelKYC] Note: ui/dist/index.html not built yet. API & /docs available.")

    uvicorn.run(
        "app.api.main:app",
        host=args.host,
        port=args.port,
        reload=bool(args.dev),
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
