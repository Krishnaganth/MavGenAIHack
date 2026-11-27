"""Sliding-window device, IP, /24 subnet, and phone reuse velocity rules (R3)."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

from app.contracts.schemas import DetectorCategory, DetectorMode, SignalResult, utc_now
from app.db.repository import Repository


def ip_to_subnet24(ip_address: str) -> str:
    """Convert an IPv4 address into its /24 subnet string."""
    parts = ip_address.strip().split(".")
    if len(parts) == 4:
        return f"{parts[0]}.{parts[1]}.{parts[2]}.0/24"
    return ip_address.strip()


def _parse_utc(dt_str: str) -> datetime:
    dt = datetime.fromisoformat(dt_str)
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


class VelocityResult(BaseModel):
    """Sliding-window entity reuse counts and derived velocity risk score."""

    model_config = ConfigDict(extra="forbid")

    device_velocity_1h: int = Field(default=0, ge=0)
    device_velocity_24h: int = Field(default=0, ge=0)
    device_velocity_7d: int = Field(default=0, ge=0)
    ip_velocity_1h: int = Field(default=0, ge=0)
    ip_velocity_24h: int = Field(default=0, ge=0)
    ip_velocity_7d: int = Field(default=0, ge=0)
    subnet_velocity_1h: int = Field(default=0, ge=0)
    subnet_velocity_24h: int = Field(default=0, ge=0)
    subnet_velocity_7d: int = Field(default=0, ge=0)
    phone_velocity_1h: int = Field(default=0, ge=0)
    phone_velocity_24h: int = Field(default=0, ge=0)
    phone_velocity_7d: int = Field(default=0, ge=0)
    velocity_risk_score: float = Field(default=0.0, ge=0.0, le=1.0)
    reasons: list[str] = Field(default_factory=list)

    def to_signal_result(self, latency_ms: float = 0.0) -> SignalResult:
        return SignalResult(
            detector_name="velocity_rules_v1",
            category=DetectorCategory.DEVICE_NETWORK,
            score=self.velocity_risk_score,
            confidence=0.92 if (self.device_velocity_1h >= 2 or self.ip_velocity_24h >= 2) else 0.78,
            reasons=self.reasons or ["Normal device, IP, and phone velocity"],
            details=self.model_dump(exclude={"reasons"}),
            detector_mode=DetectorMode.HEURISTIC_ONLY,
            latency_ms=latency_ms,
        )


def compute_velocity(
    repo: Repository,
    *,
    device_hash: str,
    ip_address: str,
    phone_hash: str,
    as_of: Optional[datetime] = None,
    exclude_session_id: Optional[str] = None,
    include_self: bool = False,
) -> VelocityResult:
    """Query SQLite applications over 1h, 24h, and 7d sliding windows."""
    ref_dt = as_of if as_of is not None else utc_now()
    if ref_dt.tzinfo is None:
        ref_dt = ref_dt.replace(tzinfo=timezone.utc)

    subnet = ip_to_subnet24(ip_address)
    w_1h = ref_dt - timedelta(hours=1)
    w_24h = ref_dt - timedelta(hours=24)
    w_7d = ref_dt - timedelta(days=7)
    upper_bound = ref_dt + timedelta(seconds=5)

    with repo.db.connection() as conn:
        rows = conn.execute(
            """
            SELECT session_id, created_at, device_hash, ip_address, ip_subnet, phone_hash
            FROM applications
            WHERE device_hash = ? OR ip_address = ? OR ip_subnet = ? OR phone_hash = ?
            """,
            (device_hash, ip_address, subnet, phone_hash),
        ).fetchall()

    counts = {
        "dev_1h": 0, "dev_24h": 0, "dev_7d": 0,
        "ip_1h": 0, "ip_24h": 0, "ip_7d": 0,
        "sub_1h": 0, "sub_24h": 0, "sub_7d": 0,
        "ph_1h": 0, "ph_24h": 0, "ph_7d": 0,
    }

    for r in rows:
        if exclude_session_id and r["session_id"] == exclude_session_id:
            continue
        dt = _parse_utc(r["created_at"])
        if dt > upper_bound or dt < w_7d:
            continue

        in_1h = dt >= w_1h
        in_24h = dt >= w_24h

        if r["device_hash"] == device_hash:
            counts["dev_7d"] += 1
            if in_24h:
                counts["dev_24h"] += 1
            if in_1h:
                counts["dev_1h"] += 1

        if r["ip_address"] == ip_address:
            counts["ip_7d"] += 1
            if in_24h:
                counts["ip_24h"] += 1
            if in_1h:
                counts["ip_1h"] += 1

        if r["ip_subnet"] == subnet:
            counts["sub_7d"] += 1
            if in_24h:
                counts["sub_24h"] += 1
            if in_1h:
                counts["sub_1h"] += 1

        if r["phone_hash"] == phone_hash:
            counts["ph_7d"] += 1
            if in_24h:
                counts["ph_24h"] += 1
            if in_1h:
                counts["ph_1h"] += 1

    if include_self:
        for k in counts:
            counts[k] += 1

    # Compute genuine velocity risk score in [0, 1]
    dev_risk = min(
        1.0,
        max(0, counts["dev_1h"] - 1) * 0.28 + max(0, counts["dev_24h"] - 2) * 0.12,
    )
    ip_risk = min(
        1.0,
        max(0, counts["ip_24h"] - 2) * 0.18 + max(0, counts["sub_24h"] - 3) * 0.14,
    )
    phone_risk = min(
        1.0,
        max(0, counts["ph_7d"] - 1) * 0.30,
    )
    burst_bonus = 0.22 if (counts["dev_1h"] >= 3 or counts["ip_1h"] >= 3 or counts["sub_1h"] >= 4) else 0.0
    score = min(1.0, round(0.45 * dev_risk + 0.30 * ip_risk + 0.25 * phone_risk + burst_bonus, 4))

    reasons: list[str] = []
    if counts["dev_1h"] >= 2:
        reasons.append(f"Device reused {counts['dev_1h']}x in last 1h")
    elif counts["dev_24h"] >= 3:
        reasons.append(f"Device reused {counts['dev_24h']}x in last 24h")
    if counts["ip_24h"] >= 3:
        reasons.append(f"IP address reused {counts['ip_24h']}x in last 24h")
    if counts["sub_24h"] >= 4:
        reasons.append(f"IP /24 subnet ({subnet}) seen {counts['sub_24h']}x in last 24h")
    if counts["ph_7d"] >= 2:
        reasons.append(f"Phone hash reused {counts['ph_7d']}x in last 7d")

    return VelocityResult(
        device_velocity_1h=counts["dev_1h"],
        device_velocity_24h=counts["dev_24h"],
        device_velocity_7d=counts["dev_7d"],
        ip_velocity_1h=counts["ip_1h"],
        ip_velocity_24h=counts["ip_24h"],
        ip_velocity_7d=counts["ip_7d"],
        subnet_velocity_1h=counts["sub_1h"],
        subnet_velocity_24h=counts["sub_24h"],
        subnet_velocity_7d=counts["sub_7d"],
        phone_velocity_1h=counts["ph_1h"],
        phone_velocity_24h=counts["ph_24h"],
        phone_velocity_7d=counts["ph_7d"],
        velocity_risk_score=score,
        reasons=reasons,
    )
