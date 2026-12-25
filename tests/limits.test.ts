import { describe, expect, it } from "vitest";
import {
  LIMIT_A,
  approachX,
  describeGap,
  formatValue,
  halveGap,
  holeFn,
  jumpFn,
  limitVerdict,
  oneSidedValue,
} from "@/lib/limits";

describe("holeFn", () => {
  it("has no value at x = 1", () => {
    expect(Number.isNaN(holeFn(1))).toBe(true);
  });
  it("equals x + 1 everywhere else", () => {
    for (const x of [-2, 0, 0.9, 1.001, 3]) expect(holeFn(x)).toBeCloseTo(x + 1, 9);
  });
});

describe("approachX", () => {
  it("steps to the chosen side", () => {
    expect(approachX(1, "left", 0.1)).toBeCloseTo(0.9);
    expect(approachX(1, "right", 0.1)).toBeCloseTo(1.1);
  });
  it("refuses a zero or negative gap", () => {
    expect(() => approachX(1, "left", 0)).toThrow();
    expect(() => approachX(1, "right", -1)).toThrow();
  });
});

describe("halveGap", () => {
  it("halves until the floor and never reaches zero", () => {
    expect(halveGap(1)).toBe(0.5);
    let gap = 1;
    for (let i = 0; i < 30; i++) gap = halveGap(gap);
    expect(gap).toBe(0.001);
  });
});

describe("one-sided values and the verdict", () => {
  it("finds the limit 2 at the hole, from both sides", () => {
    const left = oneSidedValue(holeFn, LIMIT_A, "left");
    const right = oneSidedValue(holeFn, LIMIT_A, "right");
    expect(left).toBeCloseTo(2, 5);
    expect(right).toBeCloseTo(2, 5);
    expect(limitVerdict(left, right)).toEqual({ exists: true, value: 2 });
  });

  it("says the limit does not exist at a jump", () => {
    const left = oneSidedValue(jumpFn, LIMIT_A, "left");
    const right = oneSidedValue(jumpFn, LIMIT_A, "right");
    expect(left).toBeCloseTo(2, 5);
    expect(right).toBeCloseTo(3, 5);
    expect(limitVerdict(left, right).exists).toBe(false);
  });

  it("treats a missing value as no limit", () => {
    expect(limitVerdict(NaN, 2).exists).toBe(false);
    expect(limitVerdict(Infinity, Infinity).exists).toBe(false);
  });
});

describe("display helpers", () => {
  it("never shows NaN or -0 to learners", () => {
    expect(formatValue(NaN)).toBe("no value");
    expect(formatValue(-0.0001)).toBe("0.000");
    expect(formatValue(1.9999, 2)).toBe("2.00");
  });
  it("describes distance in words", () => {
    expect(describeGap(1)).toBe("far away");
    expect(describeGap(0.25)).toBe("getting close");
    expect(describeGap(0.05)).toBe("very close");
    expect(describeGap(0.005)).toBe("extremely close");
    expect(describeGap(0)).toBe("right on it");
  });
});

describe("LIMIT_CHECK", () => {
  it("has a valid answer for every question", async () => {
    const { LIMIT_CHECK } = await import("@/lib/quiz");
    for (const q of LIMIT_CHECK) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });
});
