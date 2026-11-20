"""Reference solution: LLM Request Scheduler (Levels 1-4).

Design notes
------------
* ``_requests`` indexes every request ever submitted (status lookups, duplicate
  detection). ``_pending`` holds only pending requests and, being a dict, keeps
  them in submission order.
* Scheduling order is ``(-priority, sequence)``. First-fit has to look at every
  pending request anyway, so ``schedule`` simply sorts the pending set
  (O(P log P)); ``queue_position`` counts the requests ahead of the target (O(P)).
  Level 1-3 requests all have priority 0, so this degenerates to FIFO.
* Each tenant has an append-only admission log with prefix sums. Admission
  timestamps never decrease, so "tokens admitted in (t - window, t]" is a single
  ``bisect`` (O(log n)). The full history is kept because ``set_rate_limit`` may
  later widen the window.
* Submission timestamps never decrease and ``_pending`` preserves submission
  order, so requests that hit the queue timeout always form a *prefix* of
  ``_pending``; expiry stops at the first survivor.
"""

from __future__ import annotations

import bisect
from collections import defaultdict
from dataclasses import dataclass
from itertools import count

PENDING = "pending"
RUNNING = "running"
COMPLETED = "completed"
CANCELLED = "cancelled"
EXPIRED = "expired"


@dataclass
class _Request:
    request_id: str
    tenant: str
    cost: int
    submitted_at: int
    priority: int
    sequence: int
    status: str = PENDING

    def order_key(self) -> tuple[int, int]:
        """Higher priority first, then first-come-first-served."""
        return (-self.priority, self.sequence)


@dataclass(frozen=True)
class _RateLimit:
    max_tokens: int
    window: int


class _AdmissionLog:
    """Append-only (timestamp, cost) history with prefix sums."""

    def __init__(self) -> None:
        self._times: list[int] = []
        self._prefix_costs: list[int] = [0]

    def record(self, timestamp: int, cost: int) -> None:
        self._times.append(timestamp)
        self._prefix_costs.append(self._prefix_costs[-1] + cost)

    def tokens_after(self, start_exclusive: int) -> int:
        """Total cost admitted at times strictly greater than ``start_exclusive``."""
        first = bisect.bisect_right(self._times, start_exclusive)
        return self._prefix_costs[-1] - self._prefix_costs[first]


class RequestScheduler:
    def __init__(self) -> None:
        self._requests: dict[str, _Request] = {}
        self._pending: dict[str, _Request] = {}
        self._sequence = count()
        self._usage: defaultdict[str, int] = defaultdict(int)
        self._rate_limits: dict[str, _RateLimit] = {}
        self._admissions: defaultdict[str, _AdmissionLog] = defaultdict(_AdmissionLog)
        self._queue_timeout: int | None = None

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
        self._expire_stale(timestamp)
        if request_id in self._requests:
            return False
        request = _Request(
            request_id=request_id,
            tenant=tenant,
            cost=prompt_tokens + max_new_tokens,
            submitted_at=timestamp,
            priority=priority,
            sequence=next(self._sequence),
        )
        self._requests[request_id] = request
        self._pending[request_id] = request
        return True

    def schedule(self, timestamp: int, token_budget: int) -> list[str]:
        self._expire_stale(timestamp)
        admitted: list[str] = []
        remaining = token_budget
        for request in self._pending_in_order():
            if request.cost > remaining or not self._within_rate_limit(request, timestamp):
                continue
            self._admit(request, timestamp)
            remaining -= request.cost
            admitted.append(request.request_id)
        return admitted

    def complete(self, timestamp: int, request_id: str) -> bool:
        self._expire_stale(timestamp)
        request = self._requests.get(request_id)
        if request is None or request.status != RUNNING:
            return False
        request.status = COMPLETED
        self._usage[request.tenant] += request.cost
        return True

    def status(self, request_id: str) -> str | None:
        request = self._requests.get(request_id)
        return request.status if request is not None else None

    # ------------------------------------------------------------------ Level 2
    def cancel(self, timestamp: int, request_id: str) -> bool:
        self._expire_stale(timestamp)
        request = self._requests.get(request_id)
        if request is None or request.status not in (PENDING, RUNNING):
            return False
        self._pending.pop(request_id, None)
        request.status = CANCELLED
        return True

    def queue_position(self, request_id: str) -> int | None:
        target = self._pending.get(request_id)
        if target is None:
            return None
        key = target.order_key()
        return 1 + sum(1 for other in self._pending.values() if other.order_key() < key)

    def tenant_usage(self, tenant: str) -> int:
        return self._usage.get(tenant, 0)

    # ------------------------------------------------------------------ Level 3
    def set_rate_limit(self, tenant: str, max_tokens: int, window: int) -> None:
        self._rate_limits[tenant] = _RateLimit(max_tokens, window)

    # ------------------------------------------------------------------ Level 4
    def set_queue_timeout(self, timeout: int) -> None:
        self._queue_timeout = timeout

    # ----------------------------------------------------------------- helpers
    def _pending_in_order(self) -> list[_Request]:
        return sorted(self._pending.values(), key=_Request.order_key)

    def _within_rate_limit(self, request: _Request, timestamp: int) -> bool:
        limit = self._rate_limits.get(request.tenant)
        if limit is None:
            return True
        used = self._admissions[request.tenant].tokens_after(timestamp - limit.window)
        return used + request.cost <= limit.max_tokens

    def _admit(self, request: _Request, timestamp: int) -> None:
        del self._pending[request.request_id]
        request.status = RUNNING
        # Logged for every tenant: a rate limit set later still sees past admissions.
        self._admissions[request.tenant].record(timestamp, request.cost)

    def _expire_stale(self, timestamp: int) -> None:
        """Expire pending requests with ``submitted_at + timeout <= timestamp``."""
        if self._queue_timeout is None:
            return
        cutoff = timestamp - self._queue_timeout
        stale: list[_Request] = []
        for request in self._pending.values():  # submission order => stale ones are a prefix
            if request.submitted_at > cutoff:
                break
            stale.append(request)
        for request in stale:
            request.status = EXPIRED
            del self._pending[request.request_id]
