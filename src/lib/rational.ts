/** y = a / (x − h). Undefined (null) at the wall x = h. */
export const rationalAt = (a: number, h: number, x: number) => (x === h ? null : a / (x - h));
/** The x-values a learner steps through toward 0. */
export const TOWARD_ZERO = [2, 1, 0.5, 0.1, 0.01] as const;
