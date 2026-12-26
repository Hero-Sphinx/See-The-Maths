/** Pure helpers for the transformed parabola y = a(x − h)² + k. */

const EPS = 1e-9;
const MINUS = "−";

export interface Parabola {
  a: number;
  h: number;
  k: number;
}

export function parabolaAt({ a, h, k }: Parabola, x: number): number {
  return a * (x - h) ** 2 + k;
}

export function sameParabola(p: Parabola, q: Parabola): boolean {
  return Math.abs(p.a - q.a) < EPS && Math.abs(p.h - q.h) < EPS && Math.abs(p.k - q.k) < EPS;
}

function num(n: number): string {
  return String(Math.abs(Math.round(n * 100) / 100));
}

function signed(n: number): string {
  return `${n < 0 ? MINUS : ""}${num(n)}`;
}

/** "y = x²", "y = (x − 3)² + 2", "y = 2(x + 1)² − 3", "y = 0.5x²". */
export function formatParabola({ a, h, k }: Parabola): string {
  if (Math.abs(a) < EPS) return `y = ${signed(k)}`;
  const coef = Math.abs(a - 1) < EPS ? "" : Math.abs(a + 1) < EPS ? MINUS : signed(a);
  const square = Math.abs(h) < EPS ? "x²" : `(x ${h > 0 ? MINUS : "+"} ${num(h)})²`;
  const tail = Math.abs(k) < EPS ? "" : ` ${k < 0 ? MINUS : "+"} ${num(k)}`;
  return `y = ${coef}${square}${tail}`;
}

/** Where the U turns, in words: "the turning point is at (3, −1)". */
export function turningPoint({ h, k }: Parabola): string {
  return `the turning point is at (${signed(h)}, ${signed(k)})`;
}

/** How wide the U is compared with y = x². */
export function widthWord(a: number): string {
  const size = Math.abs(a);
  if (Math.abs(size - 1) < EPS) return "the same width as y = x²";
  return size > 1 ? `${num(size)} times as steep: narrower` : `${num(size)} times as steep: wider`;
}
