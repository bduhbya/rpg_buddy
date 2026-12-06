/**
 * A parsed definition or document together with its document label.
 * Diagnostics about the value use the label to say which document they refer to.
 */
export interface LocatedDefinition<T> {
  document: string;
  value: T;
}
