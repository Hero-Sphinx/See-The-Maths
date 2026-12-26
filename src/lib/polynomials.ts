/** Pure helpers for reading a polynomial's shape from its degree and leading sign. */

export type Way = "up" | "down";

/** Which way each end of the graph points. */
export function endBehaviour(degree: number, sign: 1 | -1): { left: Way; right: Way } {
  const right: Way = sign > 0 ? "up" : "down";
  const left: Way = degree % 2 === 0 ? right : right === "up" ? "down" : "up";
  return { left, right };
}

export function maxTurns(degree: number): number {
  return Math.max(0, degree - 1);
}

/** Evenly spread roots between −2 and 2, so each degree shows all its turns. */
export function rootsFor(degree: number): number[] {
  if (degree === 1) return [0];
  return Array.from({ length: degree }, (_, i) => -2 + (4 * i) / (degree - 1));
}

/** A sample polynomial of this degree and sign, scaled so its turns fit between −3 and 3. */
export function sampleShape(degree: number, sign: 1 | -1): (x: number) => number {
  const r = rootsFor(degree);
  const raw = (x: number) => r.reduce((p, root) => p * (x - root), 1);
  let peak = 0;
  for (let x = -2; x <= 2; x += 0.01) peak = Math.max(peak, Math.abs(raw(x)));
  const scale = peak > 0 ? 2.5 / peak : 1;
  return (x: number) => sign * scale * raw(x);
}

export function describeEnds(e: { left: Way; right: Way }): string {
  return `left end ${e.left}, right end ${e.right}`;
}
