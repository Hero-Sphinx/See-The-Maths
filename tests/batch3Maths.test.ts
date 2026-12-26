import { describe, expect, it } from "vitest";
import { findFactors, formatFactored, formatTrinomial } from "@/lib/factoring";
import { bestWidth, fenceArea } from "@/lib/optimisation";
import { hypotenuse, isRightTriangle, missingLeg, round2 } from "@/lib/pythagoras";
import { rationalAt, TOWARD_ZERO } from "@/lib/rational";
import { areaRate, circleArea, ringArea, squareRate } from "@/lib/relatedRates";
import { arithmetic, arithmeticSum, geometric } from "@/lib/sequences";
import { periodOf, waveAt } from "@/lib/sineWaves";
import { ratios, sides } from "@/lib/trigRatios";
import { addVec, formatVec, magnitude } from "@/lib/vectors";

describe("pythagoras", () => {
  it("finds the long side and checks right triangles", () => {
    expect(hypotenuse(3, 4)).toBe(5);
    expect(missingLeg(10, 6)).toBe(8);
    expect(missingLeg(3, 5)).toBeNaN();
    expect(isRightTriangle(5, 12, 13)).toBe(true);
    expect(isRightTriangle(2, 3, 4)).toBe(false);
    expect(round2(hypotenuse(2, 5))).toBe("5.39");
  });
});

describe("trig ratios", () => {
  it("gives SOH CAH TOA values", () => {
    expect(ratios(30).sin).toBe(0.5);
    expect(ratios(45).tan).toBe(1);
    expect(ratios(60).cos).toBe(0.5);
    expect(sides(10, 30).opposite).toBeCloseTo(5);
  });
});

describe("factoring", () => {
  it("finds the two numbers and formats both forms", () => {
    expect(findFactors(5, 6)).toEqual([2, 3]);
    expect(findFactors(7, 12)).toEqual([3, 4]);
    expect(findFactors(-1, -6)).toEqual([-3, 2]);
    expect(findFactors(1, 5)).toBeNull();
    expect(formatFactored(2, 3)).toBe("(x + 2)(x + 3)");
    expect(formatFactored(-3, 2)).toBe("(x − 3)(x + 2)");
    expect(formatTrinomial(5, 6)).toBe("x² + 5x + 6");
    expect(formatTrinomial(-1, -6)).toBe("x² − x − 6");
  });
});

describe("sequences", () => {
  it("builds and sums patterns", () => {
    expect(arithmetic(3, 4, 4)).toEqual([3, 7, 11, 15]);
    expect(geometric(1, 3, 4)).toEqual([1, 3, 9, 27]);
    expect(arithmeticSum(1, 1, 10)).toBe(55);
    expect(arithmeticSum(3, 4, 4)).toBe(36);
  });
});

describe("sine waves", () => {
  it("has the right height and period", () => {
    expect(waveAt(2, 1, 90)).toBeCloseTo(2);
    expect(waveAt(1, 2, 45)).toBeCloseTo(1);
    expect(periodOf(2)).toBe(180);
  });
});

describe("rational functions", () => {
  it("blows up near the wall and is undefined on it", () => {
    expect(TOWARD_ZERO.map((x) => rationalAt(1, 0, x))).toEqual([0.5, 1, 2, 10, 100]);
    expect(rationalAt(1, 2, 2)).toBeNull();
    expect(rationalAt(1, 2, 3)).toBe(1);
  });
});

describe("vectors", () => {
  it("adds tip to tail and measures length", () => {
    expect(addVec([3, 1], [-2, 3])).toEqual([1, 4]);
    expect(magnitude([3, 4])).toBe(5);
    expect(formatVec([-2, 3])).toBe("(−2, 3)");
  });
});

describe("optimisation", () => {
  it("finds the biggest pen", () => {
    expect(fenceArea(20, 3)).toBe(21);
    expect(fenceArea(20, 5)).toBe(25);
    expect(bestWidth(20)).toBe(5);
    for (let w = 1; w <= 9; w++) expect(fenceArea(20, w)).toBeLessThanOrEqual(25);
  });
});

describe("related rates", () => {
  it("grows the area faster as the radius grows", () => {
    expect(circleArea(1)).toBeCloseTo(Math.PI);
    expect(ringArea(4)).toBeGreaterThan(ringArea(1));
    expect(areaRate(5, 1)).toBeCloseTo(10 * Math.PI);
    expect(squareRate(10, 1)).toBe(20);
  });
});
