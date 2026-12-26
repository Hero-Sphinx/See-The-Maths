import { describe, expect, it } from "vitest";
import { rectArea, rectangles } from "@/lib/area";
import { chainRate, gearTurns } from "@/lib/chain";
import { expAt, firstOvertake, linearAt, stepsToReach } from "@/lib/exponential";
import { applyRule, formatRule, isFunction } from "@/lib/functions";
import { collect, formatCollected, formatTerms } from "@/lib/likeTerms";
import { endBehaviour, maxTurns, rootsFor, sampleShape } from "@/lib/polynomials";
import { formatQuad, quadAt, roots, vertexOf } from "@/lib/quadratics";
import { formatPoint, intersect } from "@/lib/systems";
import { applyMove2, formatTwo, hint2, isSolved2, moveLabel2, solution2 } from "@/lib/twoSided";
import { describeTrig, exactTrig, pointAt } from "@/lib/unitCircle";

describe("like terms", () => {
  it("collects and formats", () => {
    const t = [{ coef: 2, x: true }, { coef: 3, x: false }, { coef: 1, x: true }, { coef: 1, x: false }];
    expect(formatTerms(t)).toBe("2x + 3 + x + 1");
    expect(collect(t)).toEqual({ xs: 3, ones: 4 });
    expect(formatCollected(3, 4)).toBe("3x + 4");
    expect(formatTerms([{ coef: 4, x: true }, { coef: -1, x: false }])).toBe("4x − 1");
    expect(formatCollected(1, 0)).toBe("x");
  });
});

describe("x on both sides", () => {
  it("solves 5x + 2 = 2x + 11", () => {
    let e = { a: 5, b: 2, c: 2, d: 11 };
    expect(formatTwo(e)).toBe("5x + 2 = 2x + 11");
    expect(hint2(e)).toMatch(/one side/);
    e = applyMove2(e, { kind: "subX", n: 2 });
    expect(formatTwo(e)).toBe("3x + 2 = 11");
    e = applyMove2(applyMove2(e, { kind: "subN", n: 2 }), { kind: "divide", n: 3 });
    expect(isSolved2(e)).toBe(true);
    expect(solution2(e)).toBe(3);
    expect(hint2({ a: 0, b: 2, c: -2, d: 8 })).toMatch(/Start over/);
    expect(moveLabel2({ kind: "subX", n: 1 })).toBe("− x from both sides");
    expect(() => applyMove2(e, { kind: "divide", n: 0 })).toThrow();
  });
});

describe("systems", () => {
  it("finds where two lines meet", () => {
    expect(intersect(1, 1, -1, 5)).toEqual({ x: 2, y: 3 });
    expect(intersect(2, 1, 2, -3)).toBeNull();
    expect(formatPoint({ x: -1, y: 0.5 })).toBe("(−1, 0.5)");
  });
});

describe("quadratics", () => {
  it("vertex, roots and formatting", () => {
    expect(quadAt(1, -4, 3, 2)).toBe(-1);
    expect(vertexOf(1, -4, 3)).toEqual({ x: 2, y: -1 });
    expect(roots(1, -4, 3)).toEqual([1, 3]);
    expect(roots(1, 0, 1)).toEqual([]);
    expect(formatQuad(1, -4, 3)).toBe("y = x² − 4x + 3");
    expect(formatQuad(-1, 0, 2)).toBe("y = −x² + 2");
  });
});

describe("functions", () => {
  it("applies rules and spots non-functions", () => {
    expect(applyRule({ mul: 2, add: 1 }, 3)).toBe(7);
    expect(formatRule({ mul: 2, add: 1 })).toBe("× 2, then + 1");
    expect(isFunction([[1, 5], [2, 5], [3, 5]])).toBe(true);
    expect(isFunction([[1, 2], [1, 3]])).toBe(false);
  });
});

describe("exponential", () => {
  it("doubling overtakes adding", () => {
    expect(linearAt(10, 10, 6)).toBe(70);
    expect(expAt(1, 2, 6)).toBe(64);
    expect(firstOvertake(10, 10, 1, 2)).toBe(7);
    expect(stepsToReach(1, 2, 1000)).toBe(10);
  });
});

describe("polynomials", () => {
  it("reads ends from degree and sign", () => {
    expect(endBehaviour(2, 1)).toEqual({ left: "up", right: "up" });
    expect(endBehaviour(3, 1)).toEqual({ left: "down", right: "up" });
    expect(endBehaviour(4, -1)).toEqual({ left: "down", right: "down" });
    expect(maxTurns(4)).toBe(3);
    expect(rootsFor(3)).toEqual([-2, 0, 2]);
    expect(Math.abs(sampleShape(3, 1)(0))).toBeLessThan(1e-9);
    expect(sampleShape(3, 1)(3)).toBeGreaterThan(0);
  });
});

describe("unit circle", () => {
  it("gives exact values for special angles", () => {
    expect(pointAt(90)).toEqual({ x: 0, y: 1 });
    expect(exactTrig(150)).toEqual({ cos: "−√3/2", sin: "1/2" });
    expect(exactTrig(225)).toEqual({ cos: "−√2/2", sin: "−√2/2" });
    expect(exactTrig(20)).toBeNull();
    expect(describeTrig("cos", 60)).toBe("cos 60° = 1/2 ≈ 0.5");
    expect(describeTrig("sin", 90)).toBe("sin 90° = 1");
  });
});

describe("chain rule", () => {
  it("multiplies rates", () => {
    expect(gearTurns(1, [3, 2])).toEqual([1, 3, 6]);
    expect(chainRate(6, 3)).toBe(18);
  });
});

describe("area", () => {
  it("squeezes the true area between left and right sums", () => {
    const f = (x: number) => x * x;
    const lo = rectArea(rectangles(f, 0, 2, 12, "left"));
    const hi = rectArea(rectangles(f, 0, 2, 12, "right"));
    expect(lo).toBeLessThan(8 / 3);
    expect(hi).toBeGreaterThan(8 / 3);
    expect(hi - lo).toBeCloseTo(8 / 12);
  });
});
