/** Version 4 UUID in the textual form produced by crypto.randomUUID. */
export const OPERATION_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Check for a plain object that can be read by property name.
 * @param value Any value received across a process boundary.
 * @returns True for a non-null, non-array object.
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Check for a workflow operation ID.
 * @param value Any value received across a process boundary.
 * @returns True for a version 4 UUID string.
 */
export function isOperationId(value: unknown): value is string {
  return typeof value === 'string' && OPERATION_ID_PATTERN.test(value);
}
