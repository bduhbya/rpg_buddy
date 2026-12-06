"""Data-integrity checks for the contract schemas and every authored data file.

The verifier checks that each schema is a valid JSON Schema, that every example
and runtime-library data file conforms to its schema, and that files agree with
one another: folder names match IDs and versions, exact references resolve, and
IDs are unique. Contract rules inside a single document, such as section
membership, expression types or effect conflicts, belong to the TypeScript
validators in src/domain and their Vitest suites.
"""
from __future__ import annotations

import re
from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from pathlib import Path
from typing import Final, cast

from jsonschema import Draft202012Validator, SchemaError, ValidationError

from .helpers import DATA_CONTRACTS, REPOSITORY, ContractViolation, display_path, read_json, require
from .models import (
    DOCUMENT_KINDS, DOCUMENT_SCHEMA_VERSION, DefinitionReference, DocumentKind, Instance,
    Manifest, RawDocument, Template,
)

SCHEMA_DIRECTORY: Final = DATA_CONTRACTS / f'v{DOCUMENT_SCHEMA_VERSION}'
EXAMPLES_DIRECTORY: Final = DATA_CONTRACTS / 'examples' / f'v{DOCUMENT_SCHEMA_VERSION}'
RUNTIME_SYSTEMS_DIRECTORY: Final = REPOSITORY / 'runtime-library' / 'RPG_systems'
EXAMPLES_PREFIX: Final = EXAMPLES_DIRECTORY.relative_to(REPOSITORY).as_posix()
RUNTIME_PREFIX: Final = RUNTIME_SYSTEMS_DIRECTORY.relative_to(REPOSITORY).as_posix()
EXAMPLES_BUNDLE: Final = 'examples'
ROLE_DIRECTORIES: Final = {'characters': 'character', 'monsters': 'monster'}

# Each supported data file location, relative to the repository root with forward slashes.
EXAMPLE_MANIFEST_PATH_PATTERN: Final = re.compile(rf'^{re.escape(EXAMPLES_PREFIX)}/system\.json$')
EXAMPLE_TEMPLATE_PATH_PATTERN: Final = re.compile(
    rf'^{re.escape(EXAMPLES_PREFIX)}/templates/(?P<id>[^/]+)/(?P<version>[^/]+)/template\.json$'
)
EXAMPLE_INSTANCE_PATH_PATTERN: Final = re.compile(
    rf'^{re.escape(EXAMPLES_PREFIX)}/[^/]+\.instance\.json$'
)
RUNTIME_ACTIVE_MANIFEST_PATH_PATTERN: Final = re.compile(
    rf'^{re.escape(RUNTIME_PREFIX)}/(?P<system>[^/]+)/system\.json$'
)
RUNTIME_ARCHIVED_MANIFEST_PATH_PATTERN: Final = re.compile(
    rf'^{re.escape(RUNTIME_PREFIX)}/(?P<system>[^/]+)/manifests/(?P<version>[^/]+)/system\.json$'
)
RUNTIME_TEMPLATE_PATH_PATTERN: Final = re.compile(
    rf'^{re.escape(RUNTIME_PREFIX)}/(?P<system>[^/]+)/templates/(?P<id>[^/]+)/(?P<version>[^/]+)/template\.json$'
)
RUNTIME_INSTANCE_PATH_PATTERN: Final = re.compile(
    rf'^{re.escape(RUNTIME_PREFIX)}/(?P<system>[^/]+)/(?P<directory>characters|monsters)/(?P<id>[^/]+)\.json$'
)


@dataclass(frozen=True)
class DataFile:
    """A parsed data file and its repository-relative path with forward slashes."""
    path: str
    document: RawDocument


@dataclass(frozen=True)
class Location:
    """What a data file's path says about it: document kind, bundle and folder names."""
    kind: DocumentKind
    bundle: str
    placement: str
    names: Mapping[str, str]


def locate(path: str) -> Location:
    """Classify a data file by its path, rejecting files outside the supported layout."""
    if EXAMPLE_MANIFEST_PATH_PATTERN.match(path):
        return Location('system', EXAMPLES_BUNDLE, 'example', {})
    if match := EXAMPLE_TEMPLATE_PATH_PATTERN.match(path):
        return Location('template', EXAMPLES_BUNDLE, 'example', match.groupdict())
    if EXAMPLE_INSTANCE_PATH_PATTERN.match(path):
        return Location('instance', EXAMPLES_BUNDLE, 'example', {})
    if match := RUNTIME_ACTIVE_MANIFEST_PATH_PATTERN.match(path):
        return Location('system', f"runtime:{match['system']}", 'active', match.groupdict())
    if match := RUNTIME_ARCHIVED_MANIFEST_PATH_PATTERN.match(path):
        return Location('system', f"runtime:{match['system']}", 'archive', match.groupdict())
    if match := RUNTIME_TEMPLATE_PATH_PATTERN.match(path):
        return Location('template', f"runtime:{match['system']}", 'runtime', match.groupdict())
    if match := RUNTIME_INSTANCE_PATH_PATTERN.match(path):
        return Location('instance', f"runtime:{match['system']}", 'runtime', match.groupdict())
    raise ContractViolation(f'{path}: not a recognized data file location')


def discover_data_files() -> list[DataFile]:
    """Read every JSON file under the examples and runtime-library roots in path order."""
    paths = [
        *EXAMPLES_DIRECTORY.rglob('*.json'),
        *(RUNTIME_SYSTEMS_DIRECTORY.rglob('*.json') if RUNTIME_SYSTEMS_DIRECTORY.is_dir() else []),
    ]
    return [
        DataFile(path.relative_to(REPOSITORY).as_posix(), read_json(path)) for path in sorted(paths)
    ]


