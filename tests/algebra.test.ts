import { describe, expect, it } from "vitest";
import { applyMove, checks, formatEquation, formatNumber, isSolved, leftValue, moveLabel, solutionOf, suggestMove, tiltDegrees } from "@/lib/algebra";

describe("applyMove", () => {
  it("does the same thing to both sides", () => {
    expect(applyMove({ a: 2, b: 3, c: 11 }, { kind: "subtract", n: 3 })).toEqual({ a: 2, b: 0, c: 8 });
    expect(applyMove({ a: 2, b: 0, c: 8 }, { kind: "divide", n: 2 })).toEqual({ a: 1, b: 0, c: 4 });
    expect(applyMove({ a: 3, b: -4, c: 11 }, { kind: "add", n: 4 })).toEqual({ a: 3, b: 0, c: 15 });
    expect(applyMove({ a: 1, b: 1, c: 2 }, { kind: "multiply", n: 3 })).toEqual({ a: 3, b: 3, c: 6 });
  });
  it("refuses to divide or multiply by 0", () => {
    expect(() => applyMove({ a: 1, b: 0, c: 1 }, { kind: "divide", n: 0 })).toThrow();
    expect(() => applyMove({ a: 1, b: 0, c: 1 }, { kind: "multiply", n: 0 })).toThrow();
  });
  it("never changes the answer, whatever fair moves you make", () => {
    const start = { a: 2, b: 3, c: 11 };
    const after = applyMove(applyMove(start, { kind: "divide", n: 3 }), { kind: "add", n: 5 });
    expect(solutionOf(after)).toBeCloseTo(solutionOf(start));
  });
});

describe("solving", () => {
  it("knows when x is alone", () => {
    expect(isSolved({ a: 1, b: 0, c: 4 })).toBe(true);
    expect(isSolved({ a: 2, b: 0, c: 8 })).toBe(false);
  });
  it("finds and checks the solution", () => {
    expect(solutionOf({ a: 3, b: -4, c: 11 })).toBe(5);
    expect(leftValue({ a: 3, b: -4, c: 11 }, 5)).toBe(11);
    expect(checks({ a: 3, b: -4, c: 11 }, 5)).toBe(true);
    expect(checks({ a: 3, b: -4, c: 11 }, 4)).toBe(false);
  });
  it("suggests the plain number first, then the divide", () => {
    expect(suggestMove({ a: 2, b: 3, c: 11 })).toEqual({ kind: "subtract", n: 3 });
    expect(suggestMove({ a: 3, b: -4, c: 11 })).toEqual({ kind: "add", n: 4 });
    expect(suggestMove({ a: 2, b: 0, c: 8 })).toEqual({ kind: "divide", n: 2 });
    expect(suggestMove({ a: 1, b: 0, c: 4 })).toBeNull();
  });
});

describe("formatting", () => {
  it("writes equations the way a teacher would", () => {
    expect(formatEquation({ a: 2, b: 3, c: 11 })).toBe("2x + 3 = 11");
    expect(formatEquation({ a: 3, b: -4, c: 11 })).toBe("3x − 4 = 11");
    expect(formatEquation({ a: 1, b: 0, c: 4 })).toBe("x = 4");
    expect(formatEquation({ a: -1, b: 2, c: -3 })).toBe("−x + 2 = −3");
    expect(formatEquation({ a: 2 / 3, b: 1, c: 11 / 3 })).toBe("0.67x + 1 = 3.67");
  });
  it("formats numbers without -0 or long decimals", () => {
    expect(formatNumber(-0)).toBe("0");
    expect(formatNumber(1.5)).toBe("1.5");
    expect(formatNumber(-2)).toBe("−2");
  });
  it("labels moves", () => {
    expect(moveLabel({ kind: "subtract", n: 3 })).toBe("− 3 from both sides");
    expect(moveLabel({ kind: "divide", n: 2 })).toBe("÷ 2 on both sides");
  });
});

describe("tiltDegrees", () => {
  it("is level when both sides are equal, and tips toward the heavier side", () => {
    expect(tiltDegrees(5, 5)).toBe(0);
    expect(tiltDegrees(3, 5)).toBeLessThan(0);
    expect(tiltDegrees(9, 5)).toBeGreaterThan(0);
    expect(Math.abs(tiltDegrees(100, 0))).toBe(12);
  });
});
