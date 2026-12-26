/** SOH CAH TOA for an angle in degrees. Values rounded to 2 decimals. */
const rad = (deg: number) => (deg * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;
export function ratios(deg: number) {
  return { sin: r2(Math.sin(rad(deg))), cos: r2(Math.cos(rad(deg))), tan: r2(Math.tan(rad(deg))) };
}
/** Side lengths of a right triangle with this hypotenuse and angle. */
export function sides(hyp: number, deg: number) {
  return { opposite: hyp * Math.sin(rad(deg)), adjacent: hyp * Math.cos(rad(deg)) };
}
