/** y = a · sin(k · x), with x in degrees. */
export const waveAt = (a: number, k: number, deg: number) => a * Math.sin((k * deg * Math.PI) / 180);
/** Degrees for one full wave. */
export const periodOf = (k: number) => 360 / k;
