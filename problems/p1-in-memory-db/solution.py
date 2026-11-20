"""In-Memory Database -- this is the file you edit.

Implement the methods level by level (see README.md). Check your progress with:

    python run_tests.py <level>

Python 3.10+ standard library only.
"""

from __future__ import annotations


class InMemoryDB:
    """A record-oriented in-memory database: key -> {field -> value}.

    All keys, fields and values are strings.
    """

    def __init__(self) -> None:
        # TODO: initialise your data structures.
        pass

    # ------------------------------------------------------------------ Level 1
    def set(self, key: str, field: str, value: str) -> None:
        """[Level 1] Set ``field`` of record ``key`` to ``value``.

        Creates the record if it does not exist; overwrites the field if it does.
        """
        raise NotImplementedError

    def get(self, key: str, field: str) -> str | None:
        """[Level 1] Return the value of ``field`` in record ``key``, or None if missing."""
        raise NotImplementedError

    def delete(self, key: str, field: str) -> bool:
        """[Level 1] Remove ``field`` from record ``key``.

        Returns True if the field existed and was removed, otherwise False.
        A record left with no fields disappears.
        """
        raise NotImplementedError

    # ------------------------------------------------------------------ Level 2
    def scan(self, key: str) -> list[str]:
        """[Level 2] Return ``["field(value)", ...]`` for record ``key``, sorted by field.

        Returns [] if the record does not exist.
        """
        raise NotImplementedError

    def scan_by_prefix(self, key: str, prefix: str) -> list[str]:
        """[Level 2] Like :meth:`scan`, but only fields whose name starts with ``prefix``."""
        raise NotImplementedError

    # ------------------------------------------------------------------ Level 3
    def set_at(self, key: str, field: str, value: str, timestamp: int) -> None:
        """[Level 3] Like :meth:`set` at ``timestamp``; the field has no TTL.

        Clears any TTL previously attached to the field.
        """
        raise NotImplementedError

    def set_at_with_ttl(
        self, key: str, field: str, value: str, timestamp: int, ttl: int
    ) -> None:
        """[Level 3] Set a field visible for timestamps in ``[timestamp, timestamp + ttl)``."""
        raise NotImplementedError

    def get_at(self, key: str, field: str, timestamp: int) -> str | None:
        """[Level 3] Like :meth:`get`, evaluated at ``timestamp`` (expired = missing)."""
        raise NotImplementedError

    def delete_at(self, key: str, field: str, timestamp: int) -> bool:
        """[Level 3] Like :meth:`delete` at ``timestamp``; False for an expired field."""
        raise NotImplementedError

    def scan_at(self, key: str, timestamp: int) -> list[str]:
        """[Level 3] Like :meth:`scan`, evaluated at ``timestamp``."""
        raise NotImplementedError

    def scan_by_prefix_at(self, key: str, prefix: str, timestamp: int) -> list[str]:
        """[Level 3] Like :meth:`scan_by_prefix`, evaluated at ``timestamp``."""
        raise NotImplementedError

    # ------------------------------------------------------------------ Level 4
    def backup(self, timestamp: int) -> int:
        """[Level 4] Snapshot the database as of ``timestamp``.

        Store each live field's *remaining* TTL (not its absolute expiry).
        Returns the number of records with at least one non-expired field.
        """
        raise NotImplementedError

    def restore(self, timestamp: int, timestamp_to_restore: int) -> None:
        """[Level 4] Replace the database with the latest backup taken at or
        before ``timestamp_to_restore``.

        A restored field with a TTL expires at ``timestamp + remaining_ttl``.
        """
        raise NotImplementedError
