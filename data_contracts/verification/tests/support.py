"""Shared fixtures and builders, including deliberately malformed data files.

RawDocument is appropriate here because rejection tests must construct invalid
shapes. Each test receives its own deep copies of the discovered files.
"""
from __future__ import annotations

import copy
import unittest
from collections.abc import Callable

from ..models import RawDocument
from ..validation import EXAMPLES_PREFIX, RUNTIME_PREFIX, ContractVerifier, DataFile, discover_data_files

EXAMPLE_MANIFEST = f'{EXAMPLES_PREFIX}/system.json'
EXAMPLE_TEMPLATE = f'{EXAMPLES_PREFIX}/templates/creature-core/1.0.1/template.json'
EXAMPLE_CHARACTER = f'{EXAMPLES_PREFIX}/explorator.instance.json'
EXAMPLE_MONSTER = f'{EXAMPLES_PREFIX}/ork-freebooter.instance.json'
RUNTIME_SYSTEM = f'{RUNTIME_PREFIX}/rogue-trader'
RUNTIME_ACTIVE_MANIFEST = f'{RUNTIME_SYSTEM}/system.json'
RUNTIME_ARCHIVED_MANIFEST = f'{RUNTIME_SYSTEM}/manifests/1.0.1/system.json'
RUNTIME_TEMPLATE = f'{RUNTIME_SYSTEM}/templates/creature-core/1.0.1/template.json'


class ContractTestCase(unittest.TestCase):
    """Shared fixtures only; test methods live in the focused test modules."""
    verifier: ContractVerifier
    discovered: list[DataFile]
    files: list[DataFile]

    @classmethod
    def setUpClass(cls) -> None:
        cls.verifier = ContractVerifier()
        cls.discovered = discover_data_files()

    def setUp(self) -> None:
        # Each case gets its own copies, so order cannot change the fixtures.
        self.files = copy.deepcopy(self.discovered)

    def document(self, path: str) -> RawDocument:
        """Return a copy of the discovered document at a repository-relative path."""
        return copy.deepcopy(next(file.document for file in self.discovered if file.path == path))

    def edited(self, path: str, edit: Callable[[RawDocument], None]) -> list[DataFile]:
        """Return the discovered files with one document changed by the edit callback."""
        files = []
        for file in self.files:
            if file.path == path:
                document = copy.deepcopy(file.document)
                edit(document)
                file = DataFile(path, document)
            files.append(file)
        return files
