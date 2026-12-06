import { lstat, readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import type { DiagnosticCode } from '../domain/definitions/diagnostics';
import { parseStrictJson } from '../domain/definitions/strict-json';
import type { ValidationResult } from '../domain/validation/definition-checks';

/** A failed result carrying library diagnostics. */
export type LibraryFailure = Extract<ValidationResult<never>, { success: false }>;
type DocumentKind = 'definition' | 'saved sheet';

/**
 * Wrap one library diagnostic in the same failure result as domain validation.
 * @param document Logical document label, never an absolute path.
 * @param code Stable diagnostic code.
 * @param message Message for people.
 * @param pointer JSON Pointer within the document; the document root by default.
 * @returns A failed result holding the single diagnostic.
 */
export function libraryFailure(
  document: string,
  code: DiagnosticCode,
  message: string,
  pointer = '',
): LibraryFailure {
  return { success: false, diagnostics: [{ document, code, message, pointer }] };
}

// Keep the existing missing-definition code for exact lookup and describe missing sheets separately.
function missingFile(document: string, kind: DocumentKind, location: string): LibraryFailure {
  const code = kind === 'definition' ? 'DEFINITION_NOT_FOUND' : 'INVALID_VALUE';
  return libraryFailure(document, code, `Supply the ${kind} ${location}.`);
}

// Distinguish missing files from read failures without exposing absolute paths or OS error text.
function fileFailure(document: string, error: unknown, kind: DocumentKind): LibraryFailure {
  if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
    return missingFile(document, kind, 'at its library path');
  }
  return libraryFailure(
    document,
    'INVALID_VALUE',
    `The ${kind} file or its directory could not be read.`,
  );
}

/**
 * Resolve the chosen library directory before opening any documents.
 * @param root Absolute path to the selected library.
 * @returns Its resolved path or a library selection diagnostic.
 */
export async function resolveLibraryRoot(root: string): Promise<ValidationResult<string>> {
  if (!path.isAbsolute(root)) {
    return libraryFailure(
      'library selection',
      'INVALID_VALUE',
      'Choose an absolute library folder.',
    );
  }
  try {
    const resolved = await realpath(root);
    if ((await lstat(resolved)).isDirectory()) return { success: true, value: resolved };
  } catch {
    // Treat missing and inaccessible folders the same in user-facing feedback.
  }
  return libraryFailure('library selection', 'INVALID_VALUE', 'Choose a readable library folder.');
}

/**
 * Read strict UTF-8 JSON from a canonical library-relative path.
 * @param root Resolved library root.
 * @param document Canonical path constructed from validated identifiers, using forward slashes.
 * @param kind Document type used in file diagnostics.
 * @returns Parsed JSON or diagnostics. The file is opened read-only.
 */
export async function readLibraryJson(
  root: string,
  document: string,
  kind: DocumentKind,
): Promise<ValidationResult<unknown>> {
  const result = await readLibraryJsonWithBytes(root, document, kind);
  return result.success ? { success: true, value: result.value.json } : result;
}

/**
 * Read a canonical JSON document and retain the exact bytes that were parsed.
 * @param root Resolved library root.
 * @param document Validated library-relative path with forward slashes.
 * @param kind Document type used in diagnostics.
 * @returns The parsed document and its original bytes, or diagnostics.
 */
export async function readLibraryJsonWithBytes(
  root: string,
  document: string,
  kind: DocumentKind,
): Promise<ValidationResult<{ json: unknown; bytes: Uint8Array }>> {
  let bytes: Uint8Array;
  try {
    // Check every component before reading so a directory junction cannot redirect the lookup.
    const segments = document.split('/');
    let file = root;
    for (const [index, segment] of segments.entries()) {
      file = path.join(file, segment);
      const info = await lstat(file);
      if (info.isSymbolicLink()) {
        return libraryFailure(
          document,
          'INVALID_VALUE',
          'Use ordinary files and directories inside the library.',
        );
      }
      const expectedType = index === segments.length - 1 ? info.isFile() : info.isDirectory();
      if (!expectedType) {
        return libraryFailure(
          document,
          'INVALID_VALUE',
          'The library path does not contain the expected file or directory.',
        );
      }
    }
    // Check the final resolved path against the selected root before opening the file.
    const resolved = await realpath(file);
    const relative = path.relative(root, resolved);
    if (
      !relative ||
      relative === '..' ||
      relative.startsWith('..' + path.sep) ||
      path.isAbsolute(relative)
    ) {
      return libraryFailure(
        document,
        'INVALID_VALUE',
        `The ${kind} path must stay inside the library.`,
      );
    }
    // Windows can resolve an incorrectly cased path. Require its on-disk spelling.
    if (relative.split(path.sep).join('/') !== document) {
      return missingFile(document, kind, 'at the exact library path, including capitalization');
    }
    bytes = await readFile(resolved);
  } catch (error) {
    return fileFailure(document, error, kind);
  }

  let json: string;
  try {
    // Reject malformed UTF-8 before parsing can accept replacement characters as text.
    json = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    return libraryFailure(document, 'INVALID_JSON', `Provide a valid UTF-8 JSON ${kind}.`);
  }
  const parsed = parseStrictJson(json, document);
  return parsed.success ? { success: true, value: { json: parsed.value, bytes } } : parsed;
}
