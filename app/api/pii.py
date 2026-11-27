"""Deterministic PII masking helpers for SentinelKYC API responses and structured logs.

PII is masked by default everywhere (UI responses, audit exports, structured logs).
Unmasked fields (`applicant_raw_ref` / raw view) are exposed only when `reveal_pii=true`
is explicitly requested by a non-applicant Analyst / Compliance Auditor / Risk role.
"""

from __future__ import annotations

import json
import re
from typing import Any, Optional

from app.contracts.schemas import (
    Case,
    Decision,
    FeatureVector,
    SessionSubmitResponse,
    SignalResult,
)

_ALLOWED_REVEAL_ROLES = {
    "kyc_analyst",
    "compliance_auditor",
    "fraud_risk_manager",
    "model_risk",
}

_SENSITIVE_LOG_KEYS = {
    "applicant_name",
    "name",
    "id_number",
    "phone",
    "email",
    "address",
    "dob",
    "ip_address",
    "selfie_b64",
    "id_image_b64",
    "video_frames_b64",
    "ocr_text",
    "extracted_id_number",
    "extracted_dob",
}


def mask_name(name: Optional[str]) -> str:
    """Deterministically mask an applicant name (e.g. 'Aarav Mehta' -> 'A**** M****')."""
    if not name or not str(name).strip():
        return "***"
    parts = str(name).strip().split()
    masked_parts = []
    for part in parts:
        if "*" in part:
            masked_parts.append(part)
        else:
            masked_parts.append(part[0] + "*" * max(2, len(part) - 1))
    return " ".join(masked_parts)


def mask_id_number(id_number: Optional[str], keep: int = 4) -> str:
    """Deterministically mask a government ID number, preserving at most the last 4 chars."""
    s = (id_number or "").strip()
    if not s:
        return "****"
    if len(s) <= keep:
        return "*" * max(4, len(s))
    return "*" * (len(s) - keep) + s[-keep:]


def mask_phone(phone: Optional[str], keep: int = 4) -> str:
    """Deterministically mask a phone number, preserving only the last 4 digits."""
    s = (phone or "").strip()
    if not s:
        return "******"
    if len(s) <= keep:
        return "*" * max(6, len(s))
    return "*" * (len(s) - keep) + s[-keep:]


def mask_ip(ip: Optional[str]) -> str:
    """Deterministically mask an IPv4/IPv6 address while keeping coarse network prefix."""
    s = (ip or "").strip()
    if not s:
        return "***.***.***.***"
    if "*" in s:
        return s
    if "." in s:
        parts = s.split(".")
        if len(parts) == 4:
            return f"{parts[0]}.{parts[1]}.*.*"
    if ":" in s:
        parts = s.split(":")
        if len(parts) >= 2:
            return f"{parts[0]}:{parts[1]}:****:****"
    return "***"


def mask_dob(dob: Optional[str]) -> str:
    """Mask year/month of birth while keeping only day digits."""
    s = (dob or "").strip()
    if not s:
        return "****-**-**"
    if s.startswith("****-**-"):
        return s
    if len(s) >= 2:
        return f"****-**-{s[-2:]}"
    return "****-**-**"


def mask_email(email: Optional[str]) -> Optional[str]:
    """Deterministically mask an email address."""
    if not email:
        return None
    s = str(email).strip()
    if "@" not in s:
        return "***"
    local, domain = s.split("@", 1)
    masked_local = (local[0] + "***") if local else "***"
    return f"{masked_local}@{domain}"


def is_pii_reveal_authorized(
    reveal_pii: bool,
    user_role: Optional[str] = None,
) -> bool:
    """Return True only when reveal_pii is requested by an allowlisted non-applicant role."""
    if not reveal_pii:
        return False
    if user_role is None or not str(user_role).strip():
        return False
    norm = str(user_role).strip().lower()
    if norm == "applicant":
        return False
    return norm in _ALLOWED_REVEAL_ROLES


_OCR_FIELD_LABELS = {
    "DOB",
    "IDNUMBER",
    "ID_NUMBER",
    "ID",
    "PAN",
    "AADHAAR",
    "PHONE",
    "IP",
}

_NON_NAME_WORDS = {
    "with",
    "and",
    "or",
    "from",
    "at",
    "for",
    "in",
    "on",
    "to",
    "by",
    "of",
    "the",
    "a",
    "an",
    "is",
    "was",
    "are",
    "were",
    "has",
    "have",
    "using",
    "checked",
    "dob",
    "pan",
    "id",
    "ip",
    "aadhaar",
    "phone",
    "email",
    "score",
    "status",
    "case",
    "match",
    "mismatch",
}


