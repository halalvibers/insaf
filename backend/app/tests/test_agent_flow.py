from __future__ import annotations

import asyncio
from pathlib import Path

from backend.app.agent.runner import run_case_agent
from backend.app.privacy import redact_text
from backend.app.schemas import CaseRecord, PartySubmission
from backend.app.store import CaseStore


def test_redaction() -> None:
    redacted, count = redact_text("Call +250788000111 or email a@b.com policy POL-9988")
    assert "[REDACTED_PHONE]" in redacted
    assert "[REDACTED_EMAIL]" in redacted
    assert "[REDACTED_POLICY]" in redacted
    assert count >= 3


def test_agent_states(tmp_path: Path) -> None:
    store = CaseStore(tmp_path)
    record = store.get_or_create("INSAF-TEST-001")

    record.driver_a = PartySubmission(
        role="driver_a",
        full_name="Driver A",
        phone="+971500000001",
        plate_number="DXB-101",
        insurer_name="TestInsure",
        statement="I had a green light going straight.",
        evidence_count=2,
    )
    analysis_one, trace_one = asyncio.run(run_case_agent(record))
    assert analysis_one["recommended_route"] == "awaiting_driver_b"
    assert len(trace_one) == 4

    record.driver_b = PartySubmission(
        role="driver_b",
        full_name="Driver B",
        phone="+971500000002",
        plate_number="DXB-202",
        insurer_name="OtherInsure",
        statement="I had a green light and the other car was stationary.",
        evidence_count=1,
    )
    record.driver_b_decision = "decline"
    analysis_two, _ = asyncio.run(run_case_agent(record))
    assert analysis_two["recommended_route"] == "disputed_police_handoff"
    assert analysis_two["non_binding"] is True

    store.save(record)
    reloaded = store.load("INSAF-TEST-001")
    assert reloaded is not None
    assert reloaded.driver_b_decision == "decline"


if __name__ == "__main__":
    test_redaction()
    from tempfile import TemporaryDirectory

    with TemporaryDirectory() as tmp:
        test_agent_states(Path(tmp))
    print("OK: Phase 1 & 2 agent tests passed.")