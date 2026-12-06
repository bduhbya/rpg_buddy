import {
  EXPRESSION_OPERATION_NAMES,
  expressionOperand,
  expressionOperation,
  isExpressionOperation,
} from '../calculation/expression-operations';
import type { Template } from '../definitions/document-models';
import type { Expression } from '../definitions/expressions';
import { childPointer } from '../validation/definition-checks';
import type { DefinitionChecks } from '../validation/definition-checks';

const MAX_EXPRESSION_DEPTH = 128;
const UNSUPPORTED_OPERATION_MESSAGE = `Expected a supported expression operation: ${EXPRESSION_OPERATION_NAMES.slice(0, -1).join(', ')} or ${EXPRESSION_OPERATION_NAMES.at(-1)}.`;

/**
 * Check expression syntax and nesting depth before dependency and type checks.
 * @param value Parsed expression node to check.
 * @param pointer JSON Pointer to the node within the template.
 * @param checks Call-local validator that collects syntax and nesting diagnostics.
 */
export function checkExpression(value: unknown, pointer: string, checks: DefinitionChecks): void {
  checkExpressionNode(value, pointer, checks, 1);
}

// Validate one node and stop before nesting can overflow validation or catalog cloning.
function checkExpressionNode(
  value: unknown,
  pointer: string,
  checks: DefinitionChecks,
  depth: number,
): void {
  if (depth > MAX_EXPRESSION_DEPTH) {
    checks.issue(
      pointer,
      `This formula is too deeply nested. Simplify it to at most ${MAX_EXPRESSION_DEPTH} expression levels, including the outermost expression.`,
      'INVALID_VALUE',
    );
    return;
  }

  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    checks.issue(pointer, 'Expected an expression object.');
    return;
  }
  const node = value as Record<string, unknown>;
  const at = (key: string) => childPointer(pointer, key);
  if (!isExpressionOperation(node.op)) {
    checks.issue(at('op'), UNSUPPORTED_OPERATION_MESSAGE);
    return;
  }
  // Each operation has a closed set of properties and recursively checked operands.
  // Every operand is checked, including both branches of a conditional.
  const operation = expressionOperation(node.op);
  const leafKeys = operation.leaf === undefined ? [] : [operation.leaf.key];
  checks.object(node, pointer, ['op', ...leafKeys, ...operation.operands.map(({ key }) => key)]);
  if (operation.leaf !== undefined)
    operation.leaf.check(checks, node[operation.leaf.key], at(operation.leaf.key));
  for (const { key } of operation.operands)
    checkExpressionNode(node[key], at(key), checks, depth + 1);
}

// Check operand types recursively, including both branches of a conditional.
function checkExpressionType(
  expression: Expression,
  expected: 'number' | 'boolean',
  pointer: string,
  checks: DefinitionChecks,
): void {
  const operation = expressionOperation(expression.op);
  if (operation.result !== expected)
    checks.issue(
      pointer,
      `Expected ${expected} expression, received ${operation.result}.`,
      'TYPE_MISMATCH',
    );
  for (const { key, type } of operation.operands)
    checkExpressionType(expressionOperand(expression, key), type, `${pointer}/${key}`, checks);
}

/**
 * Check types throughout each structurally valid derived expression.
 * @param template Structurally validated template.
 * @param checks Collector that receives diagnostics for mismatched expression types.
 */
export function checkDerivedExpressionTypes(template: Template, checks: DefinitionChecks): void {
  template.derived.forEach((field, index) =>
    checkExpressionType(field.expression, 'number', `/derived/${index}/expression`, checks),
  );
}
