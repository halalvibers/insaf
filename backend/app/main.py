from __future__ import annotations

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .agent.runner import run_case_agent
from .config import settings
from .privacy import sanitize_case_id
from .schemas import DecisionPayload, PartySubmission
from .store import CaseStore

app = FastAPI(title="INSAF Agent API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.allowed_origins),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

store = CaseStore(settings.data_dir)


@app.get("/api/health")
def health() -> dict:
    return {
        "status": "ok",
        "provider": settings.llm_provider,
        "model": settings.llm_model,
        "llm_configured": bool(settings.llm_api_key),
    }


@app.get("/api/cases/{case_id}")
def get_case(case_id: str) -> dict:
    try:
        safe_id = sanitize_case_id(case_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    record = store.get_or_create(safe_id)
    return record.model_dump()


@app.post("/api/cases/{case_id}/parties")
async def submit_party(case_id: str, party: PartySubmission) -> dict:
    try:
        safe_id = sanitize_case_id(case_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    record = store.get_or_create(safe_id)
    if party.role == "driver_a":
        record.driver_a = party
    else:
        record.driver_b = party

    if record.driver_a and record.driver_b and record.status == "awaiting_driver_b":
        record.status = "ready_for_analysis"

    analysis, trace = await run_case_agent(record)
    record.last_analysis = analysis
    record.trace_log = trace
    record.status = analysis["recommended_route"] if analysis["recommended_route"] in {
        "awaiting_driver_b",
        "ready_for_agreement",
        "agreed_insurer_prep",
        "disputed_police_handoff",
    } else "ready_for_analysis"

    store.save(record)
    return record.model_dump()


@app.post("/api/cases/{case_id}/analyze")
async def analyze_case(case_id: str) -> dict:
    try:
        safe_id = sanitize_case_id(case_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    record = store.get_or_create(safe_id)
    analysis, trace = await run_case_agent(record)
    record.last_analysis = analysis
    record.trace_log = trace
    if analysis["recommended_route"] in {
        "awaiting_driver_b",
        "ready_for_agreement",
        "agreed_insurer_prep",
        "disputed_police_handoff",
    }:
        record.status = analysis["recommended_route"]
    store.save(record)
    return {"case": record.model_dump(), "analysis": analysis, "trace": trace}


@app.post("/api/cases/{case_id}/decision")
async def submit_decision(case_id: str, payload: DecisionPayload) -> dict:
    try:
        safe_id = sanitize_case_id(case_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    record = store.get_or_create(safe_id)
    if payload.role == "driver_a":
        record.driver_a_decision = payload.decision
    else:
        record.driver_b_decision = payload.decision

    if record.driver_a_decision == "decline" or record.driver_b_decision == "decline":
        record.status = "disputed_police_handoff"
    elif record.driver_a_decision == "approve" and record.driver_b_decision == "approve":
        record.status = "agreed_insurer_prep"

    analysis, trace = await run_case_agent(record)
    record.last_analysis = analysis
    record.trace_log = trace
    store.save(record)
    return record.model_dump()
from pathlib import Path

from fastapi import HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

SITE_DIR = Path(__file__).resolve().parents[2]

for _folder in ("js", "css", "images"):
    if (SITE_DIR / _folder).is_dir():
        app.mount(f"/{_folder}", StaticFiles(directory=SITE_DIR / _folder), name=_folder)


@app.get("/", include_in_schema=False)
def site_home():
    return FileResponse(SITE_DIR / "index.html")


@app.get("/{page}.html", include_in_schema=False)
def site_page(page: str):
    path = (SITE_DIR / f"{page}.html").resolve()
    if path.parent != SITE_DIR or not path.is_file():
        raise HTTPException(status_code=404, detail="Page not found")
    return FileResponse(path)
@app.get("/health", include_in_schema=False)
def health():
    return {"status": "ok"}