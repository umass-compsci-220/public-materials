import { Expression } from "../include/parser.js";

/**
 * Exercise: Interpreters
 *
 * Write a function needParens(e: Expression): boolean that determines whether
 * parentheses would be needed when translating a given expression AST into
 * code (or, equivalently, whether the AST could have been produced from an
 * expression without parentheses).
 *
 * Assume the expression contains numbers and arithmetic operators +, -, *, /.
 *
 * Recall that operators are left-associative: in 2 + 3 + 5, the rightmost
 * operation is done last.
 *
 * type Expression = { kind: ’number’, value: number }
 * | { kind: ’operator’, operator: string, left: Expression, right: Expression }
 *
 * Consider how a few simple expressions with or without parentheses would be
 * represented as AST.
 */

function prec(e: Expression): number {
  if (e.kind === "number") {
    return 2;
  }
  if (e.operator === "*" || e.operator === "/") {
    return 1;
  }
  return 0;
}

export function needParens(e: Expression): boolean {
  return (
    e.kind === "operator" &&
    (prec(e.left) < prec(e) || prec(e.right) <= prec(e) || needParens(e.left) || needParens(e.right))
  );
}
