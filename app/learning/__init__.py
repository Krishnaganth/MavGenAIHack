"""Learning loop, held-out evaluation, and champion/challenger utilities for SentinelKYC."""

from app.learning.evaluator import (
    compute_classification_metrics,
    evaluate_all,
    evaluate_documents_set,
    evaluate_heldout_splits,
    evaluate_liveness_set,
)

__all__ = [
    "compute_classification_metrics",
    "evaluate_all",
    "evaluate_documents_set",
    "evaluate_heldout_splits",
    "evaluate_liveness_set",
]
