/** Pure helpers for the limits lesson. No React, so they are easy to test. */

import type { Fn } from "./calculus";
import { roundTo } from "./calculus";

export type Side = "left" | "right";

/** The point the lesson sneaks up on. */
export const LIMIT_A = 1;

/**
 * f(x) = (x² − 1) / (x − 1). It equals x + 1 everywhere except x = 1, where it has no value
 * (0 ÷ 0). Its graph is the line y = x + 1 with a hole at (1, 2).
 */
export const holeFn: Fn = (x) => (x === LIMIT_A ? NaN : (x * x - 1) / (x - 1));

/** A jump: heads to 2 from the left and to 3 from the right, so the limit at 1 does not exist. */
export const jumpFn: Fn = (x) => (x < LIMIT_A ? x + 1 : x + 2);

/** The x that is `gap` away from `a` on the chosen side. */
export function approachX(a: number, side: Side, gap: number): number {
  if (gap <= 0) throw new Error("gap must be positive");
  return side === "left" ? a - gap : a + gap;
}

/** Move halfway closer, but never closer than `min`, so we never land on `a` itself. */
export function halveGap(gap: number, min = 0.001): number {
  return Math.max(min, gap / 2);
}

/** The value f is heading to from one side, read off very close to `a`. */
export function oneSidedValue(f: Fn, a: number, side: Side, gap = 1e-7): number {
  return f(approachX(a, side, gap));
}

/** The limit exists only when both sides head to the same value. */
export function limitVerdict(left: number, right: number, tolerance = 1e-3): { exists: boolean; value?: number } {
  if (!Number.isFinite(left) || !Number.isFinite(right)) return { exists: false };
  if (Math.abs(left - right) > tolerance) return { exists: false };
  return { exists: true, value: roundTo((left + right) / 2, 3) };
}

/** Show a value to learners: NaN becomes "no value" instead of a scary "NaN". */
export function formatValue(value: number, places = 3): string {
  if (Number.isNaN(value)) return "no value";
  return roundTo(value, places).toFixed(places);
}

/** Plain-language distance, for the readout and for screen readers. */
export function describeGap(gap: number): string {
  if (gap === 0) return "right on it";
  if (gap <= 0.01) return "extremely close";
  if (gap <= 0.1) return "very close";
  if (gap <= 0.5) return "getting close";
  return "far away";
}
