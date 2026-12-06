import { DefinitionChecks } from '../validation/definition-checks';
import type { ValidationResult } from '../validation/definition-checks';

// Find the first repeated property name in syntactically valid JSON text.
// A character scan avoids regular-expression recursion limits on very long strings.
function findDuplicateKey(json: string): string | undefined {
  // Each object has its own key set. Arrays occupy a stack frame so nested scopes stay aligned.
  const containers: (Set<string> | undefined)[] = [];
  let lastStringStart = 0;
  let lastStringEnd = 0;
  for (let index = 0; index < json.length; index++) {
    const token = json[index];
    if (token === '"') {
      lastStringStart = index;
      // Syntax is already valid. Skip escaped characters until the closing quote.
      while (json[++index] !== '"') {
        if (json[index] === '\\') index++;
      }
      lastStringEnd = index + 1;
    } else if (token === '{') containers.push(new Set());
    else if (token === '[') containers.push(undefined);
    else if (token === '}' || token === ']') containers.pop();
    else if (token === ':') {
      // A colon follows an object key. Decode escapes before comparing keys.
      const key = JSON.parse(json.slice(lastStringStart, lastStringEnd)) as string;
      const keys = containers.at(-1)!;
      if (keys.has(key)) return key;
      keys.add(key);
    }
  }
  return undefined;
}

/** The outcome of reading JSON text under the unique-property rule, before any diagnostic wording. */
export type UniqueKeyJson =
  | { success: true; value: unknown }
  | { success: false; reason: 'syntax' }
  | { success: false; reason: 'duplicate-key'; key: string };

/** A failed unique-key parse, before any diagnostic wording. */
export type UniqueKeyJsonFailure = Extract<UniqueKeyJson, { success: false }>;

/**
 * Parse JSON text and reject any object that repeats a property name.
 * Callers choose their own diagnostic wording and location for each failure reason.
 * @param json Decoded JSON text.
 * @returns The parsed value, or whether the text is not JSON or repeats a key.
 */
export function parseUniqueKeyJson(json: string): UniqueKeyJson {
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return { success: false, reason: 'syntax' };
  }
  const key = findDuplicateKey(json);
  return key === undefined
    ? { success: true, value }
    : { success: false, reason: 'duplicate-key', key };
}

/**
 * Parse decoded JSON under the document contract's unique-property rule.
 * @param json Decoded JSON text.
 * @param document Logical document label used to locate parsing diagnostics.
 * @returns An unvalidated JSON value, or a diagnostic for invalid JSON or duplicate keys.
 */
export function parseStrictJson(json: string, document: string): ValidationResult<unknown> {
  const checks = new DefinitionChecks(document);
  const parsed = parseUniqueKeyJson(json);
  if (parsed.success) return checks.result(parsed.value);
  checks.issue('', fileParseFailureMessage(parsed), 'INVALID_JSON');
  return checks.result(undefined);
}

// Word each failure reason for a library file. A new reason fails to compile until it is worded here.
function fileParseFailureMessage(failure: UniqueKeyJsonFailure): string {
  switch (failure.reason) {
    case 'syntax':
      return 'Provide a file containing valid JSON.';
    case 'duplicate-key':
      return `This file is malformed. The property ${JSON.stringify(failure.key)} appears more than once in the same JSON object. Keep only one entry for that property and try again.`;
    default: {
      const unhandled: never = failure;
      return unhandled;
    }
  }
}
