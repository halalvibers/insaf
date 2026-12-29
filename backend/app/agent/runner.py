from __future__ import annotations

import time
from typing import Any

from ..privacy import redact_party_for_llm
from ..schemas import CaseRecord, TraceStep
from .llm_client import analyze_with_llm
from .tools import audit_completeness, heuristic_contradictions, route_case


async def run_case_agent(record: CaseRecord) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    trace: list[TraceStep] = []

    # Step 1: Privacy & PII redaction
    t0 = time.perf_counter()
    red_a, count_a = redact_party_for_llm(record.driver_a)
    red_b, count_b = redact_party_for_llm(record.driver_b)
    trace.append(
        TraceStep(
            step="pii_redaction",
            status="ok",
            detail=f"Redacted {count_a + count_b} sensitive fields before model call.",
            duration_ms=int((time.perf_counter() - t0) * 1000),
        )
    )

    # Step 2: Completeness Audit
    t0 = time.perf_counter()
    completeness = audit_completeness(record)
    trace.append(
        TraceStep(
            step="completeness_auditor",
            status="ok" if (completeness["driver_a_complete"] and completeness["driver_b_complete"]) else "warning",
            detail=(
                f"Missing A: {completeness['missing_driver_a'] or 'none'}; "
                f"Missing B: {completeness['missing_driver_b'] or 'none'}"
            ),
            duration_ms=int((time.perf_counter() - t0) * 1000),
        )
    )

    # Step 3: Contradiction & LLM/Fallback Reasoning
    t0 = time.perf_counter()
    heur_conflicts, heur_agreements, heur_split = heuristic_contradictions(record)
    llm_result, mode = await analyze_with_llm(
        {
            "case_id": record.case_id,
            "driver_a": red_a,
            "driver_b": red_b,
            "completeness": completeness,
            "heuristic_contradictions": heur_conflicts,
        }
    )

    if llm_result:
        split_raw = llm_result.get("preliminary_split") or heur_split
        a_pct = int(split_raw.get("driver_a_pct", 50))
        b_pct = int(split_raw.get("driver_b_pct", 100 - a_pct))
        if a_pct + b_pct != 100:
            a_pct = max(0, min(100, a_pct))
            b_pct = 100 - a_pct
        contradictions = list(dict.fromkeys(heur_conflicts + (llm_result.get("contradictions") or [])))
        agreements = list(dict.fromkeys(heur_agreements + (llm_result.get("agreements") or [])))
        confidence = str(llm_result.get("confidence", "medium"))
        summary_en = str(llm_result.get("summary_en") or "Preliminary multi-party review completed.")
        summary_ar = str(llm_result.get("summary_ar") or "تم إكمال المراجعة الأولية متعددة الأطراف.")
        rationale = str(llm_result.get("rationale") or "Generated from redacted statements and completeness audit.")
        llm_route = llm_result.get("recommended_route")
        step_status = "ok"
    else:
        a_pct = heur_split["driver_a_pct"]
        b_pct = heur_split["driver_b_pct"]
        contradictions = heur_conflicts
        agreements = heur_agreements
        confidence = "low" if record.driver_b is None else "medium"
        if record.driver_b is None:
            summary_en = "Awaiting Driver B statement for full comparison."
            summary_ar = "بانتظار إفادة السائق الثاني لإجراء المقارنة الكاملة."
        else:
            summary_en = (
                "Built-in rules review completed. Live AI analysis is temporarily unavailable, "
                "so this assessment uses INSAF's deterministic checks."
            )
            summary_ar = "تمت المراجعة الاحتياطية المحلية (بدون مفتاح نموذج أو حد استخدام)."
        rationale = "Deterministic fallback tool used to preserve reliability."
        llm_route = None
        step_status = "fallback"

    trace.append(
        TraceStep(
            step="contradiction_extractor",
            status=step_status,
            detail=f"Mode={mode}; contradictions={len(contradictions)}; agreements={len(agreements)}",
            duration_ms=int((time.perf_counter() - t0) * 1000),
        )
    )

    # Step 4: Escalation Router
    t0 = time.perf_counter()
    route = route_case(record, contradictions, llm_route)

    # A declined decision always means police and court, whatever the AI suggested.
    decisions = [
        getattr(record, "driver_a_decision", None),
        getattr(record, "driver_b_decision", None),
    ]
    if "decline" in decisions:
        route = "disputed_police_handoff"

    trace.append(
        TraceStep(
            step="escalation_router",
            status="ok",
            detail=f"Recommended route: {route}",
            duration_ms=int((time.perf_counter() - t0) * 1000),
        )
    )

    analysis = {
        "case_id": record.case_id,
        "mode": mode,
        "non_binding": True,
        "preliminary_split": {"driver_a_pct": a_pct, "driver_b_pct": b_pct},
        "confidence": confidence,
        "completeness": completeness,
        "contradictions": contradictions,
        "agreements": agreements,
        "summary_en": summary_en,
        "summary_ar": summary_ar,
        "rationale": rationale,
        "recommended_route": route,
    }
    return analysis, [step.model_dump() for step in trace]