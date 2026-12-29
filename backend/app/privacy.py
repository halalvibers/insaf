from __future__ import annotations

import re
from typing import Any

from .schemas import PartySubmission

CASE_ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{3,63}$")
EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
PHONE_RE = re.compile(r"(?:\+?\d[\d\s\-()]{6,}\d)")
POLICY_RE = re.compile(r"\b(?:POL|INS|POLICY)[-\s:#]*[A-Za-z0-9-]{4,}\b", re.IGNORECASE)
PLATE_RE = re.compile(r"\b(?:[A-Z]{1,3}[-\s]?\d{2,6}|\d{2,6}[-\s]?[A-Z]{1,3})\b")


def sanitize_case_id(case_id: str) -> str:
    cleaned = (case_id or "").strip()
    if not CASE_ID_RE.match(cleaned):
        raise ValueError("Invalid case_id. Use 4-64 alphanumeric, '-' or '_' characters.")
    return cleaned


def redact_text(text: str) -> tuple[str, int]:
    """Redact emails, phone numbers, and obvious policy tokens before LLM calls."""
    if not text:
        return "", 0

    redactions = 0

    def _sub(pattern: re.Pattern[str], label: str, value: str) -> str:
        nonlocal redactions
        value, count = pattern.subn(label, value)
        redactions += count
        return value

    out = _sub(EMAIL_RE, "[REDACTED_EMAIL]", text)
    out = _sub(PHONE_RE, "[REDACTED_PHONE]", out)
    out = _sub(POLICY_RE, "[REDACTED_POLICY]", out)
    return out, redactions


def redact_party_for_llm(party: PartySubmission | None) -> tuple[dict[str, Any] | None, int]:
    """Return a PII-minimized dict safe to send to an external LLM API."""
    if party is None:
        return None, 0

    statement_clean, count = redact_text(party.statement)
    location_clean, loc_count = redact_text(party.location_text or "")
    count += loc_count

    if party.phone:
        count += 1
    if party.email:
        count += 1
    if party.policy_number:
        count += 1
    if party.plate_number:
        count += 1

    safe_payload = {
        "role": party.role,
        "language": party.language,
        "has_name": bool(party.full_name.strip()),
        "has_phone": bool(party.phone and party.phone.strip()),
        "has_email": bool(party.email and party.email.strip()),
        "has_plate": bool(party.plate_number and party.plate_number.strip()),
        "has_insurer": bool(party.insurer_name and party.insurer_name.strip()),
        "has_policy_number": bool(party.policy_number and party.policy_number.strip()),
        "location_redacted": location_clean,
        "statement_redacted": statement_clean,
        "evidence_count": party.evidence_count,
    }
    return safe_payload, count