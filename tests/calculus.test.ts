import { describe, expect, it } from "vitest";
import { clamp, derivative, describeSlope, roundTo, secantSlope, tangentAt } from "@/lib/calculus";

const square = (x: number) => x * x;

describe("secantSlope", () => {
  it("is rise over run", () => {
    expect(secantSlope(square, 1, 1)).toBe(3); // (4 - 1) / 1
  });
  it("approaches the derivative as the gap shrinks", () => {
    const gaps = [1, 0.1, 0.01, 0.001].map((h) => Math.abs(secantSlope(square, 1, h) - 2));
    for (let i = 1; i < gaps.length; i++) expect(gaps[i]).toBeLessThan(gaps[i - 1]);
  });
  it("refuses a zero gap", () => {
    expect(() => secantSlope(square, 1, 0)).toThrow();
  });
});

describe("derivative", () => {
  it.each([[-2, -4], [0, 0], [1, 2], [1.5, 3]])("of x² at %d is 2x = %d", (x, expected) => {
    expect(derivative(square, x)).toBeCloseTo(expected, 6);
  });
  it("matches cos for sin", () => {
    expect(derivative(Math.sin, 0.7)).toBeCloseTo(Math.cos(0.7), 6);
  });
});

describe("tangentAt", () => {
  it("touches the curve at the point", () => {
    const { slope, intercept } = tangentAt(square, 1);
    expect(slope).toBeCloseTo(2, 6);
    expect(slope * 1 + intercept).toBeCloseTo(1, 6);
  });
});

describe("display helpers", () => {
  it("never shows -0", () => {
    expect(Object.is(roundTo(-0.0001, 2), 0)).toBe(true);
  });
  it("clamps", () => {
    expect(clamp(5, -2, 2)).toBe(2);
    expect(clamp(-5, -2, 2)).toBe(-2);
  });
  it("describes slopes in words", () => {
    expect(describeSlope(0.01)).toBe("flat");
    expect(describeSlope(1)).toBe("gentle uphill");
    expect(describeSlope(3)).toBe("steep uphill");
    expect(describeSlope(-3)).toBe("steep downhill");
  });
});
