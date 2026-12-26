/** Pure helpers for collecting like terms: x-terms with x-terms, plain numbers with plain numbers. */
import { formatLine } from "./lines";

export interface Term {
  coef: number;
  /** true for an x-term (coef·x), false for a plain number. */
  x: boolean;
}

export function collect(terms: Term[]): { xs: number; ones: number } {
  return terms.reduce((acc, t) => (t.x ? { ...acc, xs: acc.xs + t.coef } : { ...acc, ones: acc.ones + t.coef }), { xs: 0, ones: 0 });
}

/** "3x + 4", "x − 2", "5", "0". */
export function formatCollected(xs: number, ones: number): string {
  return formatLine(xs, ones).slice(4);
}

const termText = (t: Term) => {
  const n = Math.abs(t.coef);
  return t.x ? `${n === 1 ? "" : n}x` : String(n);
};

/** Writes terms in the order given: "2x + 3 + x + 1", "4x − 1 + 2". */
export function formatTerms(terms: Term[]): string {
  return terms
    .map((t, i) => (i === 0 ? `${t.coef < 0 ? "−" : ""}${termText(t)}` : `${t.coef < 0 ? "−" : "+"} ${termText(t)}`))
    .join(" ");
}
