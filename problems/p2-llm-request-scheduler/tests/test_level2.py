"""Level 2 tests: cancel / queue_position / tenant_usage (plus Level 1)."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import RequestScheduler  # noqa: E402


class TestLevel2CancelQueueUsage(unittest.TestCase):
    def setUp(self) -> None:
        self.s = RequestScheduler()

    def test_cancel_pending_request_removes_it_from_the_queue(self) -> None:
        self.s.submit(1, "a", "acme", 1, 1)
        self.s.submit(2, "b", "acme", 1, 1)
        self.assertTrue(self.s.cancel(3, "a"))
        self.assertEqual(self.s.status("a"), "cancelled")
        self.assertEqual(self.s.schedule(4, 100), ["b"])
        self.assertEqual(self.s.status("a"), "cancelled")

    def test_cancel_running_request_prevents_completion(self) -> None:
        self.s.submit(1, "a", "acme", 1, 1)
        self.assertEqual(self.s.schedule(2, 10), ["a"])
        self.assertTrue(self.s.cancel(3, "a"))
        self.assertEqual(self.s.status("a"), "cancelled")
        self.assertFalse(self.s.complete(4, "a"))
        self.assertEqual(self.s.status("a"), "cancelled")

    def test_cancel_rejects_completed_cancelled_and_unknown(self) -> None:
        self.s.submit(1, "a", "acme", 1, 1)
        self.s.submit(1, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(2, 10), ["a", "b"])
        self.assertTrue(self.s.complete(3, "a"))
        self.assertFalse(self.s.cancel(4, "a"))
        self.assertEqual(self.s.status("a"), "completed")
        self.assertTrue(self.s.cancel(5, "b"))
        self.assertFalse(self.s.cancel(6, "b"))
        self.assertFalse(self.s.cancel(7, "ghost"))
        self.assertIsNone(self.s.status("ghost"))

    def test_cancelled_request_id_cannot_be_resubmitted(self) -> None:
        self.s.submit(1, "a", "acme", 1, 1)
        self.assertTrue(self.s.cancel(2, "a"))
        self.assertFalse(self.s.submit(3, "a", "acme", 1, 1))
        self.assertEqual(self.s.status("a"), "cancelled")

    def test_queue_position_follows_submission_order(self) -> None:
        for request_id in ["a", "b", "c"]:
            self.s.submit(1, request_id, "acme", 1, 1)
        self.assertEqual(
            [self.s.queue_position(r) for r in ["a", "b", "c"]], [1, 2, 3]
        )

    def test_queue_position_is_none_for_unknown_and_non_pending(self) -> None:
        self.s.submit(1, "run", "acme", 1, 1)
        self.s.submit(2, "done", "acme", 1, 1)
        self.s.submit(3, "gone", "acme", 1, 1)
        self.s.submit(4, "wait", "acme", 50, 50)
        self.assertEqual(self.s.schedule(5, 4), ["run", "done"])
        self.s.complete(6, "done")
        self.s.cancel(7, "gone")
        for request_id in ["run", "done", "gone", "ghost"]:
            self.assertIsNone(self.s.queue_position(request_id), request_id)
        self.assertEqual(self.s.queue_position("wait"), 1)

    def test_queue_position_updates_after_cancellation_and_admission(self) -> None:
        for request_id in ["a", "b", "c", "d"]:
            self.s.submit(1, request_id, "acme", 1, 1)
        self.s.cancel(2, "b")
        self.assertEqual([self.s.queue_position(r) for r in ["a", "c", "d"]], [1, 2, 3])
        self.assertEqual(self.s.schedule(3, 2), ["a"])
        self.assertEqual([self.s.queue_position(r) for r in ["c", "d"]], [1, 2])

    def test_skipped_request_keeps_its_queue_position(self) -> None:
        self.s.submit(1, "big", "acme", 50, 50)
        self.s.submit(2, "small", "acme", 1, 1)
        self.s.submit(3, "small2", "acme", 1, 1)
        self.assertEqual(self.s.schedule(4, 3), ["small"])
        self.assertEqual(self.s.queue_position("big"), 1)
        self.assertEqual(self.s.queue_position("small2"), 2)

    def test_tenant_usage_counts_completed_requests_only(self) -> None:
        self.s.submit(1, "a", "acme", 3, 7)  # 10
        self.s.submit(2, "b", "acme", 2, 3)  # 5
        self.s.submit(3, "c", "globex", 1, 3)  # 4
        self.s.submit(4, "d", "acme", 50, 50)  # 100, stays pending
        self.assertEqual(self.s.schedule(5, 19), ["a", "b", "c"])
        self.assertEqual(self.s.tenant_usage("acme"), 0)
        self.s.complete(6, "a")
        self.s.complete(7, "c")
        self.assertEqual(self.s.tenant_usage("acme"), 10)
        self.assertEqual(self.s.tenant_usage("globex"), 4)
        self.s.complete(8, "b")
        self.assertEqual(self.s.tenant_usage("acme"), 15)

    def test_tenant_usage_of_unknown_or_idle_tenant_is_zero(self) -> None:
        self.assertEqual(self.s.tenant_usage("nobody"), 0)
        self.s.submit(1, "a", "acme", 1, 1)
        self.assertEqual(self.s.tenant_usage("acme"), 0)

    def test_cancelled_running_request_does_not_count_toward_usage(self) -> None:
        self.s.submit(1, "a", "acme", 5, 5)
        self.s.submit(2, "b", "acme", 1, 1)
        self.assertEqual(self.s.schedule(3, 100), ["a", "b"])
        self.assertTrue(self.s.cancel(4, "a"))
        self.assertTrue(self.s.complete(5, "b"))
        self.assertFalse(self.s.complete(6, "a"))
        self.assertEqual(self.s.tenant_usage("acme"), 2)


if __name__ == "__main__":
    unittest.main()
