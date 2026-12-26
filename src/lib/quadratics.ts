/** Pure helpers for y = a·x² + b·x + c. */
import { formatNumber } from "./algebra";

export function quadAt(a: number, b: number, c: number, x: number): number {
  return a * x * x + b * x + c;
}

/** The turning point. */
export function vertexOf(a: number, b: number, c: number): { x: number; y: number } {
  const x = -b / (2 * a);
  return { x, y: quadAt(a, b, c, x) };
}

/** Real x values where y = 0, smallest first. */
export function roots(a: number, b: number, c: number): number[] {
  const disc = b * b - 4 * a * c;
  if (disc < -1e-12) return [];
  if (Math.abs(disc) < 1e-12) return [-b / (2 * a)];
  const s = Math.sqrt(disc);
  return [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((p, q) => p - q);
}

/** "y = x² − 4x + 3", "y = −x² + 2", "y = 2x²". */
export function formatQuad(a: number, b: number, c: number): string {
  const parts: string[] = [];
  const push = (n: number, body: string) => {
    if (n === 0) return;
    const abs = Math.abs(n);
    const coef = body && abs === 1 ? "" : formatNumber(abs);
    const sign = n < 0 ? "−" : "+";
    parts.push(parts.length === 0 ? `${n < 0 ? "−" : ""}${coef}${body}` : `${sign} ${coef}${body}`);
  };
  push(a, "x²");
  push(b, "x");
  push(c, "");
  return `y = ${parts.join(" ") || "0"}`;
}
