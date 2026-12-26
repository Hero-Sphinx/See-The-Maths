/** A ripple: the radius grows steadily, but the area grows faster and faster. */
export const circleArea = (r: number) => Math.PI * r * r;
/** Area added as the radius goes from r to r + 1. */
export const ringArea = (r: number) => circleArea(r + 1) - circleArea(r);
/** Instant rate: dA/dt = 2πr · dr/dt. */
export const areaRate = (r: number, drdt: number) => 2 * Math.PI * r * drdt;
/** For a square of side s growing at ds/dt: dA/dt = 2s · ds/dt. */
export const squareRate = (s: number, dsdt: number) => 2 * s * dsdt;
