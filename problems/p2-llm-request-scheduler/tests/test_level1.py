"""Level 1 tests: submit / schedule / complete / status."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import RequestScheduler  # noqa: E402


class TestLevel1Scheduling(unittest.TestCase):
    def setUp(self) -> None:
        self.s = RequestScheduler()

    def test_status_of_unknown_request_is_none(self) -> None:
        self.assertIsNone(self.s.status("ghost"))

    def test_submitted_request_is_pending(self) -> None:
        self.assertTrue(self.s.submit(1, "r1", "acme", 100, 400))
        self.assertEqual(self.s.status("r1"), "pending")

    def test_duplicate_request_id_is_rejected_without_changing_original(self) -> None:
        self.assertTrue(self.s.submit(1, "r1", "acme", 2, 3))  # cost 5
        self.assertFalse(self.s.submit(2, "r1", "globex", 50, 50))
        self.assertEqual(self.s.schedule(3, 5), ["r1"])  # original cost is kept
        self.assertFalse(self.s.submit(4, "r1", "acme", 1, 1))  # rejected while running
        self.assertTrue(self.s.complete(5, "r1"))
        self.assertFalse(self.s.submit(6, "r1", "acme", 1, 1))  # and after completion
        self.assertEqual(self.s.status("r1"), "completed")

    def test_cost_is_prompt_plus_max_new_tokens_and_exact_fit_is_admitted(self) -> None:
        self.s.submit(1, "r1", "acme", 3, 7)  # cost 10
        self.assertEqual(self.s.schedule(2, 9), [])
        self.assertEqual(self.s.status("r1"), "pending")
        self.assertEqual(self.s.schedule(3, 10), ["r1"])
        self.assertEqual(self.s.status("r1"), "running")

    def test_schedule_admits_in_submission_order(self) -> None:
        for request_id in ["c", "a", "b"]:
            self.s.submit(1, request_id, "acme", 1, 1)
        self.assertEqual(self.s.schedule(1, 100), ["c", "a", "b"])

    def test_first_fit_skips_request_that_does_not_fit(self) -> None:
        self.s.submit(1, "big", "acme", 4, 4)  # cost 8
        self.s.submit(2, "mid", "acme", 3, 2)  # cost 5
        self.s.submit(3, "small", "acme", 1, 1)  # cost 2
        self.assertEqual(self.s.schedule(4, 10), ["big", "small"])
        self.assertEqual(self.s.status("mid"), "pending")

    def test_skipped_request_is_admitted_in_a_later_schedule_call(self) -> None:
        self.s.submit(1, "big", "acme", 50, 50)
        self.s.submit(2, "small", "acme", 5, 5)
        self.assertEqual(self.s.schedule(3, 20), ["small"])
        self.assertEqual(self.s.schedule(4, 100), ["big"])

    def test_budget_is_per_call_and_not_reduced_by_running_requests(self) -> None:
        self.s.submit(1, "a", "acme", 5, 5)
        self.s.submit(2, "b", "acme", 5, 5)
        self.assertEqual(self.s.schedule(3, 10), ["a"])
        self.assertEqual(self.s.schedule(4, 10), ["b"])  # "a" still running; budget is fresh
        self.assertEqual(self.s.status("a"), "running")

    def test_schedule_with_nothing_admissible_returns_empty_list(self) -> None:
        self.assertEqual(self.s.schedule(1, 100), [])
        self.s.submit(2, "a", "acme", 1, 1)
        self.assertEqual(self.s.schedule(3, 0), [])
        self.assertEqual(self.s.schedule(4, 100), ["a"])
        self.assertEqual(self.s.schedule(5, 100), [])

    def test_complete_running_request(self) -> None:
        self.s.submit(1, "a", "acme", 1, 1)
        self.s.schedule(2, 10)
        self.assertTrue(self.s.complete(3, "a"))
        self.assertEqual(self.s.status("a"), "completed")

    def test_complete_rejects_pending_unknown_and_already_completed(self) -> None:
        self.s.submit(1, "a", "acme", 1, 1)
        self.assertFalse(self.s.complete(2, "a"))
        self.assertEqual(self.s.status("a"), "pending")
        self.assertFalse(self.s.complete(3, "ghost"))
        self.assertIsNone(self.s.status("ghost"))
        self.assertEqual(self.s.schedule(4, 10), ["a"])
        self.assertTrue(self.s.complete(5, "a"))
        self.assertFalse(self.s.complete(6, "a"))
        self.assertEqual(self.s.status("a"), "completed")


if __name__ == "__main__":
    unittest.main()
