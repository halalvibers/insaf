from __future__ import annotations

import asyncio
import json
import re
import time
from typing import Any

import httpx

from ..config import settings
from .prompts import SYSTEM_PROMPT, build_user_prompt

RETRYABLE_STATUS = {500, 502, 503, 504}
MAX_ATTEMPTS = 2
QUOTA_COOLDOWN_SECONDS = 15 * 60

# While this time is in the future, the LLM is skipped and the fallback is used.
_quota_blocked_until = 0.0


def _extract_json(text: str) -> dict[str, Any] | None:
    cleaned = text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        parsed = json.loads(cleaned)
        return parsed if isinstance(parsed, dict) else None
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", cleaned, re.DOTALL)
        if not match:
            return None
        try:
            parsed = json.loads(match.group(0))
            return parsed if isinstance(parsed, dict) else None
        except json.JSONDecodeError:
            return None


async def analyze_with_llm(redacted_case: dict[str, Any]) -> tuple[dict[str, Any] | None, str]:
    """Returns (parsed_json_or_none, mode) where mode is 'llm' or 'fallback'."""
    global _quota_blocked_until

    if not settings.llm_api_key:
        return None, "fallback"

    if settings.llm_provider != "gemini":
        return None, "fallback"

    if time.monotonic() < _quota_blocked_until:
        return None, "fallback"

    model = settings.llm_model.strip()
    if model.startswith("models/"):
        model = model.removeprefix("models/")

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": settings.llm_api_key,
    }
    body = {
        "system_instruction": {"parts": [{"text": SYSTEM_PROMPT}]},
        "contents": [{"parts": [{"text": build_user_prompt(redacted_case)}]}],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json",
        },
    }

    try:
        data = None
        async with httpx.AsyncClient(timeout=60.0) as client:
            for attempt in range(1, MAX_ATTEMPTS + 1):
                resp = await client.post(url, headers=headers, json=body)

                if resp.status_code == 429:
                    _quota_blocked_until = time.monotonic() + QUOTA_COOLDOWN_SECONDS
                    print(
                        f"[INSAF LLM QUOTA] model={model} status=429 "
                        f"cooldown={QUOTA_COOLDOWN_SECONDS}s - using fallback"
                    )
                    return None, "fallback"

                if resp.status_code in RETRYABLE_STATUS and attempt < MAX_ATTEMPTS:
                    await asyncio.sleep(2 * attempt)
                    continue

                resp.raise_for_status()
                data = resp.json()
                break

        if data is None:
            return None, "fallback"

        candidates = data.get("candidates") or []
        if not candidates:
            print(f"[INSAF LLM FALLBACK] model={model} reason=empty_candidates")
            return None, "fallback"

        parts = ((candidates[0].get("content") or {}).get("parts")) or []
        text = "".join(p.get("text", "") for p in parts if isinstance(p, dict))
        parsed = _extract_json(text)
        if parsed is None:
            print(f"[INSAF LLM FALLBACK] model={model} reason=invalid_json")
            return None, "fallback"
        return parsed, "llm"
    except httpx.HTTPStatusError as exc:
        body_snippet = (exc.response.text or "")[:300].replace("\n", " ")
        print(
            f"[INSAF LLM FALLBACK] provider={settings.llm_provider} "
            f"model={model} status={exc.response.status_code} detail={body_snippet}"
        )
        return None, "fallback"
    except Exception as exc:
        print(
            f"[INSAF LLM FALLBACK] provider={settings.llm_provider} "
            f"model={model} error={type(exc).__name__}: {exc}"
        )
        return None, "fallback"