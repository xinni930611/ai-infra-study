"""LLM Request Scheduler -- this is the file you edit.

Implement the methods level by level (see README.md). Check your progress with:

    python run_tests.py <level>

Python 3.10+ standard library only.
"""

from __future__ import annotations

PENDING = "pending"
RUNNING = "running"
COMPLETED = "completed"
CANCELLED = "cancelled"
EXPIRED = "expired"


class RequestScheduler:
    """Admits queued LLM inference requests into a per-call token budget."""

    def __init__(self) -> None:
        # TODO: initialise your data structures.
        pass

    # ------------------------------------------------------------------ Level 1
    def submit(
        self,
        timestamp: int,
        request_id: str,
        tenant: str,
        prompt_tokens: int,
        max_new_tokens: int,
        priority: int = 0,
    ) -> bool:
        """[Level 1] Queue a new "pending" request costing ``prompt_tokens + max_new_tokens``.

        Returns False (and changes nothing) if ``request_id`` was ever submitted before.
        ``priority`` is only used from Level 4 on; ignore it until then.
        """
        raise NotImplementedError

    def schedule(self, timestamp: int, token_budget: int) -> list[str]:
        """[Level 1] Admit pending requests first-fit, in scheduling order, within
        ``token_budget``. Admitted requests become "running".

        Returns the admitted request ids in admission order.
        """
        raise NotImplementedError

    def complete(self, timestamp: int, request_id: str) -> bool:
        """[Level 1] Mark a "running" request "completed". False for any other state."""
        raise NotImplementedError

    def status(self, request_id: str) -> str | None:
        """[Level 1] Current status of the request, or None if it was never submitted."""
        raise NotImplementedError

    # ------------------------------------------------------------------ Level 2
    def cancel(self, timestamp: int, request_id: str) -> bool:
        """[Level 2] Cancel a "pending" or "running" request. False otherwise."""
        raise NotImplementedError

    def queue_position(self, request_id: str) -> int | None:
        """[Level 2] 1-based position among pending requests in scheduling order.

        None if the request is unknown or not pending.
        """
        raise NotImplementedError

    def tenant_usage(self, tenant: str) -> int:
        """[Level 2] Total cost of the tenant's *completed* requests (0 if none)."""
        raise NotImplementedError

    # ------------------------------------------------------------------ Level 3
    def set_rate_limit(self, tenant: str, max_tokens: int, window: int) -> None:
        """[Level 3] Limit the tenant to ``max_tokens`` admitted per sliding ``window``.

        Replaces any previous limit for the tenant.
        """
        raise NotImplementedError

    # ------------------------------------------------------------------ Level 4
    def set_queue_timeout(self, timeout: int) -> None:
        """[Level 4] Pending requests expire once ``submit_timestamp + timeout <= timestamp``
        (checked at the start of every timestamped call). Replaces any previous timeout.
        """
        raise NotImplementedError
