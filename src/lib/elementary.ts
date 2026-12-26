/** Pure maths for the Kindergarten to Grade 5 lessons. */

export type Compare = "more" | "fewer" | "same";
/** How group a compares with group b. */
export const compare = (a: number, b: number): Compare => (a > b ? "more" : a < b ? "fewer" : "same");

/** The other part of a number bond: total = part + partner. */
export const bondPartner = (total: number, part: number) => total - part;

/** 34 → { tens: 3, ones: 4 } */
export const toTensOnes = (n: number) => ({ tens: Math.floor(n / 10), ones: n % 10 });
export const fromTensOnes = (tens: number, ones: number) => tens * 10 + ones;

/** The first `count` numbers you land on when hopping by `step` from 0. */
export const skipCount = (step: number, count: number) => Array.from({ length: count }, (_, i) => step * (i + 1));

/** An array of rows × cols: its multiplication fact. */
export const arrayFact = (rows: number, cols: number) => `${rows} × ${cols} = ${rows * cols}`;

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** 6/8 → [3, 4] */
export const simplify = (n: number, d: number): [number, number] => {
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
};
/** True when n1/d1 and n2/d2 name the same amount. */
export const sameFraction = (n1: number, d1: number, n2: number, d2: number) => n1 * d2 === n2 * d1;
/** Which is bigger: −1 if a/b < c/d, 0 if equal, 1 if bigger. */
export const compareFractions = (a: number, b: number, c: number, d: number) => Math.sign(a * d - c * b);

export const rectArea = (w: number, h: number) => w * h;
export const rectPerimeter = (w: number, h: number) => 2 * (w + h);

/** tenths and hundredths shaded on a hundred grid → "0.35" */
export function decimalOf(tenths: number, hundredths: number): string {
  const total = tenths * 10 + hundredths;
  // toFixed(2) then drop trailing zeros: 0.50 → 0.5, 0.00 → 0, 1.00 → 1.
  return (total / 100).toFixed(2).replace(/\.?0+$/, "");
}

export const boxVolume = (l: number, w: number, h: number) => l * w * h;
