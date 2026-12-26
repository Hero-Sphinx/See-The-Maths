/** Pure helpers for the unit circle: the point at an angle is (cos θ, sin θ). */
import { formatNumber } from "./algebra";

export function pointAt(deg: number): { x: number; y: number } {
  const rad = (deg * Math.PI) / 180;
  const clean = (v: number) => (Math.abs(v) < 1e-12 ? 0 : v);
  return { x: clean(Math.cos(rad)), y: clean(Math.sin(rad)) };
}

const EXACT: Record<number, [string, string]> = {
  0: ["1", "0"],
  30: ["√3/2", "1/2"],
  45: ["√2/2", "√2/2"],
  60: ["1/2", "√3/2"],
  90: ["0", "1"],
};

const signed = (value: number, text: string) => (text === "0" || value >= 0 ? text : `−${text}`);

/** Exact cos and sin for the special angles (multiples of 30° and 45°), otherwise null. */
export function exactTrig(deg: number): { cos: string; sin: string } | null {
  const d = ((deg % 360) + 360) % 360;
  const r = d % 180;
  const ref = r <= 90 ? r : 180 - r;
  const row = EXACT[ref];
  if (!row) return null;
  const p = pointAt(d);
  return { cos: signed(p.x, row[0]), sin: signed(p.y, row[1]) };
}

/** "cos 30° = √3/2 ≈ 0.87". */
export function describeTrig(fn: "cos" | "sin", deg: number): string {
  const p = pointAt(deg);
  const value = fn === "cos" ? p.x : p.y;
  const exact = exactTrig(deg);
  const approx = formatNumber(value);
  const ex = exact ? exact[fn] : null;
  return ex && ex.replace("−", "-") !== String(value) && ex !== approx ? `${fn} ${deg}° = ${ex} ≈ ${approx}` : `${fn} ${deg}° = ${approx}`;
}
