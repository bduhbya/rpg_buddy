"""Strict JSON loading and shared paths; no file writes."""
from __future__ import annotations

import json
from pathlib import Path
from typing import NoReturn, cast

from .models import JsonValue, RawDocument

DATA_CONTRACTS = Path(__file__).resolve().parents[1]
REPOSITORY = DATA_CONTRACTS.parent


class ContractViolation(ValueError):
    """A data file breaks a data-integrity rule that JSON Schema cannot express."""


def require(condition: bool, message: str) -> None:
    """Raise ContractViolation with the message when the condition is false."""
    if not condition:
        raise ContractViolation(message)


def parse_json(text: str) -> JsonValue:
    """Reject duplicate object keys and the non-JSON NaN/Infinity tokens."""
    def unique_object(pairs: list[tuple[str, JsonValue]]) -> dict[str, JsonValue]:
        result: dict[str, JsonValue] = {}
        for key, value in pairs:
            require(key not in result, f'Duplicate JSON key: {key}')
            result[key] = value
        return result

    def reject_non_json_number(token: str) -> NoReturn:
        raise ContractViolation(f'Invalid JSON numeric token: {token}')

    # json.loads is the untyped external boundary. Schema checks follow separately.
    return cast(JsonValue, json.loads(
        text, object_pairs_hook=unique_object, parse_constant=reject_non_json_number,
    ))


def display_path(path: Path) -> str:
    """Return a path relative to the repository with forward slashes when it lies inside it."""
    resolved = path.resolve()
    return resolved.relative_to(REPOSITORY).as_posix() if resolved.is_relative_to(REPOSITORY) else str(path)


def read_json(path: Path) -> RawDocument:
    """Read a strict UTF-8 JSON file whose root must be an object, naming the file on failure."""
    name = display_path(path)
    try:
        document = parse_json(path.read_text(encoding='utf-8'))
    except (ContractViolation, json.JSONDecodeError, UnicodeDecodeError) as error:
        raise ContractViolation(f'{name}: invalid JSON: {error}') from error
    require(isinstance(document, dict), f'{name}: expected a JSON object')
    return cast(RawDocument, document)