def _reference(document: DefinitionReference | Manifest | Template) -> tuple[str, str]:
    """Return a document's or reference's exact ID and version pair."""
    return (document['id'], document['version'])


@dataclass
class _Bundle:
    """The manifests, templates and sheets that may refer to one another."""
    manifests: dict[tuple[str, str], tuple[str, Manifest]]
    templates: dict[tuple[str, str, str], tuple[str, Template]]
    instances: list[tuple[str, Instance]]
    active: list[tuple[str, RawDocument]]


class ContractVerifier:
    """Validate schemas, schema conformance and cross-file integrity without contract semantics."""

    def __init__(self, schema_directory: Path = SCHEMA_DIRECTORY) -> None:
        """Load and check the schemas; tests may point at a temporary schema directory."""
        schema_paths = sorted(schema_directory.glob('*.schema.json'))
        require(
            [path.name for path in schema_paths]
            == sorted(f'{kind}.schema.json' for kind in DOCUMENT_KINDS),
            f'{display_path(schema_directory)}: expected exactly the system, template and instance schemas',
        )
        self.validators: dict[DocumentKind, Draft202012Validator] = {}
        for kind in DOCUMENT_KINDS:
            path = schema_directory / f'{kind}.schema.json'
            schema = read_json(path)
            # Reject an invalid schema before any data file is checked against it.
            try:
                Draft202012Validator.check_schema(schema)
            except SchemaError as error:
                raise ContractViolation(
                    f'{display_path(path)}: invalid JSON Schema at '
                    f'{error.json_path}: {error.message}'
                ) from error
            self.validators[kind] = Draft202012Validator(schema)

    def validate_document(self, kind: DocumentKind, document: RawDocument, path: str) -> None:
        """Validate one document against its schema, naming the file and location on failure."""
        try:
            self.validators[kind].validate(document)
        except ValidationError as error:
            raise ContractViolation(
                f'{path}: {kind} schema violation at {error.json_path}: {error.message}'
            ) from error

    def verify(self, files: Iterable[DataFile]) -> None:
        """Check every file against its schema, then check the files against one another."""
        bundles: dict[str, _Bundle] = {}
        for file in files:
            location = locate(file.path)
            self.validate_document(location.kind, file.document, file.path)
            bundle = bundles.setdefault(location.bundle, _Bundle({}, {}, [], []))
            self._index(file, location, bundle)
        for name, bundle in bundles.items():
            self._check_references(name, bundle)

    def _index(self, file: DataFile, location: Location, bundle: _Bundle) -> None:
        """Check that a file's folder names agree with its IDs, then record it in its bundle."""
        path, names = file.path, location.names
        if location.kind == 'system':
            manifest = cast(Manifest, file.document)
            if 'system' in names:
                require(manifest['id'] == names['system'],
                        f"{path}: system ID {manifest['id']!r} must match its folder")
            if location.placement == 'active':
                bundle.active.append((path, file.document))
                return
            if 'version' in names:
                require(manifest['version'] == names['version'],
                        f"{path}: system version {manifest['version']!r} must match its folder")
            system_key = _reference(manifest)
            require(system_key not in bundle.manifests, f'{path}: repeats system {system_key}')
            bundle.manifests[system_key] = (path, manifest)
        elif location.kind == 'template':
            template = cast(Template, file.document)
            require(_reference(template) == (names['id'], names['version']),
                    f'{path}: template ID and version must match their folders')
            if 'system' in names:
                require(template['system']['id'] == names['system'],
                        f'{path}: template system ID must match its system folder')
            template_key = (template['system']['id'], *_reference(template))
            require(template_key not in bundle.templates, f'{path}: repeats template {template_key}')
            bundle.templates[template_key] = (path, template)
        else:
            instance = cast(Instance, file.document)
            if 'id' in names:
                require(instance['id'] == names['id'], f'{path}: sheet ID must match its filename')
                require(instance['role'] == ROLE_DIRECTORIES[names['directory']],
                        f'{path}: sheet role must match its folder')
                require(instance['system']['id'] == names['system'],
                        f'{path}: sheet system ID must match its system folder')
            bundle.instances.append((path, instance))

    @staticmethod
    def _check_references(name: str, bundle: _Bundle) -> None:
        """Check active copies, manifest template lists, sheet references and sheet IDs."""
        for path, active in bundle.active:
            archived = bundle.manifests.get((str(active['id']), str(active['version'])))
            require(archived is not None and archived[1] == active,
                    f'{path}: the active manifest must equal its archived copy')
        for path, manifest in bundle.manifests.values():
            system: DefinitionReference = {'id': manifest['id'], 'version': manifest['version']}
            for reference in manifest['templates']:
                template = bundle.templates.get((manifest['id'], *_reference(reference)))
                if template is None:
                    raise ContractViolation(
                        f'{path}: listed template {_reference(reference)} has no template file'
                    )
                require(template[1]['system'] == system,
                        f'{template[0]}: system reference must match the manifest that lists it')
        sheet_ids: dict[tuple[str, str], str] = {}
        for path, instance in bundle.instances:
            listed = bundle.manifests.get(_reference(instance['system']))
            if listed is None:
                raise ContractViolation(f'{path}: system reference has no manifest in {name}')
            require(instance['template'] in listed[1]['templates'],
                    f'{path}: template reference must be listed in its system manifest')
            key = (instance['role'], instance['id'])
            require(key not in sheet_ids, f'{path}: repeats the sheet ID used by {sheet_ids.get(key)}')
            sheet_ids[key] = path
