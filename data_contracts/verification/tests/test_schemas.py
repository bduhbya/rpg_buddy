"""Schema validity, conformance of every data file and strict JSON parsing."""
from __future__ import annotations

import json
import re
import shutil
import tempfile
from collections import Counter
from pathlib import Path

from ..helpers import ContractViolation, display_path, parse_json, read_json
from ..models import DOCUMENT_KINDS, DOCUMENT_SCHEMA_VERSION, DocumentKind, RawDocument
from ..validation import SCHEMA_DIRECTORY, ContractVerifier, locate
from .support import (
    EXAMPLE_CHARACTER, EXAMPLE_MANIFEST, EXAMPLE_MONSTER, EXAMPLE_TEMPLATE, ContractTestCase,
)


class SchemaTests(ContractTestCase):
    def test_schema_and_fixture_links(self) -> None:
        """Every example and runtime-library file conforms and the files agree with one another."""
        self.verifier.verify(self.files)
        found = Counter(
            (location.bundle.split(':')[0], location.kind, location.placement)
            for location in (locate(file.path) for file in self.files)
        )
        self.assertEqual(found[('examples', 'system', 'example')], 1)
        self.assertEqual(found[('examples', 'template', 'example')], 1)
        self.assertEqual(found[('examples', 'instance', 'example')], 2)
        self.assertEqual(found[('runtime', 'system', 'active')], 1)
        self.assertEqual(found[('runtime', 'system', 'archive')], 1)
        self.assertEqual(found[('runtime', 'template', 'runtime')], 1)

    def test_invalid_schema(self) -> None:
        """The verifier rejects an invalid or missing schema and names the schema file."""
        for kind in DOCUMENT_KINDS:
            with self.subTest(schema=kind), tempfile.TemporaryDirectory() as temporary:
                directory = Path(temporary)
                for name in DOCUMENT_KINDS:
                    shutil.copy(SCHEMA_DIRECTORY / f'{name}.schema.json', directory)
                broken = directory / f'{kind}.schema.json'
                schema = read_json(broken)
                schema['properties']['id']['type'] = 42
                broken.write_text(json.dumps(schema), encoding='utf-8')
                with self.assertRaisesRegex(
                    ContractViolation, rf'^{re.escape(str(broken))}: invalid JSON Schema at ',
                ):
                    ContractVerifier(directory)
        with tempfile.TemporaryDirectory() as temporary:
            directory = Path(temporary)
            for name in ('system', 'template'):
                shutil.copy(SCHEMA_DIRECTORY / f'{name}.schema.json', directory)
            with self.assertRaisesRegex(ContractViolation, 'expected exactly the system, template'):
                ContractVerifier(directory)

    def assert_schema_rejects(self, kind: DocumentKind, path: str, document: RawDocument) -> None:
        """Expect a schema violation whose message names the file."""
        with self.assertRaisesRegex(ContractViolation, rf'^{path}: {kind} schema violation'):
            self.verifier.validate_document(kind, document, path)

    def test_instance_schema_rejections(self) -> None:
        """Representative malformed sheets fail schema conformance."""
        def trait(**effect: object) -> RawDocument:
            return {
                'id': 'custom', 'category': 'trait', 'label': 'Custom', 'description': '',
                'effects': [{'op': 'multiply', 'target': 'toughnessBonus', 'factor': 2, **effect}],
            }

        cases: list[tuple[str, str, object]] = [
            ('unsupported old schema', 'schemaVersion', 1),
            ('unsupported new schema', 'schemaVersion', 3),
            ('unknown root property', 'kind', 'character'),
            ('unsupported role', 'role', 'voidship'),
            ('blank display name', 'displayName', '  '),
            ('blank career', 'career', ' '),
            ('non-Z time zone', 'modifiedAt', '2026-10-28T18:00:00+00:00'),
            ('empty value map', 'values', {}),
            ('empty result map', 'derived', {}),
            ('field ID with trailing newline', 'values', {'toughness\n': 40}),
            ('metadata not an object', 'metadata', 'notes'),
            ('closed metadata', 'metadata', {'execute': 'code'}),
            ('blank metadata reference', 'metadata', {'sourceRegisterRefs': [' ']}),
            ('unsupported effect operation', 'entries', [trait(op='execute')]),
            ('extra effect property', 'entries', [trait(expression={'op': 'constant'})]),
        ]
        cases += [(f'factor {factor!r}', 'entries', [trait(factor=factor)])
                  for factor in (0, -1, 1.5, '2', True, None, 2**53)]
        cases += [(f'value {value!r}', 'values', {'agility': value})
                  for value in (None, '34', 34.5, True)]
        for name, key, value in cases:
            with self.subTest(scenario=name):
                document = self.document(EXAMPLE_CHARACTER)
                if key == 'values' and name.startswith('value '):
                    document['values'].update(value)
                else:
                    document[key] = value
                self.assert_schema_rejects('instance', EXAMPLE_CHARACTER, document)
        for key in ('derived', 'presentation', 'entries'):
            with self.subTest(missing=key):
                document = self.document(EXAMPLE_MONSTER)
                del document[key]
                self.assert_schema_rejects('instance', EXAMPLE_MONSTER, document)

    def test_definition_schema_rejections(self) -> None:
        """Representative malformed manifests and templates fail schema conformance."""
        for name, key, value in (
            ('unsupported schema', 'schemaVersion', 1),
            ('retired template kind', 'kind', 'monster'),
            ('repeated modifier target', 'modifierTargets', ['strengthBonus', 'strengthBonus']),
            ('closed metadata', 'metadata', {'execute': 'code'}),
        ):
            with self.subTest(template=name):
                document = self.document(EXAMPLE_TEMPLATE)
                document[key] = value
                self.assert_schema_rejects('template', EXAMPLE_TEMPLATE, document)
        with self.subTest(template='field ID with trailing newline'):
            renamed = json.dumps(self.document(EXAMPLE_TEMPLATE)).replace(
                json.dumps('toughness'), json.dumps('toughness\n'),
            )
            self.assert_schema_rejects('template', EXAMPLE_TEMPLATE, json.loads(renamed))
        system_cases: list[tuple[str, str, object]] = [
            ('unsupported schema', 'schemaVersion', 1),
            ('missing template list', 'templates', None),
            ('lowercase source hash', 'source', {'designation': 'RT01', 'isbn': '1', 'sha256': 'a' * 64}),
        ]
        for name, key, replacement in system_cases:
            with self.subTest(system=name):
                document = self.document(EXAMPLE_MANIFEST)
                if replacement is None:
                    del document[key]
                else:
                    document[key] = replacement
                self.assert_schema_rejects('system', EXAMPLE_MANIFEST, document)

    def test_invalid_json(self) -> None:
        """Reject duplicate object keys, NaN, Infinity and malformed JSON."""
        cases: list[tuple[str, str]] = [
            ('duplicate key', '{"a":1,"a":2}'), ('NaN', '{"a":NaN}'),
            ('Infinity', '{"a":Infinity}'), ('malformed', '{broken'),
        ]
        for name, text in cases:
            with self.subTest(scenario=name):
                with self.assertRaises((ContractViolation, json.JSONDecodeError)):
                    parse_json(text)

    def test_invalid_json_file_is_named(self) -> None:
        """A data file that is not strict JSON fails with a message naming the file."""
        for name, text in (('malformed', '{broken'), ('duplicate key', '{"a":1,"a":2}'),
                           ('not an object', '[]')):
            with self.subTest(scenario=name), tempfile.TemporaryDirectory() as temporary:
                path = Path(temporary) / 'broken.json'
                path.write_text(text, encoding='utf-8')
                with self.assertRaisesRegex(ContractViolation, rf'^{re.escape(str(path))}: '):
                    read_json(path)
        with self.subTest(scenario='repository-relative name'):
            self.assertEqual(display_path(SCHEMA_DIRECTORY / 'system.schema.json'),
                             f'data_contracts/v{DOCUMENT_SCHEMA_VERSION}/system.schema.json')
