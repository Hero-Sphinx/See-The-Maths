/** Factoring x² + bx + c: find p and q with p + q = b and p × q = c. */
export function findFactors(b: number, c: number): [number, number] | null {
  const lim = Math.max(Math.abs(c), 1);
  for (let p = -lim; p <= lim; p++) {
    const q = b - p;
    if (p * q === c && p <= q) return [p, q];
  }
  return null;
}
const term = (n: number) => (n < 0 ? ` − ${-n}` : n === 0 ? "" : ` + ${n}`);
/** "(x + 2)(x + 3)" */
export const formatFactored = (p: number, q: number) => `(x${term(p)})(x${term(q)})`;
/** "x² + 5x + 6" */
export function formatTrinomial(b: number, c: number) {
  const bx = b === 0 ? "" : b < 0 ? ` − ${b === -1 ? "" : -b}x` : ` + ${b === 1 ? "" : b}x`;
  return `x²${bx}${term(c)}`;
}
