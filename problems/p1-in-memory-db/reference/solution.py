"""Reference solution: In-Memory Database (Levels 1-4).

Design notes
------------
* Records live in ``dict[key, dict[field, _Entry]]``. Each entry carries its value
  plus an optional absolute expiry time, so TTL support (Level 3) is a property of
  the entry instead of a parallel data structure that must be kept in sync.
* Untimed (Levels 1-2) and timed (Levels 3-4) methods share one set of private
  helpers that take ``timestamp: int | None``; ``None`` means "ignore time".
  Each new level therefore adds thin public wrappers, not new logic.
* Expired entries are filtered out lazily when read; no background clean-up.
* A backup (Level 4) stores every live field's *remaining* TTL. Operation
  timestamps strictly increase, so backups are appended in time order and
  ``bisect`` finds the latest backup at or before a given time in O(log B).
"""

from __future__ import annotations

import bisect
from dataclasses import dataclass


@dataclass(frozen=True)
class _Entry:
    """A stored value and its optional absolute expiry time (exclusive)."""

    value: str
    expires_at: int | None = None

    def is_alive(self, timestamp: int | None) -> bool:
        """Visible at ``timestamp``? A ``None`` timestamp ignores expiry."""
        return timestamp is None or self.expires_at is None or timestamp < self.expires_at

    def remaining_ttl(self, timestamp: int) -> int | None:
        return None if self.expires_at is None else self.expires_at - timestamp


# key -> field -> (value, remaining_ttl or None)
_Snapshot = dict[str, dict[str, tuple[str, int | None]]]


class InMemoryDB:
    """A record-oriented in-memory database: key -> {field -> value}."""

    def __init__(self) -> None:
        self._records: dict[str, dict[str, _Entry]] = {}
        self._backup_times: list[int] = []
        self._backups: list[_Snapshot] = []

    # ------------------------------------------------------------------ Level 1
    def set(self, key: str, field: str, value: str) -> None:
        self._write(key, field, _Entry(value))

    def get(self, key: str, field: str) -> str | None:
        return self._read(key, field, timestamp=None)

    def delete(self, key: str, field: str) -> bool:
        return self._remove(key, field, timestamp=None)

    # ------------------------------------------------------------------ Level 2
    def scan(self, key: str) -> list[str]:
        return self._scan(key, prefix="", timestamp=None)

    def scan_by_prefix(self, key: str, prefix: str) -> list[str]:
        return self._scan(key, prefix, timestamp=None)

    # ------------------------------------------------------------------ Level 3
    def set_at(self, key: str, field: str, value: str, timestamp: int) -> None:
        self._write(key, field, _Entry(value))

    def set_at_with_ttl(
        self, key: str, field: str, value: str, timestamp: int, ttl: int
    ) -> None:
        self._write(key, field, _Entry(value, expires_at=timestamp + ttl))

    def get_at(self, key: str, field: str, timestamp: int) -> str | None:
        return self._read(key, field, timestamp)

    def delete_at(self, key: str, field: str, timestamp: int) -> bool:
        return self._remove(key, field, timestamp)

    def scan_at(self, key: str, timestamp: int) -> list[str]:
        return self._scan(key, prefix="", timestamp=timestamp)

    def scan_by_prefix_at(self, key: str, prefix: str, timestamp: int) -> list[str]:
        return self._scan(key, prefix, timestamp)

    # ------------------------------------------------------------------ Level 4
    def backup(self, timestamp: int) -> int:
        snapshot: _Snapshot = {}
        for key, fields in self._records.items():
            live = {
                name: (entry.value, entry.remaining_ttl(timestamp))
                for name, entry in fields.items()
                if entry.is_alive(timestamp)
            }
            if live:
                snapshot[key] = live
        self._backup_times.append(timestamp)
        self._backups.append(snapshot)
        return len(snapshot)

    def restore(self, timestamp: int, timestamp_to_restore: int) -> None:
        index = bisect.bisect_right(self._backup_times, timestamp_to_restore) - 1
        if index < 0:
            raise ValueError(f"no backup exists at or before {timestamp_to_restore}")
        # Build fresh entries so later writes never mutate the stored snapshot.
        self._records = {
            key: {
                name: _Entry(value, None if ttl is None else timestamp + ttl)
                for name, (value, ttl) in fields.items()
            }
            for key, fields in self._backups[index].items()
        }

    # ----------------------------------------------------------------- helpers
    def _write(self, key: str, field: str, entry: _Entry) -> None:
        self._records.setdefault(key, {})[field] = entry

    def _read(self, key: str, field: str, timestamp: int | None) -> str | None:
        entry = self._records.get(key, {}).get(field)
        if entry is None or not entry.is_alive(timestamp):
            return None
        return entry.value

    def _remove(self, key: str, field: str, timestamp: int | None) -> bool:
        fields = self._records.get(key)
        if fields is None or field not in fields:
            return False
        alive = fields.pop(field).is_alive(timestamp)  # expired entries are dropped too
        if not fields:
            del self._records[key]
        return alive

    def _scan(self, key: str, prefix: str, timestamp: int | None) -> list[str]:
        fields = self._records.get(key, {})
        return [
            f"{name}({entry.value})"
            for name, entry in sorted(fields.items())
            if name.startswith(prefix) and entry.is_alive(timestamp)
        ]
