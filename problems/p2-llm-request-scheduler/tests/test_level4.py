"""Level 4 tests: priorities and queue timeout (plus Levels 1-3)."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import RequestScheduler  # noqa: E402


class TestLevel4Priority(unittest.TestCase):
    def setUp(self) -> None:
        self.s = RequestScheduler()

    def test_higher_priority_is_scheduled_first(self) -> None:
        self.s.submit(0, "low", "acme", 1, 1, priority=0)
        self.s.submit(1, "high", "acme", 1, 1, priority=5)
        self.s.submit(2, "mid", "acme", 1, 1, priority=2)
        self.assertEqual(self.s.schedule(3, 100), ["high", "mid", "low"])

    def test_equal_priority_keeps_submission_order(self) -> None:
        self.s.submit(0, "x", "acme", 1, 1, priority=0)
        self.s.submit(1, "a", "acme", 1, 1, priority=1)
        self.s.submit(2, "b", "acme", 1, 1, priority=1)
        self.s.submit(3, "c", "acme", 1, 1, priority=1)
        self.assertEqual(self.s.schedule(4, 100), ["a", "b", "c", "x"])

    def test_default_priority_is_zero_and_negative_priorities_go_last(self) -> None:
        self.s.submit(0, "neg", "acme", 1, 1, priority=-1)
        self.s.submit(1, "default", "acme", 1, 1)
        self.s.submit(2, "pos", "acme", 1, 1, priority=1)
        self.assertEqual(self.s.schedule(3, 100), ["pos", "default", "neg"])

    def test_queue_position_respects_priority(self) -> None:
        self.s.submit(0, "a", "acme", 1, 1, priority=0)
        self.s.submit(1, "b", "acme", 1, 1, priority=3)
        self.s.submit(2, "c", "acme", 1, 1, priority=3)
        self.s.submit(3, "d", "acme", 1, 1, priority=1)
        self.assertEqual([self.s.queue_position(r) for r in "bcda"], [1, 2, 3, 4])
        self.s.submit(4, "e", "acme", 1, 1, priority=5)
        self.assertEqual([self.s.queue_position(r) for r in "ebcda"], [1, 2, 3, 4, 5])

    def test_first_fit_applies_in_priority_order(self) -> None:
        self.s.submit(0, "small", "acme", 2, 3, priority=0)  # 5
        self.s.submit(1, "big", "acme", 25, 25, priority=9)  # 50, does not fit
        self.s.submit(2, "medium", "acme", 4, 4, priority=5)  # 8
        self.assertEqual(self.s.schedule(3, 13), ["medium", "small"])
        self.assertEqual(self.s.queue_position("big"), 1)


class TestLevel4QueueTimeout(unittest.TestCase):
    def setUp(self) -> None:
        self.s = RequestScheduler()

    def test_without_timeout_requests_never_expire(self) -> None:
        self.s.submit(0, "a", "acme", 1, 1)
        self.assertEqual(self.s.schedule(1_000_000, 0), [])
        self.assertEqual(self.s.status("a"), "pending")
        self.assertEqual(self.s.schedule(1_000_001, 10), ["a"])

    def test_pending_request_expires_exactly_at_submit_plus_timeout(self) -> None:
        self.s.set_queue_timeout(10)
        self.s.submit(5, "a", "acme", 1, 1)
        self.assertEqual(self.s.schedule(14, 0), [])
        self.assertEqual(self.s.status("a"), "pending")
        self.assertEqual(self.s.schedule(15, 0), [])
        self.assertEqual(self.s.status("a"), "expired")
        self.assertIsNone(self.s.queue_position("a"))

    def test_expiry_is_applied_before_scheduling(self) -> None:
        self.s.set_queue_timeout(10)
        self.s.submit(0, "old", "acme", 1, 1, priority=9)
        self.s.submit(3, "new", "acme", 1, 1)
        self.assertEqual(self.s.schedule(10, 100), ["new"])
        self.assertEqual(self.s.status("old"), "expired")
        self.assertEqual(self.s.status("new"), "running")

    def test_running_requests_never_expire(self) -> None:
        self.s.set_queue_timeout(5)
        self.s.submit(0, "a", "acme", 1, 1)
        self.assertEqual(self.s.schedule(1, 10), ["a"])
        self.assertEqual(self.s.schedule(100, 0), [])
        self.assertEqual(self.s.status("a"), "running")
        self.assertTrue(self.s.complete(100, "a"))

    def test_expired_request_cannot_be_cancelled_completed_or_resubmitted(self) -> None:
        self.s.set_queue_timeout(5)
        self.s.submit(0, "a", "acme", 1, 1)
        self.assertEqual(self.s.schedule(5, 100), [])
        self.assertEqual(self.s.status("a"), "expired")
        self.assertFalse(self.s.cancel(6, "a"))
        self.assertFalse(self.s.complete(7, "a"))
        self.assertFalse(self.s.submit(8, "a", "acme", 1, 1))
        self.assertEqual(self.s.status("a"), "expired")

    def test_timeout_applies_to_already_pending_requests_and_can_be_replaced(self) -> None:
        self.s.submit(0, "a", "acme", 1, 1)
        self.s.submit(8, "b", "acme", 1, 1)
        self.s.set_queue_timeout(5)
        self.assertFalse(self.s.cancel(9, "ghost"))  # any timestamped call triggers expiry
        self.assertEqual(self.s.status("a"), "expired")
        self.assertEqual(self.s.status("b"), "pending")
        self.s.set_queue_timeout(20)  # "b" now expires at 28 instead of 13
        self.assertEqual(self.s.schedule(27, 100), ["b"])

    def test_untimed_queries_reflect_state_as_of_last_timestamped_call(self) -> None:
        self.s.set_queue_timeout(5)
        self.s.submit(1, "a", "acme", 1, 1)
        self.assertEqual(self.s.status("a"), "pending")
        self.assertEqual(self.s.queue_position("a"), 1)
        self.assertFalse(self.s.complete(10, "ghost"))
        self.assertEqual(self.s.status("a"), "expired")
        self.assertIsNone(self.s.queue_position("a"))


if __name__ == "__main__":
    unittest.main()
