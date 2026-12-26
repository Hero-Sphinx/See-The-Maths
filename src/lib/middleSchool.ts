/** Pure maths for the Grade 6 to 8 lessons. */

const minus = (n: number) => String(n).replace("-", "−");

/** A ratio scaled up: 2 : 3 for 3 batches → [6, 9]. */
export const scaleRatio = (a: number, b: number, k: number): [number, number] => [a * k, b * k];

/** Signed number with a real minus sign; positives get a "+" when `plus`. */
export const signed = (n: number, plus = false) => (n > 0 && plus ? `+${n}` : minus(n));

/** Start, then move by delta on a number line. */
export const hop = (start: number, delta: number) => start + delta;
/** "−3 + 5 = 2", "4 + (−6) = −2" */
export function formatSum(a: number, b: number) {
  const right = b < 0 ? `(${minus(b)})` : String(b);
  return `${minus(a)} + ${right} = ${minus(a + b)}`;
}

/** p% of n. */
export const percentOf = (p: number, n: number) => (p * n) / 100;

/** For terms that grow by the same amount: term n = m·n + b. */
export function ruleOf(terms: number[]): { m: number; b: number } | null {
  if (terms.length < 2) return null;
  const m = terms[1] - terms[0];
  for (let i = 2; i < terms.length; i++) if (terms[i] - terms[i - 1] !== m) return null;
  return { m, b: terms[0] - m };
}
export function formatRule({ m, b }: { m: number; b: number }) {
  const lead = m === 1 ? "n" : `${m}n`;
  return b === 0 ? lead : b > 0 ? `${lead} + ${b}` : `${lead} − ${-b}`;
}

export const power = (base: number, exp: number) => base ** exp;
/** 3, 4 → "3 × 3 × 3 × 3" */
export const expand = (base: number, exp: number) => (exp === 0 ? "1" : Array.from({ length: exp }, () => String(base)).join(" × "));
