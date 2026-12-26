import { describe, expect, it } from "vitest";
import { exactLog, formatLog, formatPower, powerSteps, stepName, superscript } from "@/lib/logs";

describe("logs", () => {
  it("builds powers step by step", () => {
    expect(powerSteps(2, 3)).toEqual([1, 2, 4, 8]);
    expect(powerSteps(3, 4)).toEqual([1, 3, 9, 27, 81]);
  });
  it("finds whole-number logarithms", () => {
    expect(exactLog(2, 8)).toBe(3);
    expect(exactLog(2, 64)).toBe(6);
    expect(exactLog(3, 81)).toBe(4);
    expect(exactLog(2, 1)).toBe(0);
    expect(exactLog(2, 12)).toBeNull();
    expect(exactLog(1, 5)).toBeNull();
  });
  it("formats powers and logs", () => {
    expect(superscript(10)).toBe("¹⁰");
    expect(formatPower(2, 5)).toBe("2⁵ = 32");
    expect(formatLog(2, 8, 3)).toBe("log₂ 8 = 3");
    expect(stepName(2)).toBe("doubling");
    expect(stepName(3)).toBe("tripling");
  });
});
