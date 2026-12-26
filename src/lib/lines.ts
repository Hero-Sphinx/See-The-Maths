/** Pure helpers for straight lines y = m·x + b. */

const EPS = 1e-9;
const MINUS = "−";

export function lineAt(m: number, b: number, x: number): number {
  return m * x + b;
}

export function sameLine(m1: number, b1: number, m2: number, b2: number): boolean {
  return Math.abs(m1 - m2) < EPS && Math.abs(b1 - b2) < EPS;
}

function num(n: number): string {
  const r = Math.round(n * 100) / 100;
  return String(Math.abs(r));
}

/** "y = 2x − 1", "y = −x + 3", "y = 4", "y = 0.5x". */
export function formatLine(m: number, b: number): string {
  let right = "";
  if (Math.abs(m) >= EPS) {
    const coef = Math.abs(Math.abs(m) - 1) < EPS ? "" : num(m);
    right = `${m < 0 ? MINUS : ""}${coef}x`;
  }
  if (Math.abs(b) < EPS) return `y = ${right || "0"}`;
  if (!right) return `y = ${b < 0 ? MINUS : ""}${num(b)}`;
  return `y = ${right} ${b < 0 ? MINUS : "+"} ${num(b)}`;
}

/** Slope as rise over run, in words. */
export function riseOverRun(m: number): string {
  if (Math.abs(m) < EPS) return "flat: y does not change as x moves";
  return `${m > 0 ? "up" : "down"} ${num(m)} for every 1 step right`;
}

/** Where the line crosses the y-axis (x = 0). */
export function yIntercept(b: number): string {
  return `crosses the y-axis at y = ${b < 0 ? MINUS : ""}${num(b)}`;
}

/** A short nudge toward a target value, for the matching challenges. */
export function nudge(current: number, target: number, name: string): string | null {
  if (Math.abs(current - target) < EPS) return null;
  return current < target ? `${name} is too small: slide it right.` : `${name} is too big: slide it left.`;
}
