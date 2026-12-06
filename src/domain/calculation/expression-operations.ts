import type { DiagnosticCode } from '../definitions/diagnostics';
import type { Expression } from '../definitions/expressions';
import type { DefinitionChecks } from '../validation/definition-checks';

/** The value type an expression produces or an operand requires. */
export type ExpressionValueType = 'number' | 'boolean';

/** An evaluated expression value, or undefined when evaluation stopped with a diagnostic. */
export type EvaluatedValue = number | boolean | undefined;

// Intersect rather than Extract so shared members such as divide, multiply and equal narrow too.
type ExpressionOf<Op extends Expression['op']> = Expression & { op: Op };

// Property names whose values are nested expressions.
type OperandKey<E> = { [K in keyof E]-?: E[K] extends Expression ? K : never }[keyof E] & string;

/** Evaluation services the engine supplies to one operation. */
export interface ExpressionEvaluation<K extends string> {
  /** Evaluate one nested operand. Operations call this only for operands they need. */
  operand(key: K): EvaluatedValue;
  /** Read an already calculated field value. */
  field(id: string): number | undefined;
  /** Record a diagnostic at a property of this expression and stop evaluation. */
  fail(key: string, message: string, code: DiagnosticCode): undefined;
}

/** Everything the validators and the engine need to know about one expression operation. */
export interface ExpressionOperation<E, K extends string = OperandKey<E>> {
  /** A property that holds a plain value rather than an expression, with its syntax check. */
  readonly leaf?: {
    readonly key: string;
    readonly check: (checks: DefinitionChecks, value: unknown, pointer: string) => void;
  };
  /** Nested expression operands in checking and reporting order, with their required types. */
  readonly operands: readonly { readonly key: K; readonly type: ExpressionValueType }[];
  /** The type this operation produces. */
  readonly result: ExpressionValueType;
  /** True when the engine must check the result is a finite, safe number before using it. */
  readonly checkedNumber: boolean;
  /** Compute the result, evaluating operands lazily through the supplied services. */
  readonly evaluate: (expression: E, evaluation: ExpressionEvaluation<K>) => EvaluatedValue;
}

const BINARY_OPERANDS = [
  { key: 'left', type: 'number' },
  { key: 'right', type: 'number' },
] as const;

// Evaluate both operands in order, stopping if either failed.
function binary(evaluation: ExpressionEvaluation<'left' | 'right'>): [number, number] | undefined {
  const left = evaluation.operand('left');
  const right = evaluation.operand('right');
  return left === undefined || right === undefined ? undefined : [left as number, right as number];
}

/**
 * The supported expression operations in the order the contract lists them. Adding an
 * operation to `Expression` without an entry here is a type error.
 */
export const EXPRESSION_OPERATIONS = {
  constant: {
    leaf: { key: 'value', check: (checks, value, pointer) => checks.number(value, pointer) },
    operands: [],
    result: 'number',
    checkedNumber: true,
    evaluate: (expression) => expression.value,
  },
  field: {
    leaf: { key: 'id', check: (checks, value, pointer) => checks.fieldId(value, pointer) },
    operands: [],
    result: 'number',
    checkedNumber: false,
    evaluate: (expression, evaluation) => evaluation.field(expression.id),
  },
  floor: {
    operands: [{ key: 'value', type: 'number' }],
    result: 'number',
    checkedNumber: true,
    evaluate: (_expression, evaluation) => {
      const operand = evaluation.operand('value');
      return operand === undefined ? undefined : Math.floor(operand as number);
    },
  },
  divide: {
    operands: BINARY_OPERANDS,
    result: 'number',
    checkedNumber: true,
    evaluate: (_expression, evaluation) => {
      const operands = binary(evaluation);
      if (operands === undefined) return undefined;
      const [left, right] = operands;
      if (right === 0)
        return evaluation.fail('right', 'Division by zero is not permitted.', 'DIVISION_BY_ZERO');
      return left / right;
    },
  },
  multiply: {
    operands: BINARY_OPERANDS,
    result: 'number',
    checkedNumber: true,
    evaluate: (_expression, evaluation) => {
      const operands = binary(evaluation);
      return operands === undefined ? undefined : operands[0] * operands[1];
    },
  },
  equal: {
    operands: BINARY_OPERANDS,
    result: 'boolean',
    checkedNumber: false,
    evaluate: (_expression, evaluation) => {
      const operands = binary(evaluation);
      return operands === undefined ? undefined : operands[0] === operands[1];
    },
  },
  if: {
    // Every branch is checked, but evaluation runs only the selected one.
    operands: [
      { key: 'condition', type: 'boolean' },
      { key: 'then', type: 'number' },
      { key: 'else', type: 'number' },
    ],
    result: 'number',
    checkedNumber: false,
    evaluate: (_expression, evaluation) => {
      const condition = evaluation.operand('condition');
      if (condition === undefined) return undefined;
      return evaluation.operand(condition ? 'then' : 'else');
    },
  },
} satisfies { [Op in Expression['op']]: ExpressionOperation<ExpressionOf<Op>> };

/** The supported operation names in contract order. */
export const EXPRESSION_OPERATION_NAMES = Object.keys(EXPRESSION_OPERATIONS) as Expression['op'][];

/**
 * Check whether a parsed value names a supported expression operation.
 * @param op The `op` property of an unvalidated expression node.
 * @returns True when the registry has an entry for the operation.
 */
export function isExpressionOperation(op: unknown): op is Expression['op'] {
  return typeof op === 'string' && Object.hasOwn(EXPRESSION_OPERATIONS, op);
}

/** A registry entry viewed without its operation-specific types, for generic traversal. */
export type AnyExpressionOperation = ExpressionOperation<Expression, string>;

/**
 * Look up the registry entry for an expression.
 * @param op A supported operation name.
 * @returns The operation's entry, typed for any expression.
 */
export function expressionOperation(op: Expression['op']): AnyExpressionOperation {
  // Each entry is checked against its own expression shape above; callers pass the matching node.
  return EXPRESSION_OPERATIONS[op] as unknown as AnyExpressionOperation;
}

/**
 * Read a nested operand of an expression by property name.
 * @param expression Expression whose operation lists the key as an operand.
 * @param key Operand property name from the operation's registry entry.
 * @returns The nested expression.
 */
export function expressionOperand(expression: Expression, key: string): Expression {
  return (expression as unknown as Record<string, Expression>)[key];
}
