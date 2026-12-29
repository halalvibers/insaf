from __future__ import annotations

from datetime import datetime, timezone
from typing import Literal, Optional

from pydantic import BaseModel, Field


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class PartySubmission(BaseModel):
    role: Literal["driver_a", "driver_b"]
    full_name: str = Field(..., min_length=1, max_length=120)
    phone: Optional[str] = Field(default=None, max_length=40)
    email: Optional[str] = Field(default=None, max_length=120)
    plate_number: Optional[str] = Field(default=None, max_length=40)
    insurer_name: Optional[str] = Field(default=None, max_length=120)
    policy_number: Optional[str] = Field(default=None, max_length=80)
    language: Literal["en", "ar"] = "en"
    location_text: Optional[str] = Field(default=None, max_length=200)
    statement: str = Field(default="", max_length=4000)
    evidence_count: int = Field(default=0, ge=0, le=50)
    submitted_at: str = Field(default_factory=utc_now_iso)


class CaseRecord(BaseModel):
    case_id: str = Field(..., min_length=4, max_length=64)
    created_at: str = Field(default_factory=utc_now_iso)
    updated_at: str = Field(default_factory=utc_now_iso)
    driver_a: Optional[PartySubmission] = None
    driver_b: Optional[PartySubmission] = None
    status: Literal[
        "awaiting_driver_b",
        "ready_for_analysis",
        "ready_for_agreement",
        "agreed_insurer_prep",
        "disputed_police_handoff",
    ] = "awaiting_driver_b"
    driver_a_decision: Optional[Literal["approve", "decline"]] = None
    driver_b_decision: Optional[Literal["approve", "decline"]] = None
    last_analysis: Optional[dict] = None
    trace_log: list[dict] = Field(default_factory=list)


class TraceStep(BaseModel):
    step: str
    status: Literal["ok", "warning", "fallback"]
    detail: str
    duration_ms: int = 0
    timestamp: str = Field(default_factory=utc_now_iso)


class DecisionPayload(BaseModel):
    role: Literal["driver_a", "driver_b"]
    decision: Literal["approve", "decline"]
    note: Optional[str] = Field(default=None, max_length=500)