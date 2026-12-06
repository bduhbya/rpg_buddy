"""Typed views of the properties the cross-file checks read; not runtime validation.

RawDocument is deliberately permissive at the JSON boundary and in tests that
construct malformed data. The TypedDict views below are used only after a
document has passed its JSON Schema.
"""
from __future__ import annotations

from typing import Any, Final, Literal, TypeAlias, TypedDict, get_args

DocumentSchemaVersion: TypeAlias = Literal[2]
DOCUMENT_SCHEMA_VERSION: Final[int] = get_args(DocumentSchemaVersion)[0]

JsonValue: TypeAlias = None | bool | int | float | str | list['JsonValue'] | dict[str, 'JsonValue']
RawDocument: TypeAlias = dict[str, Any]
DocumentKind: TypeAlias = Literal['system', 'template', 'instance']
DOCUMENT_KINDS: Final[tuple[DocumentKind, ...]] = get_args(DocumentKind)


class DefinitionReference(TypedDict):
    id: str
    version: str


class Manifest(TypedDict):
    id: str
    version: str
    templates: list[DefinitionReference]


class Template(TypedDict):
    id: str
    version: str
    system: DefinitionReference


class Instance(TypedDict):
    id: str
    role: Literal['character', 'monster']
    system: DefinitionReference
    template: DefinitionReference
