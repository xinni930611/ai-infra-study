"""Level 4 tests: backup / restore (plus Level 3 timestamped operations).

The first argument of every call is the operation timestamp and strictly
increases within each test. ``timestamp_to_restore`` refers to a past moment.
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import InMemoryDB  # noqa: E402


class TestLevel4BackupRestore(unittest.TestCase):
    def setUp(self) -> None:
        self.db = InMemoryDB()

    def test_backup_of_empty_db_returns_zero_and_restores_to_empty(self) -> None:
        self.assertEqual(self.db.backup(1), 0)
        self.db.set_at("k", "f", "v", 2)
        self.assertIsNone(self.db.restore(3, 1))
        self.assertEqual(self.db.scan_at("k", 4), [])

    def test_backup_counts_records_not_fields(self) -> None:
        self.db.set_at("A", "x", "1", 1)
        self.db.set_at("A", "y", "2", 2)
        self.db.set_at("B", "z", "3", 3)
        self.assertEqual(self.db.backup(4), 2)

    def test_backup_ignores_records_whose_fields_are_all_expired(self) -> None:
        self.db.set_at_with_ttl("A", "x", "1", 1, 2)  # expires at 3
        self.db.set_at("B", "y", "2", 2)
        self.db.set_at_with_ttl("C", "z", "3", 3, 10)  # expires at 13
        self.assertEqual(self.db.backup(4), 2)
        self.db.restore(5, 4)
        self.assertEqual(self.db.scan_at("A", 6), [])
        self.assertEqual(self.db.scan_at("B", 7), ["y(2)"])

    def test_restore_replaces_current_state(self) -> None:
        self.db.set_at("A", "x", "1", 1)
        self.db.set_at("A", "y", "2", 2)
        self.assertEqual(self.db.backup(3), 1)
        self.assertTrue(self.db.delete_at("A", "y", 4))
        self.db.set_at("A", "x", "changed", 5)
        self.db.set_at("C", "w", "4", 6)
        self.db.restore(7, 3)
        self.assertEqual(self.db.scan_at("A", 8), ["x(1)", "y(2)"])
        self.assertIsNone(self.db.get_at("C", "w", 9))

    def test_restore_uses_latest_backup_at_or_before_target(self) -> None:
        self.db.set_at("k", "f", "v1", 1)
        self.db.backup(2)
        self.db.set_at("k", "f", "v2", 3)
        self.db.backup(4)
        self.db.set_at("k", "f", "v3", 5)
        self.db.backup(6)
        self.db.set_at("k", "f", "v4", 7)
        self.db.restore(8, 5)  # backups at 2, 4, 6 -> picks the one at 4
        self.assertEqual(self.db.get_at("k", "f", 9), "v2")
        self.db.restore(10, 100)  # picks the latest one, at 6
        self.assertEqual(self.db.get_at("k", "f", 11), "v3")

    def test_restore_target_equal_to_backup_timestamp_includes_that_backup(self) -> None:
        self.db.set_at("k", "f", "v1", 1)
        self.db.backup(2)
        self.db.set_at("k", "f", "v2", 3)
        self.db.backup(4)
        self.db.set_at("k", "f", "v3", 5)
        self.db.restore(6, 4)
        self.assertEqual(self.db.get_at("k", "f", 7), "v2")
        self.db.restore(8, 3)
        self.assertEqual(self.db.get_at("k", "f", 9), "v1")

    def test_restored_ttl_uses_remaining_ttl_from_backup_time(self) -> None:
        self.db.set_at_with_ttl("A", "x", "1", 1, 10)  # expires at 11
        self.db.backup(5)  # remaining ttl = 11 - 5 = 6
        self.db.restore(20, 5)  # new expiry = 20 + 6 = 26
        self.assertEqual(self.db.get_at("A", "x", 21), "1")
        self.assertEqual(self.db.get_at("A", "x", 25), "1")
        self.assertIsNone(self.db.get_at("A", "x", 26))

    def test_fields_without_ttl_stay_permanent_after_restore(self) -> None:
        self.db.set_at("A", "x", "1", 1)
        self.db.set_at_with_ttl("A", "y", "2", 2, 5)  # expires at 7
        self.assertEqual(self.db.backup(3), 1)  # y has 4 remaining
        self.db.restore(10, 3)  # y now expires at 14
        self.assertEqual(self.db.scan_at("A", 13), ["x(1)", "y(2)"])
        self.assertEqual(self.db.scan_at("A", 14), ["x(1)"])
        self.assertEqual(self.db.get_at("A", "x", 10_000), "1")

    def test_field_expiring_exactly_at_backup_time_is_not_backed_up(self) -> None:
        self.db.set_at_with_ttl("A", "x", "1", 1, 4)  # expires at 5
        self.db.set_at_with_ttl("B", "y", "2", 2, 10)  # expires at 12
        self.assertEqual(self.db.backup(5), 1)
        self.db.restore(6, 5)  # B.y: remaining 7 -> expires at 13
        self.assertIsNone(self.db.get_at("A", "x", 7))
        self.assertEqual(self.db.get_at("B", "y", 12), "2")
        self.assertIsNone(self.db.get_at("B", "y", 13))

    def test_backup_is_unaffected_by_later_changes(self) -> None:
        self.db.set_at("A", "x", "1", 1)
        self.db.backup(2)
        self.db.set_at("A", "x", "2", 3)
        self.db.set_at("A", "y", "new", 4)
        self.assertTrue(self.db.delete_at("A", "x", 5))
        self.db.restore(6, 2)
        self.assertEqual(self.db.scan_at("A", 7), ["x(1)"])

    def test_same_backup_can_be_restored_multiple_times(self) -> None:
        self.db.set_at_with_ttl("A", "x", "1", 1, 10)  # expires at 11
        self.db.set_at("A", "y", "2", 2)
        self.assertEqual(self.db.backup(3), 1)  # x has 8 remaining
        self.db.restore(4, 3)  # x expires at 12
        self.assertTrue(self.db.delete_at("A", "y", 5))
        self.db.set_at("A", "z", "3", 6)
        self.db.restore(20, 3)  # x expires at 28; y is back; z is gone
        self.assertEqual(self.db.scan_at("A", 21), ["x(1)", "y(2)"])
        self.assertEqual(self.db.get_at("A", "x", 27), "1")
        self.assertIsNone(self.db.get_at("A", "x", 28))

    def test_restore_keeps_newer_backups_available(self) -> None:
        self.db.set_at("k", "f", "v1", 1)
        self.db.backup(2)
        self.db.set_at("k", "f", "v2", 3)
        self.db.backup(4)
        self.db.restore(5, 2)
        self.assertEqual(self.db.get_at("k", "f", 6), "v1")
        self.db.restore(7, 4)
        self.assertEqual(self.db.get_at("k", "f", 8), "v2")
        self.assertEqual(self.db.backup(9), 1)


if __name__ == "__main__":
    unittest.main()
