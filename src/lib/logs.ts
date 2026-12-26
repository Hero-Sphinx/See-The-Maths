/** Pure helpers for powers and logarithms with whole-number answers. */

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const SUBSCRIPT = "₀₁₂₃₄₅₆₇₈₉";

const digits = (n: number, set: string) => String(n).split("").map((d) => set[Number(d)]).join("");

export function superscript(n: number): string {
  return digits(n, SUPERSCRIPT);
}

/** [1, base, base², …, base^steps]. */
export function powerSteps(base: number, steps: number): number[] {
  const out = [1];
  for (let i = 0; i < steps; i++) out.push(out[out.length - 1] * base);
  return out;
}

/** The whole number k with base^k = value, or null when there isn't one. */
export function exactLog(base: number, value: number): number | null {
  if (base < 2 || value < 1 || !Number.isInteger(value)) return null;
  let k = 0;
  let v = value;
  while (v % base === 0) {
    v /= base;
    k++;
  }
  return v === 1 ? k : null;
}

/** "2³ = 8". */
export function formatPower(base: number, k: number): string {
  return `${base}${superscript(k)} = ${base ** k}`;
}

/** "log₂ 8 = 3". */
export function formatLog(base: number, value: number, answer: number): string {
  return `log${digits(base, SUBSCRIPT)} ${value} = ${answer}`;
}

/** "doubling", "tripling" or "times 5": the name of one step. */
export function stepName(base: number): string {
  return base === 2 ? "doubling" : base === 3 ? "tripling" : `times ${base}`;
}
