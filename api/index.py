"""Vercel serverless FastAPI entrypoint for SentinelKYC."""

from __future__ import annotations

import os
from pathlib import Path

# Ensure serverless read-only environments fall back to /tmp SQLite when DATABASE_URL is unset
if not os.environ.get("DATABASE_URL") and not os.environ.get("SUPABASE_DB_URL"):
    if not os.environ.get("SENTINEL_DB_PATH"):
        project_root = Path(__file__).resolve().parent.parent
        if os.environ.get("VERCEL") or str(project_root).startswith("/var/task") or not os.access(project_root, os.W_OK):
            os.environ["SENTINEL_DB_PATH"] = "/tmp/sentinel_kyc.db"

from app.api.main import create_app

app = create_app()
