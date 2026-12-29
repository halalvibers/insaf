from __future__ import annotations

import json
import os
from pathlib import Path

from .privacy import sanitize_case_id
from .schemas import CaseRecord, utc_now_iso

DEFAULT_DATA_DIR = Path(os.getenv("INSAF_DATA_DIR", "backend/data"))


class CaseStore:
    def __init__(self, data_dir: Path | str = DEFAULT_DATA_DIR) -> None:
        self.data_dir = Path(data_dir)
        self.data_dir.mkdir(parents=True, exist_ok=True)

    def _path(self, case_id: str) -> Path:
        safe_id = sanitize_case_id(case_id)
        return self.data_dir / f"{safe_id}.json"

    def load(self, case_id: str) -> CaseRecord | None:
        path = self._path(case_id)
        if not path.exists():
            return None
        data = json.loads(path.read_text(encoding="utf-8"))
        return CaseRecord.model_validate(data)

    def get_or_create(self, case_id: str) -> CaseRecord:
        existing = self.load(case_id)
        if existing is not None:
            return existing
        record = CaseRecord(case_id=sanitize_case_id(case_id))
        self.save(record)
        return record

    def save(self, record: CaseRecord) -> CaseRecord:
        record.updated_at = utc_now_iso()
        path = self._path(record.case_id)
        tmp_path = path.with_suffix(".tmp")
        tmp_path.write_text(
            record.model_dump_json(indent=2),
            encoding="utf-8",
        )
        tmp_path.replace(path)
        return record