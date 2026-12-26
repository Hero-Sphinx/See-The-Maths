/** Pure helpers for estimating the area under a curve with rectangles. */

export type Side = "left" | "right";

export interface Rect {
  x: number;
  w: number;
  h: number;
}

/** n equal rectangles from a to b; the height is f at the left or right edge of each. */
export function rectangles(f: (x: number) => number, a: number, b: number, n: number, side: Side): Rect[] {
  const w = (b - a) / n;
  return Array.from({ length: n }, (_, i) => {
    const x = a + i * w;
    return { x, w, h: f(side === "left" ? x : x + w) };
  });
}

export function rectArea(rects: Rect[]): number {
  return rects.reduce((sum, r) => sum + r.w * r.h, 0);
}
