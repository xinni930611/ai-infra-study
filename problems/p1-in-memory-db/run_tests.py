"""Run the unit tests for levels 1..LEVEL and print a per-level summary.

Usage (from this folder):
    python run_tests.py          # levels 1-4
    python run_tests.py 2        # levels 1-2
    python run_tests.py 3 -q     # levels 1-3, summary only

Exit status is 0 only if every selected test passes.
"""

from __future__ import annotations

import argparse
import io
import sys
import unittest
from pathlib import Path

PROBLEM_DIR = Path(__file__).resolve().parent
TESTS_DIR = PROBLEM_DIR / "tests"
MAX_LEVEL = 4


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run the tests for levels 1..LEVEL.")
    parser.add_argument(
        "level",
        nargs="?",
        type=int,
        default=MAX_LEVEL,
        choices=range(1, MAX_LEVEL + 1),
        metavar="LEVEL",
        help=f"highest level to test, 1-{MAX_LEVEL} (default: {MAX_LEVEL})",
    )
    parser.add_argument(
        "-q", "--quiet", action="store_true", help="only print the per-level summary"
    )
    return parser.parse_args(argv)


def load_level(level: int) -> unittest.TestSuite:
    return unittest.TestLoader().discover(
        start_dir=str(TESTS_DIR),
        pattern=f"test_level{level}.py",
        top_level_dir=str(TESTS_DIR),
    )


def run_level(level: int, quiet: bool) -> unittest.TestResult:
    stream = io.StringIO() if quiet else sys.stdout
    if not quiet:
        print(f"\n{'=' * 24} Level {level} {'=' * 24}", flush=True)
    runner = unittest.TextTestRunner(stream=stream, verbosity=1 if quiet else 2)
    return runner.run(load_level(level))


def describe(result: unittest.TestResult) -> tuple[bool, str]:
    total = result.testsRun
    failures, errors = len(result.failures), len(result.errors)
    passed = total - failures - errors - len(result.skipped)
    ok = total > 0 and failures == 0 and errors == 0
    detail = f"{passed}/{total} tests passed"
    if total == 0:
        detail = "no tests found"
    elif not ok:
        detail += f" ({failures} failed, {errors} errored)"
    return ok, detail


def main(argv: list[str]) -> int:
    args = parse_args(argv)
    for path in (PROBLEM_DIR, TESTS_DIR):
        if str(path) not in sys.path:
            sys.path.insert(0, str(path))

    results = {level: run_level(level, args.quiet) for level in range(1, args.level + 1)}

    print(f"\n{'=' * 22} Summary {'=' * 22}")
    all_ok = True
    grand_total = grand_passed = 0
    for level, result in results.items():
        ok, detail = describe(result)
        all_ok &= ok
        grand_total += result.testsRun
        grand_passed += result.testsRun - len(result.failures) - len(result.errors) - len(result.skipped)
        print(f"Level {level}: {'PASS' if ok else 'FAIL'}  {detail}")
        if args.quiet:
            for test, _ in result.failures + result.errors:
                print(f"    - {test.id()}")
    print("-" * 53)
    print(f"Total: {grand_passed}/{grand_total} tests passed")
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
