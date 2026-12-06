import { planCalculations } from '../calculation/plan-calculations';
import type { DerivedField, Template } from '../definitions/document-models';
import type { DefinitionChecks, ValidationResult } from '../validation/definition-checks';
import type { LocatedDefinition } from '../validation/located-definition';
import { checkDerivedExpressionTypes } from './validate-expression';

/**
 * Check a structurally valid template's formulas without running them.
 * Dependency planning runs first and stops on missing references or cycles. Operand type
 * problems are appended to the caller's checks, so the caller decides when to report them
 * alongside its own diagnostics.
 * @param template Located template that has already passed structural validation.
 * @param checks Accumulator for the template document that receives any type diagnostics.
 * @returns Derived fields in dependency order, or the planning diagnostics.
 */
export function checkTemplateFormulas(
  template: LocatedDefinition<Template>,
  checks: DefinitionChecks,
): ValidationResult<readonly DerivedField[]> {
  const order = planCalculations(template);
  if (order.success) checkDerivedExpressionTypes(template.value, checks);
  return order;
}
