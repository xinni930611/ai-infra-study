# Problem 1 — In-Memory Database

A CodeSignal "Industry Coding Framework"-style progressive problem. You will build a
small, record-oriented in-memory database in **four levels**. Each level builds on the
previous one, so design your Level 1 code with extension in mind.

## Rules

- **Time budget: 90 minutes total** for all four levels. A reasonable pace is
  ~10 min (L1), ~15 min (L2), ~30 min (L3), ~35 min (L4).
- **Levels unlock in order.** Read Level N+1 only after every Level N test passes.
  Each level is under its own heading below — do not scroll ahead. (In the real
  assessment, the next level is hidden until you finish the current one.)
- **Python 3.10+ standard library only.** No third-party packages.
- Edit only `solution.py`. The tests import the `InMemoryDB` class from it.
- Tests for earlier levels keep running in later levels — don't break them.
- `reference/solution.py` contains a full reference solution. Open it only **after**
  you have attempted all levels (or your 90 minutes are up), then compare designs.

## Running the tests

From this folder (`problems/p1-in-memory-db/`):

```text
python run_tests.py 1      # Level 1 only
python run_tests.py 2      # Levels 1-2
python run_tests.py        # all levels (1-4)
python run_tests.py 3 -q   # Levels 1-3, summary + failing test names only
```

The runner prints a per-level PASS/FAIL summary and exits with status 0 only if every
selected test passes. Each test file can also be run on its own, e.g.
`python -m unittest tests/test_level1.py -v`.

## Data model

The database maps a **key** to a **record**, and a record maps **fields** to **values**:

```text
"user:1" -> { "name": "Ada", "email": "ada@example.com" }
```

All keys, fields and values are strings. The empty string is a valid value.

---

## Level 1 — Basic operations

Implement:

| Method | Returns | Behavior |
| --- | --- | --- |
| `set(key, field, value)` | `None` | Create the record if missing; insert or overwrite `field`. |
| `get(key, field)` | `str` or `None` | The value, or `None` if the record or field doesn't exist. |
| `delete(key, field)` | `bool` | `True` if the field existed and was removed, else `False`. A record left with no fields disappears. |

Example:

```python
db = InMemoryDB()
db.set("user:1", "name", "Ada")
db.set("user:1", "email", "ada@example.com")
db.get("user:1", "name")      # "Ada"
db.set("user:1", "name", "Grace")
db.get("user:1", "name")      # "Grace"
db.get("user:2", "name")      # None  (no such record)
db.delete("user:1", "name")   # True
db.delete("user:1", "name")   # False (already gone)
db.delete("user:1", "email")  # True  -> "user:1" has no fields left and disappears
db.get("user:1", "email")     # None
```

Clarifications:

- `delete` on a missing key or missing field returns `False` and changes nothing.
- An empty-string value is a real value: `get` returns `""`, not `None`.

> **STOP.** Make all Level 1 tests pass (`python run_tests.py 1`) before reading Level 2.

---

## Level 2 — Scanning

Implement:

| Method | Returns | Behavior |
| --- | --- | --- |
| `scan(key)` | `list[str]` | All fields of the record as `"field(value)"`, sorted by field name. `[]` if the record doesn't exist. |
| `scan_by_prefix(key, prefix)` | `list[str]` | Same format and order, only fields whose name starts with `prefix`. |

Example:

```python
db.set("cfg", "timeout", "30")
db.set("cfg", "retries", "3")
db.set("cfg", "region", "us")
db.scan("cfg")                  # ["region(us)", "retries(3)", "timeout(30)"]
db.scan_by_prefix("cfg", "re")  # ["region(us)", "retries(3)"]
db.scan_by_prefix("cfg", "x")   # []
db.scan("missing")              # []
```

Clarifications:

- "Sorted lexicographically" means Python's default string ordering (by code point):
  uppercase sorts before lowercase, and `"a10"` sorts before `"a2"`.
- Prefix matching is case-sensitive. The empty prefix matches every field. A prefix
  equal to a whole field name matches that field.
- An empty-string value is rendered as `"field()"`.

> **STOP.** Make all Level 1–2 tests pass (`python run_tests.py 2`) before reading Level 3.

---

## Level 3 — Timestamps and TTL

Every operation now also has a timestamped form. Timestamps are integers and
**strictly increase** across calls. A field may have a time-to-live (TTL).

