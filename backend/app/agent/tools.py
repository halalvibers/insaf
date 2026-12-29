from __future__ import annotations

from typing import Any

from ..schemas import CaseRecord, PartySubmission


def audit_completeness(record: CaseRecord) -> dict[str, Any]:
    missing_a: list[str] = []
    missing_b: list[str] = []

    def _check(party: PartySubmission | None, target: list[str]) -> None:
        if party is None:
            target.append("party_submission_missing")
            return
        if not party.statement.strip():
            target.append("statement")
        if not (party.plate_number or "").strip():
            target.append("plate_number")
        if not (party.insurer_name or "").strip():
            target.append("insurer_name")
        if party.evidence_count <= 0:
            target.append("evidence_photos")

    _check(record.driver_a, missing_a)
    _check(record.driver_b, missing_b)

    return {
        "driver_a_complete": len(missing_a) == 0,
        "driver_b_complete": len(missing_b) == 0,
        "missing_driver_a": missing_a,
        "missing_driver_b": missing_b,
    }


def heuristic_contradictions(record: CaseRecord) -> tuple[list[str], list[str], dict[str, int]]:
    contradictions: list[str] = []
    agreements: list[str] = []
    split = {"driver_a_pct": 50, "driver_b_pct": 50}

    a = record.driver_a
    b = record.driver_b
    if not a or not b:
        return contradictions, agreements, split

    text_a = (a.statement or "").lower()
    text_b = (b.statement or "").lower()

    if ("green" in text_a and "red" in text_b) or ("red" in text_a and "green" in text_b):
        contradictions.append("Conflicting traffic-signal claims between Driver A and Driver B.")

    if ("stopped" in text_a and "stopped" in text_b) or ("stationary" in text_a and "stationary" in text_b):
        contradictions.append("Both drivers claim they were stationary at impact.")

    if "rear" in text_b and "rear" not in text_a:
        split = {"driver_a_pct": 35, "driver_b_pct": 65}
    elif "rear" in text_a and "rear" not in text_b:
        split = {"driver_a_pct": 65, "driver_b_pct": 35}

    if (a.location_text or "").strip() and (b.location_text or "").strip():
        if a.location_text.strip().lower() == b.location_text.strip().lower():
            agreements.append("Both parties reported the same incident location.")
        else:
            contradictions.append("Location descriptions differ between Driver A and Driver B.")

    return contradictions, agreements, split


def route_case(
    record: CaseRecord,
    contradictions: list[str],
    llm_route: str | None = None,
) -> str:
    if record.driver_a_decision == "decline" or record.driver_b_decision == "decline":
        return "disputed_police_handoff"
    if record.driver_a_decision == "approve" and record.driver_b_decision == "approve":
        return "insurer_coordination_prep"
    if record.driver_b is None:
        return "awaiting_driver_b"
    if len(contradictions) >= 2:
        return "disputed_police_handoff"
    if llm_route in {
        "awaiting_driver_b",
        "ready_for_agreement",
        "disputed_police_handoff",
        "insurer_coordination_prep",
    }:
        return llm_route
    return "ready_for_agreement"