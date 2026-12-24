/** Pure maths helpers. No React, so they are easy to test. */

export type Fn = (x: number) => number;

/** Slope of the secant line through (x, f(x)) and (x + h, f(x + h)). */
export function secantSlope(f: Fn, x: number, h: number): number {
  if (h === 0) throw new Error("h must not be 0");
  return (f(x + h) - f(x)) / h;
}

/** Numerical derivative (central difference). Accurate to about 1e-8 for smooth functions. */
export function derivative(f: Fn, x: number, h = 1e-5): number {
  return (f(x + h) - f(x - h)) / (2 * h);
}

/** The tangent line y = slope * x + intercept at x0. */
export function tangentAt(f: Fn, x0: number): { slope: number; intercept: number } {
  const slope = derivative(f, x0);
  return { slope, intercept: f(x0) - slope * x0 };
}

/** Round for display, and turn -0 into 0 so learners never see "-0.00". */
export function roundTo(value: number, places = 2): number {
  const r = Math.round(value * 10 ** places) / 10 ** places;
  return Object.is(r, -0) ? 0 : r;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Plain-language description of a slope, for screen readers and for learners. */
export function describeSlope(slope: number): string {
  const s = roundTo(slope, 1);
  if (s === 0) return "flat";
  if (s > 0) return s >= 2 ? "steep uphill" : "gentle uphill";
  return s <= -2 ? "steep downhill" : "gentle downhill";
}
