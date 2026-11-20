"""Level 3 tests: timestamped operations and TTL.

Timestamps strictly increase across calls within each test. These tests only use
the *_at methods (they never mix in the untimed Level 1-2 methods).
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import InMemoryDB  # noqa: E402


class TestLevel3Ttl(unittest.TestCase):
    def setUp(self) -> None:
        self.db = InMemoryDB()

    def test_set_at_without_ttl_never_expires_and_missing_is_none(self) -> None:
        self.assertIsNone(self.db.set_at("k", "f", "v", 1))
        self.assertEqual(self.db.get_at("k", "f", 2), "v")
        self.assertEqual(self.db.get_at("k", "f", 1_000_000), "v")
        self.assertIsNone(self.db.get_at("k", "other", 1_000_001))
        self.assertIsNone(self.db.get_at("missing", "f", 1_000_002))

    def test_ttl_field_is_visible_until_last_valid_timestamp(self) -> None:
        self.assertIsNone(self.db.set_at_with_ttl("k", "f", "v", 10, 5))
        self.assertEqual(self.db.get_at("k", "f", 11), "v")
        self.assertEqual(self.db.get_at("k", "f", 14), "v")

    def test_ttl_field_is_expired_exactly_at_timestamp_plus_ttl(self) -> None:
        self.db.set_at_with_ttl("k", "f", "v", 10, 5)
        self.assertIsNone(self.db.get_at("k", "f", 15))

    def test_set_at_clears_previous_ttl(self) -> None:
        self.db.set_at_with_ttl("k", "f", "old", 1, 3)
        self.db.set_at("k", "f", "new", 2)
        self.assertEqual(self.db.get_at("k", "f", 4), "new")
        self.assertEqual(self.db.get_at("k", "f", 500), "new")

    def test_set_at_with_ttl_overwrite_replaces_value_and_expiry(self) -> None:
        self.db.set_at_with_ttl("k", "longer", "a", 1, 3)  # would expire at 4
        self.db.set_at_with_ttl("k", "shorter", "b", 2, 100)  # would expire at 102
        self.db.set_at_with_ttl("k", "longer", "a2", 3, 10)  # now expires at 13
        self.db.set_at_with_ttl("k", "shorter", "b2", 4, 3)  # now expires at 7
        self.assertEqual(self.db.get_at("k", "longer", 5), "a2")
        self.assertEqual(self.db.get_at("k", "shorter", 6), "b2")
        self.assertIsNone(self.db.get_at("k", "shorter", 7))
        self.assertEqual(self.db.get_at("k", "longer", 12), "a2")
        self.assertIsNone(self.db.get_at("k", "longer", 13))

    def test_delete_at_live_field_returns_true_and_removes_it(self) -> None:
        self.db.set_at_with_ttl("k", "f", "v", 1, 10)
        self.assertTrue(self.db.delete_at("k", "f", 5))
        self.assertIsNone(self.db.get_at("k", "f", 6))
        self.assertFalse(self.db.delete_at("k", "f", 7))

    def test_delete_at_expired_field_returns_false(self) -> None:
        self.db.set_at_with_ttl("k", "f", "v", 1, 2)
        self.assertFalse(self.db.delete_at("k", "f", 3))
        self.assertIsNone(self.db.get_at("k", "f", 4))

    def test_delete_at_missing_field_or_key_returns_false(self) -> None:
        self.db.set_at("k", "f", "v", 1)
        self.assertFalse(self.db.delete_at("k", "other", 2))
        self.assertFalse(self.db.delete_at("missing", "f", 3))

    def test_scan_at_excludes_expired_fields(self) -> None:
        self.db.set_at_with_ttl("A", "x", "1", 1, 5)  # expires at 6
        self.db.set_at("A", "y", "2", 2)
        self.db.set_at_with_ttl("A", "z", "3", 3, 10)  # expires at 13
        self.assertEqual(self.db.scan_at("A", 5), ["x(1)", "y(2)", "z(3)"])
        self.assertEqual(self.db.scan_at("A", 6), ["y(2)", "z(3)"])
        self.assertEqual(self.db.scan_at("A", 13), ["y(2)"])

    def test_scan_at_returns_empty_list_when_all_fields_expired(self) -> None:
        self.db.set_at_with_ttl("A", "x", "1", 1, 2)
        self.db.set_at_with_ttl("A", "y", "2", 2, 2)
        self.assertEqual(self.db.scan_at("A", 4), [])
        self.assertEqual(self.db.scan_at("missing", 5), [])

    def test_scan_by_prefix_at_excludes_expired_fields(self) -> None:
        self.db.set_at_with_ttl("A", "user_a", "1", 1, 3)  # expires at 4
        self.db.set_at("A", "user_b", "2", 2)
        self.db.set_at("A", "admin", "3", 3)
        self.assertEqual(self.db.scan_by_prefix_at("A", "user", 4), ["user_b(2)"])
        self.assertEqual(self.db.scan_by_prefix_at("A", "x", 5), [])

    def test_expired_field_can_be_set_again(self) -> None:
        self.db.set_at_with_ttl("k", "f", "v1", 1, 2)
        self.assertIsNone(self.db.get_at("k", "f", 3))
        self.db.set_at("k", "f", "v2", 4)
        self.assertEqual(self.db.get_at("k", "f", 100), "v2")
        self.assertEqual(self.db.scan_at("k", 101), ["f(v2)"])


if __name__ == "__main__":
    unittest.main()