def _mask_ocr_name_match(match: re.Match[str]) -> str:
    prefix = match.group(1)
    raw_name = match.group(2).strip()
    if not raw_name or raw_name.upper() in _OCR_FIELD_LABELS:
        return match.group(0)
    return f"{prefix}{mask_name(raw_name)}"


def _mask_colon_name_match(match: re.Match[str]) -> str:
    prefix = match.group(1)
    tail = match.group(2)
    pos = 0
    tokens: list[str] = []
    for tok_match in re.finditer(r"\S+", tail):
        word = tok_match.group(0)
        if len(tokens) >= 4:
            break
        if not re.fullmatch(r"[A-Za-z][A-Za-z'.-]*", word):
            break
        if word.lower().rstrip(".") in _NON_NAME_WORDS:
            break
        if len(tokens) == 0 and tok_match.start() > 0:
            break
        tokens.append(word)
        pos = tok_match.end()
    if not tokens:
        return match.group(0)
    return f"{prefix}{mask_name(' '.join(tokens))}{tail[pos:]}"


def redact_pii_text(text: Optional[str]) -> str:
    """Redact cardholder names, PAN, 12-digit Aadhaar, DOB dates, phone numbers, and IPv4 addresses."""
    if not text:
        return ""
    redacted = str(text)
    # 0. Cardholder names in OCR / labeled free text (e.g. 'NAME | Riya Sharma', 'Name: Riya Sharma')
    redacted = re.sub(
        r"(?i)(\bNAME[ \t]*\|[ \t]*)([^\s|][^|\r\n]*?)(?=[ \t]*(?:\||$|\r|\n))",
        _mask_ocr_name_match,
        redacted,
    )
    redacted = re.sub(
        r"(?i)(\b(?:applicant[ \t]+|cardholder[ \t]+|full[ \t]+)?name[ \t]*:[ \t]*)([A-Za-z][^\r\n|,;]*)",
        _mask_colon_name_match,
        redacted,
    )
    # 1. Explicit +91 Indian mobile numbers (must run before 12-digit Aadhaar so +91xxxxxxxxxx isn't split)
    redacted = re.sub(r"\+91[\s-]?[6-9]\d{5}(\d{4})(?!\d)", r"******\1", redacted)
    # 2. 12-digit Aadhaar (must run before standalone 10-digit phone regex)
    redacted = re.sub(r"(?<![+\d])\b\d{4}[\s-]?\d{4}[\s-]?(\d{4})\b(?!\d)", r"********\1", redacted)
    # 3. PAN ([A-Z]{5}\d{4}[A-Z])
    redacted = re.sub(r"(?<![A-Z0-9])[A-Z]{5}\d(\d{3}[A-Z])(?![A-Z0-9])", r"******\1", redacted)
    # 4. DOB dates (YYYY-MM-DD, YYYY/MM/DD, DD/MM/YYYY, DD-MM-YYYY)
    redacted = re.sub(r"\b\d{4}[-/]\d{1,2}[-/](\d{1,2})\b", r"****-**-\1", redacted)
    redacted = re.sub(r"\b(\d{1,2})[-/]\d{1,2}[-/]\d{4}\b", r"\1-**-****", redacted)
    # 5. Standalone 10-digit Indian mobile phone numbers (starting 6-9)
    redacted = re.sub(r"(?<![\d.])[6-9]\d{5}(\d{4})(?!\d)", r"******\1", redacted)
    # 6. IPv4 addresses (including /24 subnets like 198.51.100.0/24 -> 198.51.*.*/24)
    redacted = re.sub(r"\b(\d{1,3})\.(\d{1,3})\.\d{1,3}\.\d{1,3}\b", r"\1.\2.*.*", redacted)
    return redacted


def _redact_ocr_text(text: str) -> str:
    """Backward-compatible wrapper around redact_pii_text."""
    return redact_pii_text(text)


