# Problem 2 — LLM Request Scheduler

A CodeSignal "Industry Coding Framework"-style progressive problem with an AI-infra
flavor. You will build the admission controller that sits in front of an LLM inference
fleet: tenants submit generation requests, and a scheduler repeatedly admits queued
requests into a limited token budget. The problem has **four levels**; each builds on
the previous one, so design your Level 1 code with extension in mind.

## Rules

- **Time budget: 90 minutes total** for all four levels. A reasonable pace is
  ~15 min (L1), ~15 min (L2), ~30 min (L3), ~30 min (L4).
- **Levels unlock in order.** Read Level N+1 only after every Level N test passes.
  Each level is under its own heading below — do not scroll ahead. (In the real
  assessment, the next level is hidden until you finish the current one.)
- **Python 3.10+ standard library only.** No third-party packages.
- Edit only `solution.py`. The tests import the `RequestScheduler` class from it.
- Tests for earlier levels keep running in later levels — don't break them.
- `reference/solution.py` contains a full reference solution. Open it only **after**
  you have attempted all levels (or your 90 minutes are up), then compare designs.

## Running the tests

From this folder (`problems/p2-llm-request-scheduler/`):

```text
python run_tests.py 1      # Level 1 only
python run_tests.py 2      # Levels 1-2
python run_tests.py        # all levels (1-4)
python run_tests.py 3 -q   # Levels 1-3, summary + failing test names only
```

The runner prints a per-level PASS/FAIL summary and exits with status 0 only if every
selected test passes. Each test file can also be run on its own, e.g.
`python -m unittest tests/test_level1.py -v`.

## General conventions

- Request ids and tenant names are strings. Token counts are positive integers;
  `token_budget` is a non-negative integer.
- A request's **cost** is `prompt_tokens + max_new_tokens`.
- Timestamps are integers and **non-decreasing** across calls (equal timestamps are allowed).
- Statuses are the strings `"pending"`, `"running"`, `"completed"`, `"cancelled"`, and
  (from Level 4) `"expired"`. `solution.py` defines constants for them.

---

## Level 1 — Submit, schedule, complete

| Method | Returns | Behavior |
| --- | --- | --- |
| `submit(timestamp, request_id, tenant, prompt_tokens, max_new_tokens)` | `bool` | Queue a new `"pending"` request. Returns `False` (and changes nothing) if `request_id` was **ever** submitted before, whatever its current status. |
| `schedule(timestamp, token_budget)` | `list[str]` | Scan pending requests in scheduling order (for now: submission order). Admit each request whose cost is `<=` the remaining budget, subtracting its cost. A request that does not fit is **skipped** and stays pending; later, smaller requests may still be admitted (first-fit). Admitted requests become `"running"`. Returns admitted ids in admission order. |
| `complete(timestamp, request_id)` | `bool` | `"running"` -> `"completed"`. Returns `False` for any other status or an unknown id. |
| `status(request_id)` | `str` or `None` | Current status, or `None` if the id was never submitted. |

Example:

```python
s = RequestScheduler()
s.submit(1, "r1", "acme", 100, 400)    # True   cost 500
s.submit(2, "r2", "acme", 300, 900)    # True   cost 1200
s.submit(3, "r3", "globex", 50, 150)   # True   cost 200
s.submit(4, "r1", "globex", 1, 1)      # False  duplicate id
s.schedule(5, 1000)                    # ["r1", "r3"]  r2 (1200) doesn't fit in the 500 left
s.status("r2")                         # "pending"
s.complete(6, "r1")                    # True
s.complete(7, "r2")                    # False  still pending
s.schedule(8, 1200)                    # ["r2"]
```

Clarifications:

- `token_budget` is the capacity for **this call only**. Requests that are already
  running do not reduce the budget of later `schedule` calls.
- A cost exactly equal to the remaining budget fits.
- `schedule` with nothing admissible returns `[]`.

> **STOP.** Make all Level 1 tests pass (`python run_tests.py 1`) before reading Level 2.

---

## Level 2 — Cancellation, queue position, usage

| Method | Returns | Behavior |
| --- | --- | --- |
| `cancel(timestamp, request_id)` | `bool` | `"pending"` or `"running"` -> `"cancelled"`. Returns `False` for any other status or an unknown id. |
| `queue_position(request_id)` | `int` or `None` | 1-based position among **pending** requests in scheduling order. `None` if the request is unknown or not pending. |
| `tenant_usage(tenant)` | `int` | Sum of the costs of the tenant's **completed** requests; `0` if none (including unknown tenants). |

Example:

