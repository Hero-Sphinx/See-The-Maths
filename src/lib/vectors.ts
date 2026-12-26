export type Vec = [number, number];
export const addVec = (u: Vec, v: Vec): Vec => [u[0] + v[0], u[1] + v[1]];
export const magnitude = (v: Vec) => Math.hypot(v[0], v[1]);
const n = (x: number) => String(x).replace("-", "−");
export const formatVec = (v: Vec) => `(${n(v[0])}, ${n(v[1])})`;
