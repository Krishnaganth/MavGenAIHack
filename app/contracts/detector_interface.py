"""Pluggable detector interface for SentinelKYC.

Existing KYC vendors or custom fraud/liveness/forensics detectors can implement
BaseDetector (ABC) to integrate cleanly into the orchestration pipeline.
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any, Optional, Protocol, runtime_checkable

from pydantic import BaseModel, ConfigDict, Field

from app.contracts.schemas import DetectorCategory, DetectorMode, ProductType, SignalResult


class DetectorInput(BaseModel):
    """Normalized input payload passed to every detector."""

    model_config = ConfigDict(extra="forbid")

    session_id: str = Field(..., min_length=1)
    product_type: ProductType = ProductType.SAVINGS_ACCOUNT
    selfie_bytes: Optional[bytes] = None
    video_frames: list[bytes] = Field(default_factory=list)
    id_image_bytes: Optional[bytes] = None
    form_data: dict[str, Any] = Field(default_factory=dict)
    challenge_id: Optional[str] = None
    challenge_response: Optional[str] = None
    deterministic_test_mode: bool = False
    context: dict[str, Any] = Field(default_factory=dict)


class BaseDetector(ABC):
    """Abstract base class for pluggable SentinelKYC detectors."""

    name: str = "base_detector"
    category: DetectorCategory = DetectorCategory.LIVENESS
    version: str = "1.0.0"

    @property
    @abstractmethod
    def mode(self) -> DetectorMode:
        """Report current operational mode (e.g., pretrained+heuristic vs heuristic_only)."""

    @abstractmethod
    def detect(self, payload: DetectorInput) -> SignalResult:
        """Execute detection synchronously and return a normalized SignalResult."""

    def health_check(self) -> dict[str, Any]:
        """Return lightweight readiness metadata for /api/system/status."""
        return {
            "name": self.name,
            "category": self.category.value,
            "version": self.version,
            "mode": self.mode.value,
            "ready": self.mode != DetectorMode.MOCK_DISABLED,
        }


@runtime_checkable
class DetectorProtocol(Protocol):
    """Structural typing protocol matching BaseDetector for duck-typed plugins."""

    name: str
    category: DetectorCategory
    version: str

    @property
    def mode(self) -> DetectorMode: ...

    def detect(self, payload: DetectorInput) -> SignalResult: ...
