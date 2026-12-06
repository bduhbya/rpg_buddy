"""Combine focused test classes while preserving the original CLI selectors."""
from __future__ import annotations

import unittest

from .tests import test_integrity, test_schemas


class ContractTests(
    test_schemas.SchemaTests,
    test_integrity.IntegrityTests,
):
    """Compatibility suite: every focused scenario is inherited exactly once."""


def main() -> None:
    """Keep unittest flags and selectors such as ContractTests.test_schema_and_fixture_links."""
    unittest.main(module=__name__, verbosity=2)
