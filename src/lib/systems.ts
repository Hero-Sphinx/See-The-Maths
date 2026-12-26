/** Pure helpers for two straight lines y = m·x + b. */
import { formatNumber } from "./algebra";

export interface Point {
  x: number;
  y: number;
}

/** Where y = m1·x + b1 and y = m2·x + b2 cross, or null when they are parallel (or the same line). */
export function intersect(m1: number, b1: number, m2: number, b2: number): Point | null {
  if (Math.abs(m1 - m2) < 1e-9) return null;
  const x = (b2 - b1) / (m1 - m2);
  return { x, y: m1 * x + b1 };
}

export function formatPoint(p: Point): string {
  return `(${formatNumber(p.x)}, ${formatNumber(p.y)})`;
}
