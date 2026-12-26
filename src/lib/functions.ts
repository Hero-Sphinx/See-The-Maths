/** Pure helpers for "function machines": a rule that turns each input into one output. */
import { formatNumber } from "./algebra";

export interface Rule {
  mul: number;
  add: number;
}

export function applyRule(r: Rule, x: number): number {
  return r.mul * x + r.add;
}

/** "× 2, then + 1". */
export function formatRule(r: Rule): string {
  const add = r.add === 0 ? "" : `, then ${r.add < 0 ? "−" : "+"} ${formatNumber(Math.abs(r.add))}`;
  return `× ${formatNumber(r.mul)}${add}`;
}

/** A set of (input, output) pairs is a function when no input has two different outputs. */
export function isFunction(pairs: [number, number][]): boolean {
  const seen = new Map<number, number>();
  for (const [input, output] of pairs) {
    if (seen.has(input) && seen.get(input) !== output) return false;
    seen.set(input, output);
  }
  return true;
}
