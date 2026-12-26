/**
 * Number tracing for the Kindergarten writing lessons. Pure and tested; TraceDigit only draws it
 * and feeds in pointer positions.
 *
 * Each digit is drawn in a 100 × 140 box (top line y = 15, baseline y = 125) as one or more
 * strokes, in the order and direction children are taught. A stroke is followed by checkpoints
 * spaced along it. A checkpoint counts only when the finger reaches it in order, so scribbling
 * over the number or tracing it backwards does not finish it.
 */

export interface Point { x: number; y: number }
export type Stroke = Point[];

export const GLYPH_W = 100;
export const GLYPH_H = 140;

/** Points along an ellipse arc. Angles in degrees; 0 is right, 90 is down (SVG y points down). */
function arc(cx: number, cy: number, rx: number, ry: number, from: number, to: number, steps = 24): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
  });
}
const pts = (...xy: [number, number][]): Point[] => xy.map(([x, y]) => ({ x, y }));

/** Strokes for each digit, in writing order. */
export const DIGITS: Record<string, Stroke[]> = {
  "0": [arc(50, 70, 32, 54, 270, -90, 40)],
  "1": [pts([34, 38], [55, 15], [55, 125])],
  "2": [[...arc(50, 46, 28, 30, 195, 385, 24), ...pts([22, 125], [80, 125])]],
  "3": [[...arc(50, 42, 25, 25, 205, 450, 20), ...arc(50, 96, 29, 29, 270, 520, 22)]],
  "4": [pts([60, 15], [20, 90], [84, 90]), pts([62, 50], [62, 125])],
  "5": [[...pts([74, 15], [32, 15], [30, 66]), ...arc(50, 94, 30, 30, 232, 500, 24)]],
  "6": [[...arc(66, 82, 40, 66, 268, 180, 14), ...arc(52, 98, 27, 27, 180, -180, 28)]],
  "7": [pts([20, 15], [80, 15], [40, 125])],
  "8": [[...arc(50, 41, 24, 24, 270, 90, 16), ...arc(50, 96, 29, 29, 270, 630, 32), ...arc(50, 41, 24, 24, 90, -90, 16)]],
  "9": [[...arc(50, 44, 27, 28, 0, -360, 28), ...pts([77, 44], [74, 125])]],
};

/** Strokes for a whole number (each digit placed side by side), e.g. "10". */
export function glyphStrokes(text: string): Stroke[] {
  return [...text].flatMap((ch, i) => (DIGITS[ch] ?? []).map((stroke) => stroke.map((p) => ({ x: p.x + i * GLYPH_W, y: p.y }))));
}

export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export const strokeLength = (s: Stroke) => s.slice(1).reduce((sum, p, i) => sum + dist(s[i], p), 0);

/** Checkpoints every `step` units along a stroke, always including both ends. */
export function resample(stroke: Stroke, step = 6): Point[] {
  if (stroke.length < 2) return [...stroke];
  const out: Point[] = [stroke[0]];
  let carry = 0;
  for (let i = 1; i < stroke.length; i++) {
    const a = stroke[i - 1];
    const b = stroke[i];
    const len = dist(a, b);
    let t = step - carry;
    while (t <= len) {
      out.push({ x: a.x + ((b.x - a.x) * t) / len, y: a.y + ((b.y - a.y) * t) / len });
      t += step;
    }
    carry = len - (t - step);
  }
  const last = stroke[stroke.length - 1];
  if (dist(out[out.length - 1], last) > step / 3) out.push(last);
  return out;
}

export interface TraceConfig {
  /** How close the finger must be to a checkpoint (in glyph units; the glyph is 100 wide). */
  radius: number;
  /** How many checkpoints ahead may be reached at once, so a quick finger is not punished. */
  lookahead: number;
  /** Share of a stroke's checkpoints needed, with its last one, to finish the stroke. */
  finish: number;
  step: number;
}

export const TRACE_CONFIG: TraceConfig = { radius: 13, lookahead: 4, finish: 0.85, step: 6 };

export interface Trace {
  checkpoints: Point[][];
  /** For each stroke, how many checkpoints have been reached in order. */
  reached: number[];
  /** The stroke being traced now (equals the stroke count when done). */
  current: number;
  done: boolean;
}

export function newTrace(text: string, cfg: TraceConfig = TRACE_CONFIG): Trace {
  const checkpoints = glyphStrokes(text).map((s) => resample(s, cfg.step));
  return { checkpoints, reached: checkpoints.map(() => 0), current: 0, done: checkpoints.length === 0 };
}

/** Feed one finger position. */
export function traceAt(t: Trace, p: Point, cfg: TraceConfig = TRACE_CONFIG): Trace {
  if (t.done) return t;
  const cps = t.checkpoints[t.current];
  let r = t.reached[t.current];
  // Move forward to the furthest checkpoint within reach, a few at a time.
  let moved = true;
  while (moved && r < cps.length) {
    moved = false;
    for (let k = Math.min(cps.length - 1, r + cfg.lookahead); k >= r; k--) {
      if (dist(p, cps[k]) <= cfg.radius) {
        r = k + 1;
        moved = true;
        break;
      }
    }
  }
  const reached = [...t.reached];
  reached[t.current] = r;
  const finished = r >= cps.length || (r >= Math.ceil(cps.length * cfg.finish) && dist(p, cps[cps.length - 1]) <= cfg.radius);
  if (!finished) return { ...t, reached };
  reached[t.current] = cps.length;
  const current = t.current + 1;
  return { ...t, reached, current, done: current >= t.checkpoints.length };
}

/** Feed a finger movement from a to b, filling in the gap so fast moves still count. */
export function traceSegment(t: Trace, a: Point, b: Point, cfg: TraceConfig = TRACE_CONFIG): Trace {
  const n = Math.max(1, Math.ceil(dist(a, b) / (cfg.radius / 2)));
  let out = t;
  for (let i = 1; i <= n; i++) out = traceAt(out, { x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n }, cfg);
  return out;
}

/** Share of all checkpoints reached, 0 to 1. */
export function traceProgress(t: Trace): number {
  const total = t.checkpoints.reduce((s, c) => s + c.length, 0);
  return total === 0 ? 1 : t.reached.reduce((s, r) => s + r, 0) / total;
}

/** An SVG path for a stroke. */
export const strokePath = (s: Stroke) => s.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