| Method | Returns | Behavior |
| --- | --- | --- |
| `set_at(key, field, value, timestamp)` | `None` | Like `set`. The field has **no** TTL — this clears any TTL the field previously had. |
| `set_at_with_ttl(key, field, value, timestamp, ttl)` | `None` | Like `set`, but the field is visible only for timestamps in `[timestamp, timestamp + ttl)`. |
| `get_at(key, field, timestamp)` | `str` or `None` | Like `get`, evaluated at `timestamp`. |
| `delete_at(key, field, timestamp)` | `bool` | Like `delete`, evaluated at `timestamp`. |
| `scan_at(key, timestamp)` | `list[str]` | Like `scan`, evaluated at `timestamp`. |
| `scan_by_prefix_at(key, prefix, timestamp)` | `list[str]` | Like `scan_by_prefix`, evaluated at `timestamp`. |

An **expired** field behaves exactly as if it does not exist.

Example:

```python
db.set_at_with_ttl("A", "x", "1", 1, 5)  # visible at 1..5, expired from 6 on
db.set_at("A", "y", "2", 2)
db.get_at("A", "x", 5)                   # "1"
db.scan_at("A", 6)                       # ["y(2)"]  (x expired at 1 + 5 = 6)
db.delete_at("A", "x", 7)                # False (expired)
db.set_at_with_ttl("A", "y", "3", 8, 2)  # y now expires at 10
db.set_at("A", "y", "4", 9)              # TTL cleared
db.get_at("A", "y", 100)                 # "4"
```

Clarifications:

- `ttl` is a positive integer. The field is **expired at exactly** `timestamp + ttl`.
- Overwriting a field with `set_at_with_ttl` replaces both its value and its expiry
  (the new TTL counts from the new timestamp — it may extend or shorten the lifetime).
- `delete_at` on an expired field returns `False`.
- A record whose fields are all expired behaves as nonexistent (`scan_at` returns `[]`).
- Setting an expired field again creates it fresh.
- The untimed Level 1–2 methods must keep passing their own tests. They ignore time
  entirely; the tests never mix untimed calls with timestamped/TTL data.

> **STOP.** Make all Level 1–3 tests pass (`python run_tests.py 3`) before reading Level 4.

---

## Level 4 — Backup and restore

| Method | Returns | Behavior |
| --- | --- | --- |
| `backup(timestamp)` | `int` | Snapshot the database as of `timestamp`. For each field with a TTL, store its **remaining** TTL (not its absolute expiry). Returns the number of records that have at least one non-expired field. |
| `restore(timestamp, timestamp_to_restore)` | `None` | Replace the current database with the **latest backup taken at or before** `timestamp_to_restore`. A restored field with a TTL gets the new expiry `timestamp + remaining_ttl`. |

`timestamp` is the time of the operation (and follows the strictly-increasing rule);
`timestamp_to_restore` refers to a moment in the past. You may assume a qualifying
backup always exists.

Example:

```python
db.set_at_with_ttl("A", "x", "1", 1, 10)  # expires at 11
db.set_at("A", "y", "2", 2)
db.set_at_with_ttl("B", "z", "3", 3, 2)   # expires at 5
db.backup(6)               # 1  (B has no live fields; A.x stored with remaining TTL 11 - 6 = 5)
db.delete_at("A", "y", 7)  # True
db.set_at("C", "w", "4", 8)
db.restore(20, 6)          # the DB becomes the backup taken at 6
db.scan_at("A", 21)        # ["x(1)", "y(2)"]  (x now expires at 20 + 5 = 25)
db.get_at("C", "w", 22)    # None
db.get_at("A", "x", 24)    # "1"
db.get_at("A", "x", 25)    # None
```

Clarifications:

- Fields already expired at the backup time (including those expiring **exactly** at it)
  are not part of the backup; records with no live fields are omitted and not counted.
- Fields without a TTL stay TTL-free after a restore.
- `timestamp_to_restore` equal to a backup's timestamp selects that backup.
- A backup is an immutable snapshot: changes made after it (or after restoring it) never
  alter it. Restoring does not consume or delete any backup — the same backup can be
  restored many times, and backups newer than `timestamp_to_restore` stay available.
- The reference solution raises `ValueError` if no qualifying backup exists; the tests
  never exercise that case.
