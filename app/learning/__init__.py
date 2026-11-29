"""Learning loop, held-out evaluation, and champion/challenger utilities for SentinelKYC."""

from app.learning.evaluator import (
    compute_classification_metrics,
    evaluate_all,
    evaluate_documents_set,
    evaluate_heldout_splits,
    evaluate_liveness_set,
)
from app.learning.retrainer import (
    ensure_champion_registered,
    get_cached_base_datasets,
    get_learning_metrics,
    retrain_champion_challenger,
)

__all__ = [
    "compute_classification_metrics",
    "ensure_champion_registered",
    "evaluate_all",
    "evaluate_documents_set",
    "evaluate_heldout_splits",
    "evaluate_liveness_set",
    "get_cached_base_datasets",
    "get_learning_metrics",
    "retrain_champion_challenger",
]
