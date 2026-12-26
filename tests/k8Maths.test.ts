import { describe, expect, it } from "vitest";
import {
  arrayFact, bondPartner, boxVolume, compare, compareFractions, decimalOf, fromTensOnes, rectArea, rectPerimeter, sameFraction, simplify,
  skipCount, toTensOnes,
} from "@/lib/elementary";
import { expand, formatRule, formatSum, hop, percentOf, power, ruleOf, scaleRatio, signed } from "@/lib/middleSchool";

describe("elementary maths", () => {
  it("compares groups and finds bond partners", () => {
    expect(compare(5, 3)).toBe("more");
    expect(compare(2, 4)).toBe("fewer");
    expect(compare(4, 4)).toBe("same");
    expect(bondPartner(10, 6)).toBe(4);
  });
  it("splits tens and ones and skip counts", () => {
    expect(toTensOnes(34)).toEqual({ tens: 3, ones: 4 });
    expect(fromTensOnes(5, 2)).toBe(52);
    expect(skipCount(5, 4)).toEqual([5, 10, 15, 20]);
  });
  it("handles arrays and fractions", () => {
    expect(arrayFact(3, 4)).toBe("3 × 4 = 12");
    expect(simplify(6, 8)).toEqual([3, 4]);
    expect(sameFraction(1, 2, 4, 8)).toBe(true);
    expect(sameFraction(2, 3, 3, 4)).toBe(false);
    expect(compareFractions(1, 2, 1, 4)).toBe(1);
    expect(compareFractions(2, 4, 1, 2)).toBe(0);
  });
  it("measures rectangles, decimals and boxes", () => {
    expect(rectArea(3, 4)).toBe(12);
    expect(rectPerimeter(3, 4)).toBe(14);
    expect(decimalOf(3, 5)).toBe("0.35");
    expect(decimalOf(5, 0)).toBe("0.5");
    expect(decimalOf(0, 7)).toBe("0.07");
    expect(decimalOf(0, 0)).toBe("0");
    expect(decimalOf(10, 0)).toBe("1");
    expect(boxVolume(2, 3, 4)).toBe(24);
  });
});

describe("middle school maths", () => {
  it("scales ratios and works with signed numbers", () => {
    expect(scaleRatio(2, 3, 3)).toEqual([6, 9]);
    expect(signed(-2)).toBe("−2");
    expect(signed(3, true)).toBe("+3");
    expect(hop(3, -5)).toBe(-2);
    expect(formatSum(-3, 5)).toBe("−3 + 5 = 2");
    expect(formatSum(4, -6)).toBe("4 + (−6) = −2");
  });
  it("finds percents and pattern rules", () => {
    expect(percentOf(25, 80)).toBe(20);
    expect(ruleOf([3, 5, 7, 9])).toEqual({ m: 2, b: 1 });
    expect(ruleOf([1, 2, 4])).toBeNull();
    expect(formatRule({ m: 2, b: 1 })).toBe("2n + 1");
    expect(formatRule({ m: 3, b: -1 })).toBe("3n − 1");
    expect(formatRule({ m: 1, b: 0 })).toBe("n");
  });
  it("writes powers out as repeated multiplication", () => {
    expect(power(3, 4)).toBe(81);
    expect(expand(3, 4)).toBe("3 × 3 × 3 × 3");
    expect(expand(5, 0)).toBe("1");
  });
});