```python
s.submit(1, "a", "acme", 10, 10)    # cost 20
s.submit(2, "b", "acme", 50, 50)    # cost 100
s.submit(3, "c", "globex", 5, 5)    # cost 10
s.queue_position("c")               # 3
s.cancel(4, "a")                    # True
s.queue_position("c")               # 2
s.schedule(5, 50)                   # ["c"]
s.queue_position("b")               # 1
s.complete(6, "c")                  # True
s.tenant_usage("globex")            # 10
s.tenant_usage("acme")              # 0
s.cancel(7, "c")                    # False  already completed
```

Clarifications:

- A cancelled request never runs or completes, and its id still cannot be resubmitted.
- Cancelling a running request means its cost never counts toward `tenant_usage`.
- A request skipped by first-fit keeps its place in the queue.

> **STOP.** Make all Level 1–2 tests pass (`python run_tests.py 2`) before reading Level 3.

---

## Level 3 — Per-tenant sliding-window rate limits

| Method | Returns | Behavior |
| --- | --- | --- |
| `set_rate_limit(tenant, max_tokens, window)` | `None` | Limit how many tokens the tenant may have **admitted** within any sliding window of length `window`. Calling it again for the same tenant replaces the previous limit. |

During `schedule(t, ...)`, a request from a rate-limited tenant may be admitted only if

```text
(sum of costs of that tenant's requests admitted at times in (t - window, t]) + cost <= max_tokens
```

The sum includes requests admitted **earlier in the same `schedule` call**. A request
blocked by its rate limit stays pending, does **not** consume budget, and the scan
continues with the next request. Tenants without a limit are unlimited.

Example:

```python
s.set_rate_limit("acme", 1000, 60)
s.submit(0, "a1", "acme", 200, 400)     # cost 600
s.submit(0, "a2", "acme", 200, 400)     # cost 600
s.submit(0, "g1", "globex", 500, 500)   # cost 1000, globex has no limit
s.schedule(10, 5000)   # ["a1", "g1"]  a2 is blocked: 600 + 600 > 1000
s.schedule(69, 5000)   # []            window (9, 69] still contains a1's admission at 10
s.schedule(70, 5000)   # ["a2"]        window (10, 70] no longer contains it
```

Clarifications:

- The window's lower bound is **exclusive**: an admission at exactly `t - window` does not count.
- Every admission counts, whatever happened afterwards — requests that were later
  completed or cancelled still count toward the window.
- Admissions that happened **before** `set_rate_limit` was called also count; the limit
  is evaluated against the tenant's full admission history using the limit in effect
  at the time of the `schedule` call (so replacing the limit with a smaller window can
  immediately unblock requests).
- A request whose cost alone exceeds `max_tokens` can never be admitted while that limit
  is in effect; it simply stays pending.
- `max_tokens` and `window` are positive integers.

> **STOP.** Make all Level 1–3 tests pass (`python run_tests.py 3`) before reading Level 4.

---

## Level 4 — Priorities and queue timeout

| Method | Returns | Behavior |
| --- | --- | --- |
| `submit(..., priority=0)` | `bool` | New optional keyword argument `priority: int = 0`. |
| `set_queue_timeout(timeout)` | `None` | From now on, at the **start** of every method call that takes a timestamp, every pending request with `submit_timestamp + timeout <= timestamp` becomes `"expired"`. Calling it again replaces the timeout. |

**Scheduling order** (used by both `schedule` and `queue_position`) is now: higher
`priority` first; ties broken by submission order. First-fit still applies — a
high-priority request that does not fit is skipped.

Without a configured timeout, requests never expire. Methods without a timestamp
(`status`, `queue_position`, `tenant_usage`) report the state as of the most recent
timestamped call — they never trigger expiry themselves.

Example:

```python
s.set_queue_timeout(30)
s.submit(0, "batch", "acme", 100, 100)            # priority 0, cost 200
s.submit(5, "chat", "acme", 10, 10, priority=5)   # cost 20
s.submit(6, "eval", "acme", 10, 10, priority=5)   # cost 20
s.queue_position("batch")   # 3
s.schedule(10, 40)          # ["chat", "eval"]
s.schedule(30, 0)           # []  "batch" expires first (0 + 30 <= 30)
s.status("batch")           # "expired"
s.cancel(31, "batch")       # False
```

Clarifications:

- `timeout` is a positive integer. The boundary is inclusive: a request submitted at
  `t0` is expired by any timestamped call at `t0 + timeout` or later.
- Expiry runs before the call's own work, so `schedule` never admits a request that
  expires at that same timestamp.
- A newly set timeout also applies to requests that were already pending; it takes
  effect at the next timestamped call (`set_queue_timeout` itself has no timestamp).
- Only pending requests expire; running requests are unaffected.
- Expired requests cannot be cancelled or completed (both return `False`), never count
  toward rate limits (they were never admitted), and their ids cannot be resubmitted.
- Priorities may be negative; such requests are scheduled after default-priority ones.
