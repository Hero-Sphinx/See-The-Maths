/** First n terms of an arithmetic sequence: start a, add d each time. */
export const arithmetic = (a: number, d: number, n: number) => Array.from({ length: n }, (_, k) => a + k * d);
/** First n terms of a geometric sequence: start a, multiply by r each time. */
export const geometric = (a: number, r: number, n: number) => Array.from({ length: n }, (_, k) => a * r ** k);
/** Sum of the first n terms of an arithmetic sequence: n × (first + last) / 2. */
export const arithmeticSum = (a: number, d: number, n: number) => (n * (2 * a + (n - 1) * d)) / 2;
