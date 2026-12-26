/** Pythagoras: in a right triangle, a² + b² = c². */
export const hypotenuse = (a: number, b: number) => Math.sqrt(a * a + b * b);
export const missingLeg = (c: number, a: number) => (c <= a ? NaN : Math.sqrt(c * c - a * a));
/** True when a² + b² = c² (to rounding). */
export const isRightTriangle = (a: number, b: number, c: number) => Math.abs(a * a + b * b - c * c) < 1e-9;
/** 2 decimal places, trailing zeros dropped: 5 → "5", 5.385… → "5.39". */
export const round2 = (n: number) => String(Math.round(n * 100) / 100);
