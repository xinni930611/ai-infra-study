"""Level 2 tests: scan / scan_by_prefix (plus Level 1 operations)."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import InMemoryDB  # noqa: E402


class TestLevel2Scan(unittest.TestCase):
    def setUp(self) -> None:
        self.db = InMemoryDB()
        self.db.set("cfg", "timeout", "30")
        self.db.set("cfg", "retries", "3")
        self.db.set("cfg", "region", "us")

    def test_scan_missing_key_returns_empty_list(self) -> None:
        self.assertEqual(self.db.scan("missing"), [])

    def test_scan_returns_all_fields_sorted_in_field_value_format(self) -> None:
        self.assertEqual(self.db.scan("cfg"), ["region(us)", "retries(3)", "timeout(30)"])

    def test_scan_uses_plain_string_ordering(self) -> None:
        for field, value in [("b", "4"), ("a2", "2"), ("B", "1"), ("a10", "3")]:
            self.db.set("order", field, value)
        # Uppercase sorts before lowercase; "a10" < "a2" character by character.
        self.assertEqual(self.db.scan("order"), ["B(1)", "a10(3)", "a2(2)", "b(4)"])

    def test_scan_reflects_overwrites_and_deletes(self) -> None:
        self.db.set("cfg", "timeout", "60")
        self.db.delete("cfg", "region")
        self.assertEqual(self.db.scan("cfg"), ["retries(3)", "timeout(60)"])

    def test_scan_after_all_fields_deleted_returns_empty_list(self) -> None:
        for field in ("timeout", "retries", "region"):
            self.assertTrue(self.db.delete("cfg", field))
        self.assertEqual(self.db.scan("cfg"), [])

    def test_scan_includes_empty_string_values(self) -> None:
        self.db.set("k", "f", "")
        self.assertEqual(self.db.scan("k"), ["f()"])

    def test_scan_by_prefix_returns_only_matching_fields_sorted(self) -> None:
        self.assertEqual(self.db.scan_by_prefix("cfg", "re"), ["region(us)", "retries(3)"])

    def test_scan_by_prefix_with_no_match_returns_empty_list(self) -> None:
        self.assertEqual(self.db.scan_by_prefix("cfg", "x"), [])

    def test_scan_by_prefix_with_empty_prefix_returns_all_fields(self) -> None:
        self.assertEqual(self.db.scan_by_prefix("cfg", ""), self.db.scan("cfg"))

    def test_scan_by_prefix_is_case_sensitive(self) -> None:
        self.db.set("cfg", "Region", "eu")
        self.assertEqual(self.db.scan_by_prefix("cfg", "R"), ["Region(eu)"])
        self.assertEqual(self.db.scan_by_prefix("cfg", "reg"), ["region(us)"])

    def test_scan_by_prefix_equal_to_full_field_name_matches_it(self) -> None:
        self.db.set("cfg", "region_backup", "eu")
        self.assertEqual(
            self.db.scan_by_prefix("cfg", "region"), ["region(us)", "region_backup(eu)"]
        )

    def test_scan_by_prefix_on_missing_key_returns_empty_list(self) -> None:
        self.assertEqual(self.db.scan_by_prefix("missing", "re"), [])


if __name__ == "__main__":
    unittest.main()
