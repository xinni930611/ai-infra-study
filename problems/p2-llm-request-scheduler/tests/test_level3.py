"""Level 3 tests: per-tenant sliding-window rate limits (plus Levels 1-2)."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import RequestScheduler  # noqa: E402


class TestLevel3RateLimits(unittest.TestCase):
    def setUp(self) -> None:
        self.s = RequestScheduler()

    def test_tenant_without_limit_is_unlimited(self) -> None:
        self.s.set_rate_limit("acme", 10, 100)
        self.s.submit(0, "g1", "globex", 500, 500)
        self.s.submit(0, "g2", "globex", 500, 500)
        self.assertEqual(self.s.schedule(1, 5000), ["g1", "g2"])
        self.s.submit(2, "g3", "globex", 999, 1)
        self.assertEqual(self.s.schedule(2, 5000), ["g3"])

    def test_rate_limit_allows_exactly_max_tokens(self) -> None:
        self.s.set_rate_limit("acme", 10, 100)
        self.s.submit(0, "a", "acme", 4, 6)  # cost 10
        self.assertEqual(self.s.schedule(1, 100), ["a"])
        self.s.submit(2, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(3, 100), [])
        self.assertEqual(self.s.status("b"), "pending")

    def test_admissions_earlier_in_the_same_schedule_call_count(self) -> None:
        self.s.set_rate_limit("acme", 10, 100)
        self.s.submit(0, "a", "acme", 3, 3)  # 6
        self.s.submit(0, "b", "acme", 3, 3)  # 6 -> 12 > 10, blocked
        self.s.submit(0, "c", "acme", 2, 2)  # 4 -> exactly 10, admitted
        self.assertEqual(self.s.schedule(1, 100), ["a", "c"])
        self.assertEqual(self.s.queue_position("b"), 1)

    def test_blocked_request_does_not_consume_budget_and_scan_continues(self) -> None:
        self.s.set_rate_limit("acme", 5, 100)
        self.s.submit(0, "a", "acme", 4, 4)  # 8 > limit
        self.s.submit(0, "g", "globex", 4, 4)  # 8 == whole budget
        self.assertEqual(self.s.schedule(1, 8), ["g"])
        self.assertEqual(self.s.status("a"), "pending")

    def test_window_lower_bound_is_exclusive(self) -> None:
        self.s.set_rate_limit("acme", 10, 5)
        self.s.submit(0, "a", "acme", 5, 5)
        self.assertEqual(self.s.schedule(1, 100), ["a"])
        self.s.submit(2, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(5, 100), [])  # window (0, 5] contains t=1
        self.assertEqual(self.s.schedule(6, 100), ["b"])  # window (1, 6] excludes t=1

    def test_cancelled_admissions_still_count(self) -> None:
        self.s.set_rate_limit("acme", 10, 10)
        self.s.submit(0, "a", "acme", 5, 5)
        self.assertEqual(self.s.schedule(1, 100), ["a"])
        self.assertTrue(self.s.cancel(2, "a"))
        self.s.submit(3, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(4, 100), [])
        self.assertEqual(self.s.schedule(11, 100), ["b"])

    def test_completed_admissions_still_count(self) -> None:
        self.s.set_rate_limit("acme", 10, 10)
        self.s.submit(0, "a", "acme", 5, 5)
        self.assertEqual(self.s.schedule(1, 100), ["a"])
        self.assertTrue(self.s.complete(2, "a"))
        self.s.submit(3, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(10, 100), [])
        self.assertEqual(self.s.schedule(11, 100), ["b"])

    def test_set_rate_limit_replaces_previous_limit(self) -> None:
        self.s.set_rate_limit("acme", 5, 100)
        self.s.submit(0, "a", "acme", 4, 4)  # 8
        self.assertEqual(self.s.schedule(1, 100), [])
        self.s.set_rate_limit("acme", 8, 100)  # raise max_tokens
        self.assertEqual(self.s.schedule(2, 100), ["a"])
        self.s.submit(3, "b", "acme", 4, 4)
        self.assertEqual(self.s.schedule(4, 100), [])
        self.s.set_rate_limit("acme", 8, 2)  # shrink window: t=2 falls outside (2, 4]
        self.assertEqual(self.s.schedule(4, 100), ["b"])

    def test_admissions_before_limit_was_set_still_count(self) -> None:
        self.s.submit(0, "a", "acme", 5, 5)
        self.assertEqual(self.s.schedule(1, 100), ["a"])
        self.s.set_rate_limit("acme", 10, 50)
        self.s.submit(2, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(3, 100), [])
        self.assertEqual(self.s.schedule(51, 100), ["b"])

    def test_request_larger_than_limit_stays_pending(self) -> None:
        self.s.set_rate_limit("acme", 5, 10)
        self.s.submit(0, "big", "acme", 3, 3)  # 6 > 5, can never fit
        self.s.submit(0, "small", "acme", 2, 3)  # 5
        self.assertEqual(self.s.schedule(1, 100), ["small"])
        self.assertEqual(self.s.schedule(1000, 100), [])
        self.assertEqual(self.s.status("big"), "pending")
        self.assertEqual(self.s.queue_position("big"), 1)

    def test_limits_are_tracked_per_tenant(self) -> None:
        self.s.set_rate_limit("acme", 10, 100)
        self.s.set_rate_limit("globex", 10, 100)
        self.s.submit(0, "a1", "acme", 5, 5)
        self.s.submit(0, "g1", "globex", 5, 5)
        self.s.submit(0, "a2", "acme", 1, 1)
        self.s.submit(0, "g2", "globex", 1, 1)
        self.assertEqual(self.s.schedule(1, 100), ["a1", "g1"])
        self.assertEqual(self.s.status("a2"), "pending")
        self.assertEqual(self.s.status("g2"), "pending")


if __name__ == "__main__":
    unittest.main()
