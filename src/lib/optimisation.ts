/** A rectangle pen from a fixed length of fence: width w, the other side is perimeter/2 − w. */
export const fenceArea = (perimeter: number, w: number) => w * (perimeter / 2 - w);
/** The width with the biggest area: a square. */
export const bestWidth = (perimeter: number) => perimeter / 4;
