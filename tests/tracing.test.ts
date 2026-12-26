import { describe, expect, it } from "vitest";
import {
  DIGITS, GLYPH_H, GLYPH_W, TRACE_CONFIG, dist, glyphStrokes, newTrace, resample, strokeLength, traceAt, traceProgress, traceSegment,
  type Point, type Trace,
} from "@/lib/tracing";

/** Run a finger along every stroke of `text`, in order, the way a child would. */
function traceAll(text: string, wobble = 0): Trace {
  let t = newTrace(text);
  for (const stroke of glyphStrokes(text)) {
    for (let i = 1; i < stroke.length; i++) {
      const off = (p: Point, k: number) => ({ x: p.x + (k % 2 ? wobble : -wobble), y: p.y });
      t = traceSegment(t, off(stroke[i - 1], i - 1), off(stroke[i], i));
    }
  }
  return t;
}

describe("digit shapes", () => {
  it("has every digit inside the writing box", () => {
    for (const [digit, strokes] of Object.entries(DIGITS)) {
      for (const p of strokes.flat()) {
        expect(p.x, digit).toBeGreaterThanOrEqual(0);
        expect(p.x, digit).toBeLessThanOrEqual(GLYPH_W);
        expect(p.y, digit).toBeGreaterThanOrEqual(10);
        expect(p.y, digit).toBeLessThanOrEqual(GLYPH_H - 10);
      }
    }
    expect(Object.keys(DIGITS).sort()).toEqual(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]);
  });

  it("starts 1 at the top and writes 4 in two strokes", () => {
    expect(DIGITS["1"][0][1].y).toBe(15);
    expect(DIGITS["4"]).toHaveLength(2);
  });

  it("places the digits of 10 side by side", () => {
    const strokes = glyphStrokes("10");
    expect(strokes).toHaveLength(2);
    expect(Math.min(...strokes[1].map((p) => p.x))).toBeGreaterThan(GLYPH_W);
  });
});

describe("resample", () => {
  it("spaces checkpoints evenly and keeps both ends", () => {
    const line = [{ x: 0, y: 0 }, { x: 30, y: 0 }];
    const cps = resample(line, 6);
    expect(cps).toHaveLength(6);
    expect(cps[0]).toEqual({ x: 0, y: 0 });
    expect(cps[cps.length - 1]).toEqual({ x: 30, y: 0 });
    expect(strokeLength(line)).toBe(30);
  });
});

describe("tracing", () => {
  it.each(Object.keys(DIGITS))("finishes %s when traced along its strokes", (digit) => {
    const t = traceAll(digit);
    expect(t.done).toBe(true);
    expect(traceProgress(t)).toBe(1);
  });

  it("forgives a wobbly finger", () => {
    expect(traceAll("3", TRACE_CONFIG.radius * 0.6).done).toBe(true);
    expect(traceAll("10", TRACE_CONFIG.radius * 0.6).done).toBe(true);
  });

  it("does not count tracing backwards", () => {
    let t = newTrace("7");
    const s = [...glyphStrokes("7")[0]].reverse();
    for (let i = 1; i < s.length; i++) t = traceSegment(t, s[i - 1], s[i]);
    // Passing the start of the top bar on the way out picks up a few checkpoints, never the number.
    expect(t.done).toBe(false);
    expect(t.current).toBe(0);
    expect(traceProgress(t)).toBeLessThan(0.35);
  });

  it("does not count scribbles away from the number", () => {
    let t = newTrace("2");
    for (let i = 0; i < 50; i++) t = traceAt(t, { x: (i * 37) % 100, y: 135 - ((i * 11) % 6) });
    expect(t.done).toBe(false);
  });

  it("needs the strokes of 4 in order", () => {
    let t = newTrace("4");
    const [first, second] = glyphStrokes("4");
    for (let i = 1; i < second.length; i++) t = traceSegment(t, second[i - 1], second[i]);
    expect(t.current).toBe(0);
    for (let i = 1; i < first.length; i++) t = traceSegment(t, first[i - 1], first[i]);
    expect(t.current).toBe(1);
    for (let i = 1; i < second.length; i++) t = traceSegment(t, second[i - 1], second[i]);
    expect(t.done).toBe(true);
  });

  it("fills in fast moves between two far points on the path", () => {
    const [a, b] = [glyphStrokes("1")[0][1], glyphStrokes("1")[0][2]];
    let t = traceSegment(newTrace("1"), glyphStrokes("1")[0][0], a);
    t = traceSegment(t, a, b);
    expect(dist(a, b)).toBeGreaterThan(100);
    expect(t.done).toBe(true);
  });
});
