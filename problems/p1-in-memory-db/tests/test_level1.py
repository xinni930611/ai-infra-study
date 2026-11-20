"""Level 1 tests: set / get / delete."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from solution import InMemoryDB  # noqa: E402


class TestLevel1BasicOperations(unittest.TestCase):
    def setUp(self) -> None:
        self.db = InMemoryDB()

    def test_get_on_missing_key_returns_none(self) -> None:
        self.assertIsNone(self.db.get("missing", "field"))

    def test_set_returns_none_and_get_returns_value(self) -> None:
        self.assertIsNone(self.db.set("user:1", "name", "Ada"))
        self.assertEqual(self.db.get("user:1", "name"), "Ada")

    def test_set_overwrites_existing_field(self) -> None:
        self.db.set("user:1", "name", "Ada")
        self.db.set("user:1", "name", "Grace")
        self.assertEqual(self.db.get("user:1", "name"), "Grace")

    def test_get_missing_field_on_existing_record_returns_none(self) -> None:
        self.db.set("user:1", "name", "Ada")
        self.assertIsNone(self.db.get("user:1", "email"))

    def test_fields_in_one_record_are_independent(self) -> None:
        self.db.set("user:1", "name", "Ada")
        self.db.set("user:1", "email", "ada@example.com")
        self.db.set("user:1", "name", "Grace")
        self.assertEqual(self.db.get("user:1", "name"), "Grace")
        self.assertEqual(self.db.get("user:1", "email"), "ada@example.com")

    def test_same_field_name_in_different_keys_is_isolated(self) -> None:
        self.db.set("user:1", "name", "Ada")
        self.db.set("user:2", "name", "Alan")
        self.assertEqual(self.db.get("user:1", "name"), "Ada")
        self.assertEqual(self.db.get("user:2", "name"), "Alan")

    def test_empty_string_value_is_stored_and_distinct_from_missing(self) -> None:
        self.db.set("k", "f", "")
        self.assertEqual(self.db.get("k", "f"), "")
        self.assertTrue(self.db.delete("k", "f"))

    def test_delete_existing_field_returns_true_and_removes_only_that_field(self) -> None:
        self.db.set("user:1", "name", "Ada")
        self.db.set("user:1", "email", "ada@example.com")
        self.assertTrue(self.db.delete("user:1", "name"))
        self.assertIsNone(self.db.get("user:1", "name"))
        self.assertEqual(self.db.get("user:1", "email"), "ada@example.com")

    def test_delete_missing_field_or_missing_key_returns_false(self) -> None:
        self.db.set("user:1", "name", "Ada")
        self.assertFalse(self.db.delete("user:1", "email"))
        self.assertFalse(self.db.delete("user:2", "name"))
        self.assertEqual(self.db.get("user:1", "name"), "Ada")

    def test_delete_twice_returns_false_the_second_time(self) -> None:
        self.db.set("k", "f", "v")
        self.assertTrue(self.db.delete("k", "f"))
        self.assertFalse(self.db.delete("k", "f"))

    def test_record_disappears_after_last_field_deleted_and_key_can_be_reused(self) -> None:
        self.db.set("k", "a", "1")
        self.assertTrue(self.db.delete("k", "a"))
        self.assertIsNone(self.db.get("k", "a"))
        self.db.set("k", "b", "2")
        self.assertEqual(self.db.get("k", "b"), "2")
        self.assertIsNone(self.db.get("k", "a"))


if __name__ == "__main__":
    unittest.main()