def _mask_details_value(key: str, val: Any) -> Any:
    """Recursively mask PII keys and redact free-text PII inside SignalResult.details."""
    if val is None:
        return None
    kl = key.lower()
    if kl in ("extracted_id_number", "id_number"):
        return mask_id_number(str(val)) if val else val
    if kl in ("extracted_dob", "dob"):
        return mask_dob(str(val)) if val else val
    if kl == "ocr_text":
        return redact_pii_text(str(val)) if val else val
    if kl in ("ip", "ip_address"):
        if isinstance(val, list):
            return [mask_ip(str(item)) for item in val]
        return mask_ip(str(val)) if val else val
    if kl == "ip_subnet":
        if isinstance(val, list):
            return [redact_pii_text(str(item)) for item in val]
        return redact_pii_text(str(val))
    if kl == "phone":
        if isinstance(val, list):
            return [
                str(item) if str(item).startswith("ph_") else mask_phone(str(item))
                for item in val
            ]
        s = str(val)
        return s if s.startswith("ph_") else mask_phone(s)
    if kl in ("applicant_name", "name"):
        return mask_name(str(val)) if val else val
    if kl == "email":
        return mask_email(str(val)) if val else val
    if kl == "discrepancies":
        if isinstance(val, list):
            return [redact_pii_text(str(item)) for item in val]
        return redact_pii_text(str(val))
    if isinstance(val, dict):
        return {k: _mask_details_value(k, v) for k, v in val.items()}
    if isinstance(val, list):
        return [redact_pii_text(item) if isinstance(item, str) else item for item in val]
    if isinstance(val, str):
        return redact_pii_text(val)
    return val


def mask_signal_result(sig: SignalResult, *, reveal_pii: bool = False) -> SignalResult:
    """Return a copy of SignalResult with raw PII in details and reasons masked by default."""
    if reveal_pii:
        return sig
    masked_reasons = [redact_pii_text(r) for r in sig.reasons]
    masked_details = {k: _mask_details_value(k, v) for k, v in sig.details.items()}
    if masked_reasons == sig.reasons and masked_details == sig.details:
        return sig
    return sig.model_copy(update={"reasons": masked_reasons, "details": masked_details})


def mask_decision(decision: Decision, *, reveal_pii: bool = False) -> Decision:
    """Return a Decision with PII redacted from rationale and narrative unless reveal_pii=True."""
    if reveal_pii:
        return decision
    new_rationale = redact_pii_text(decision.rationale)
    new_narrative = redact_pii_text(decision.llm_narrative) if decision.llm_narrative else None
    if new_rationale == decision.rationale and new_narrative == decision.llm_narrative:
        return decision
    return decision.model_copy(
        update={"rationale": new_rationale, "llm_narrative": new_narrative}
    )


def mask_feature_vector(fv: FeatureVector, *, reveal_pii: bool = False) -> FeatureVector:
    """Return a FeatureVector with embedded raw_signals masked unless reveal_pii=True."""
    if reveal_pii:
        return fv
    masked_raw = [mask_signal_result(s, reveal_pii=False) for s in fv.raw_signals]
    return fv.model_copy(update={"raw_signals": masked_raw})


def mask_session_response(
    resp: SessionSubmitResponse,
    *,
    reveal_pii: bool = False,
    user_role: Optional[str] = None,
) -> SessionSubmitResponse:
    """Return a SessionSubmitResponse with signals, feature_vector, discrepancies, and rationale masked."""
    allow_reveal = is_pii_reveal_authorized(reveal_pii, user_role=user_role)
    if allow_reveal:
        return resp
    return resp.model_copy(
        update={
            "decision": mask_decision(resp.decision, reveal_pii=False),
            "feature_vector": mask_feature_vector(resp.feature_vector, reveal_pii=False),
            "signal_results": [mask_signal_result(s, reveal_pii=False) for s in resp.signal_results],
            "discrepancies": [redact_pii_text(str(d)) for d in resp.discrepancies],
        }
    )


