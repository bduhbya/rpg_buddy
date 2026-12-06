"""Cross-file integrity: folder and ID agreement, exact references and unique IDs."""
from __future__ import annotations

from ..helpers import ContractViolation
from ..models import RawDocument
from ..validation import EXAMPLES_PREFIX, DataFile
from .support import (
    EXAMPLE_CHARACTER, EXAMPLE_MANIFEST, EXAMPLE_TEMPLATE, RUNTIME_ACTIVE_MANIFEST,
    RUNTIME_ARCHIVED_MANIFEST, RUNTIME_SYSTEM, RUNTIME_TEMPLATE, ContractTestCase,
)


def set_path(document: RawDocument, path: tuple[str, ...], value: object) -> None:
    """Replace one nested value addressed by object keys."""
    for key in path[:-1]:
        document = document[key]
    document[path[-1]] = value


class IntegrityTests(ContractTestCase):
    def assert_rejected(self, files: list[DataFile], message: str) -> None:
        """Expect verification to fail with a message matching the pattern."""
        with self.assertRaisesRegex(ContractViolation, message):
            self.verifier.verify(files)

    def test_folder_and_identity_agreement(self) -> None:
        """IDs and versions inside a file must match the folders that hold it."""
        for name, path, field, value, message in (
            ('example template version', EXAMPLE_TEMPLATE, ('version',), '1.0.2',
             'template ID and version must match their folders'),
            ('runtime template ID', RUNTIME_TEMPLATE, ('id',), 'creature-other',
             'template ID and version must match their folders'),
            ('runtime template system', RUNTIME_TEMPLATE, ('system', 'id'), 'other-system',
             'template system ID must match its system folder'),
            ('archived manifest version', RUNTIME_ARCHIVED_MANIFEST, ('version',), '1.0.2',
             'system version .* must match its folder'),
            ('archived manifest ID', RUNTIME_ARCHIVED_MANIFEST, ('id',), 'other-system',
             'system ID .* must match its folder'),
        ):
            with self.subTest(scenario=name):
                self.assert_rejected(
                    self.edited(path, lambda document: set_path(document, field, value)), message,
                )

    def test_active_manifest_matches_archive(self) -> None:
        """The active manifest must be an identical copy of the archive for its version."""
        self.assert_rejected(
            self.edited(RUNTIME_ACTIVE_MANIFEST,
                        lambda document: set_path(document, ('label',), 'Changed')),
            'the active manifest must equal its archived copy',
        )
        self.assert_rejected(
            [file for file in self.files if file.path != RUNTIME_ARCHIVED_MANIFEST],
            'the active manifest must equal its archived copy',
        )

    def test_manifest_template_references(self) -> None:
        """Every listed template exists and refers back to the manifest that lists it."""
        def add_reference(document: RawDocument) -> None:
            document['templates'].append({'id': 'creature-core', 'version': '9.9.9'})

        self.assert_rejected(self.edited(EXAMPLE_MANIFEST, add_reference), 'has no template file')
        self.assert_rejected(
            self.edited(EXAMPLE_TEMPLATE,
                        lambda document: set_path(document, ('system', 'version'), '1.0.0')),
            'system reference must match the manifest that lists it',
        )

    def test_sheet_references(self) -> None:
        """A sheet's exact system and template references resolve within its bundle."""
        for name, field, value, message in (
            ('system version', ('system', 'version'), '2.0.0', 'system reference has no manifest'),
            ('system ID', ('system', 'id'), 'other-system', 'system reference has no manifest'),
            ('template version', ('template', 'version'), '2.0.0',
             'template reference must be listed in its system manifest'),
        ):
            with self.subTest(scenario=name):
                self.assert_rejected(
                    self.edited(EXAMPLE_CHARACTER,
                                lambda document: set_path(document, field, value)),
                    message,
                )

    def test_unique_sheet_ids(self) -> None:
        """Two sheets of one role in a bundle cannot share an ID."""
        copy = DataFile(f'{EXAMPLES_PREFIX}/copy.instance.json', self.document(EXAMPLE_CHARACTER))
        self.assert_rejected([*self.files, copy], 'repeats the sheet ID')

    def test_runtime_sheet_location(self) -> None:
        """A saved runtime sheet's filename, role folder and system folder match its contents."""
        sheet = self.document(EXAMPLE_CHARACTER)
        valid = DataFile(f"{RUNTIME_SYSTEM}/characters/{sheet['id']}.json", sheet)
        self.verifier.verify([*self.files, valid])
        for name, path, message in (
            ('filename', f'{RUNTIME_SYSTEM}/characters/other-id.json',
             'sheet ID must match its filename'),
            ('role folder', f"{RUNTIME_SYSTEM}/monsters/{sheet['id']}.json",
             'sheet role must match its folder'),
        ):
            with self.subTest(scenario=name):
                self.assert_rejected([*self.files, DataFile(path, sheet)], message)

    def test_unrecognized_location(self) -> None:
        """A JSON file outside the supported layout is reported rather than skipped."""
        stray = DataFile(f'{EXAMPLES_PREFIX}/notes.json', {})
        self.assert_rejected([*self.files, stray], 'not a recognized data file location')
