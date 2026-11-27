"""R4 Decision Orchestrator, Guardrails, Fusion, Shapley Attribution, Policy & Explainer."""

from app.decision.attribution import (
    DEFAULT_BASELINE_VALUES,
    FEATURE_NAMES,
    SIGNAL_GROUPS,
    compute_exact_shapley,
    default_baseline_array,
    feature_vector_to_array,
)
from app.decision.explainer import (
    build_escalation_summary,
    build_rationale,
    maybe_generate_llm_narrative,
)
from app.decision.fusion import (
    DEFAULT_CHAMPION_PATH,
    FusionArtifact,
    FusionModel,
    build_feature_vector,
    fit_fusion_artifact,
    train_and_register_champion,
)
from app.decision.guardrails import ACTION_SEVERITY, GuardrailResult, evaluate_guardrails
from app.decision.orchestrator import SessionOrchestrator
from app.decision.policy import (
    TELECOM_SIM_EXTENSION_PROFILE,
    PolicyDecisionResult,
    compute_expected_costs,
    select_policy_action,
)

__all__ = [
    "ACTION_SEVERITY",
    "DEFAULT_BASELINE_VALUES",
    "DEFAULT_CHAMPION_PATH",
    "FEATURE_NAMES",
    "FusionArtifact",
    "FusionModel",
    "GuardrailResult",
    "PolicyDecisionResult",
    "SIGNAL_GROUPS",
    "SessionOrchestrator",
    "TELECOM_SIM_EXTENSION_PROFILE",
    "build_escalation_summary",
    "build_feature_vector",
    "build_rationale",
    "compute_exact_shapley",
    "compute_expected_costs",
    "default_baseline_array",
    "evaluate_guardrails",
    "feature_vector_to_array",
    "fit_fusion_artifact",
    "maybe_generate_llm_narrative",
    "select_policy_action",
    "train_and_register_champion",
]