def mask_case_payload(
    case: Case,
    *,
    reveal_pii: bool = False,
    raw_application: Optional[dict[str, Any]] = None,
    user_role: Optional[str] = None,
) -> Case:
    """Return a Case with PII deterministically masked unless authorized reveal_pii=True."""
    allow_reveal = is_pii_reveal_authorized(reveal_pii, user_role=user_role)

    masked_applicant = dict(case.applicant_masked or {})
    if allow_reveal and raw_application:
        masked_applicant["name"] = raw_application.get("applicant_name", masked_applicant.get("name", "***"))
        masked_applicant["dob"] = raw_application.get("dob", masked_applicant.get("dob", "****-**-**"))
        masked_applicant["ip_address"] = raw_application.get(
            "ip_address", masked_applicant.get("ip_address", "***.***.***.***")
        )
        raw_ref = json.dumps(
            {
                "applicant_name": raw_application.get("applicant_name"),
                "dob": raw_application.get("dob"),
                "id_type": raw_application.get("id_type"),
                "id_number_masked": raw_application.get("id_number_masked"),
                "ip_address": raw_application.get("ip_address"),
                "device_hash": raw_application.get("device_hash"),
            },
            sort_keys=True,
        )
    else:
        if "name" in masked_applicant:
            masked_applicant["name"] = mask_name(str(masked_applicant["name"]))
        if "dob" in masked_applicant:
            masked_applicant["dob"] = mask_dob(str(masked_applicant["dob"]))
        if "id_number" in masked_applicant:
            masked_applicant["id_number"] = mask_id_number(str(masked_applicant["id_number"]))
        if "phone" in masked_applicant:
            masked_applicant["phone"] = mask_phone(str(masked_applicant["phone"]))
        if "ip_address" in masked_applicant:
            masked_applicant["ip_address"] = mask_ip(str(masked_applicant["ip_address"]))
        if "email" in masked_applicant and masked_applicant["email"]:
            masked_applicant["email"] = mask_email(str(masked_applicant["email"]))
        raw_ref = None

    # Scrub any unexpected raw PII keys from form_data when masked
    clean_form = dict(case.form_data or {})
    if not allow_reveal:
        for k in ("applicant_name", "name", "dob", "id_number", "phone", "email", "address", "ip_address"):
            if k in clean_form:
                if k in ("applicant_name", "name"):
                    clean_form[k] = mask_name(str(clean_form[k]))
                elif k == "dob":
                    clean_form[k] = mask_dob(str(clean_form[k]))
                elif k == "id_number":
                    clean_form[k] = mask_id_number(str(clean_form[k]))
                elif k == "phone":
                    clean_form[k] = mask_phone(str(clean_form[k]))
                elif k == "email":
                    clean_form[k] = mask_email(str(clean_form[k]))
                elif k == "ip_address":
                    clean_form[k] = mask_ip(str(clean_form[k]))
                else:
                    clean_form[k] = "***"

    # Mask discrepancies and decision rationale when not authorized to reveal PII
    clean_discrepancies = (
        list(case.discrepancies)
        if allow_reveal
        else [redact_pii_text(str(d)) for d in case.discrepancies]
    )
    clean_decision = mask_decision(case.decision, reveal_pii=allow_reveal)

    # Mask any embedded signal_results in artifacts if present
    clean_artifacts = dict(case.artifacts or {})
    if not allow_reveal and isinstance(clean_artifacts.get("signal_results"), list):
        masked_sigs = []
        for item in clean_artifacts["signal_results"]:
            if isinstance(item, dict):
                try:
                    sig_obj = SignalResult.model_validate(item)
                    masked_sigs.append(mask_signal_result(sig_obj, reveal_pii=False).model_dump(mode="json"))
                except Exception:  # noqa: BLE001
                    masked_sigs.append(item)
            else:
                masked_sigs.append(item)
        clean_artifacts["signal_results"] = masked_sigs

    return case.model_copy(
        update={
            "applicant_masked": masked_applicant,
            "applicant_raw_ref": raw_ref,
            "form_data": clean_form,
            "discrepancies": clean_discrepancies,
            "decision": clean_decision,
            "artifacts": clean_artifacts,
        }
    )


def _mask_log_value(val: Any) -> Any:
    if isinstance(val, dict):
        return mask_log_payload(val)
    if isinstance(val, list):
        return [_mask_log_value(item) for item in val]
    if isinstance(val, str):
        return redact_pii_text(val)
    return val


def mask_log_payload(data: dict[str, Any]) -> dict[str, Any]:
    """Return a copy of a structured log dict with PII fields masked or omitted."""
    out: dict[str, Any] = {}
    for k, v in data.items():
        kl = k.lower()
        if kl in ("applicant_name", "name"):
            out[k] = mask_name(str(v))
        elif kl in ("id_number", "extracted_id_number"):
            out[k] = mask_id_number(str(v))
        elif kl == "phone":
            out[k] = mask_phone(str(v))
        elif kl in ("ip_address", "ip"):
            out[k] = mask_ip(str(v))
        elif kl in ("dob", "extracted_dob"):
            out[k] = mask_dob(str(v))
        elif kl == "email":
            out[k] = mask_email(str(v))
        elif kl in ("selfie_b64", "id_image_b64", "video_frames_b64"):
            out[k] = "<redacted_media>"
        elif kl in _SENSITIVE_LOG_KEYS:
            out[k] = "***"
        else:
            out[k] = _mask_log_value(v)
    return out
