from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parents[1]
load_dotenv(BACKEND_DIR / ".env")


@dataclass(frozen=True)
class Settings:
    env: str
    llm_provider: str
    llm_api_key: str
    llm_model: str
    allowed_origins: tuple[str, ...]
    data_dir: Path


def _load_settings() -> Settings:
    raw_origins = os.getenv(
        "INSAF_ALLOWED_ORIGINS",
        "http://127.0.0.1:5500,http://localhost:5500,http://127.0.0.1:8000",
    )
    origins = tuple(o.strip() for o in raw_origins.split(",") if o.strip())
    raw_data_dir = Path(os.getenv("INSAF_DATA_DIR", "backend/data"))
    data_dir = raw_data_dir if raw_data_dir.is_absolute() else (BACKEND_DIR.parent / raw_data_dir)

    return Settings(
        env=os.getenv("INSAF_ENV", "development").strip(),
        llm_provider=os.getenv("INSAF_LLM_PROVIDER", "gemini").strip().lower(),
        llm_api_key=os.getenv("INSAF_LLM_API_KEY", "").strip(),
        llm_model=os.getenv("INSAF_LLM_MODEL", "gemini-2.5-flash").strip(),
        allowed_origins=origins,
        data_dir=data_dir,
    )


settings = _load_settings()