"""Active Learning metrics and Champion/Challenger retrain routes."""

from __future__ import annotations

from fastapi import APIRouter, Request

from app.contracts.schemas import LearningMetrics, RetrainResponse
from app.learning.retrainer import get_learning_metrics, retrain_champion_challenger

router = APIRouter(prefix="/api/learning", tags=["learning"])


@router.get("/metrics", response_model=LearningMetrics)
def learning_metrics(request: Request) -> LearningMetrics:
    """Return champion/challenger metrics, feedback counts, history, and shifted example."""
    return get_learning_metrics(
        repo=request.app.state.repo,
        fusion_model=request.app.state.fusion_model,
    )


@router.post("/retrain", response_model=RetrainResponse)
def trigger_retrain(request: Request) -> RetrainResponse:
    """Retrain candidate fusion model using SQLite feedback and gate against active champion."""
    return retrain_champion_challenger(
        repo=request.app.state.repo,
        fusion_model=request.app.state.fusion_model,
        orchestrator=getattr(request.app.state, "orchestrator", None),
    )
