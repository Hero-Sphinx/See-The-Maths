import { describe, expect, it } from "vitest";
import { formatLine, lineAt, nudge, riseOverRun, sameLine, yIntercept } from "@/lib/lines";

describe("lines", () => {
  it("evaluates y = mx + b", () => {
    expect(lineAt(2, -1, 3)).toBe(5);
    expect(lineAt(-0.5, 3, 2)).toBe(2);
  });
  it("compares lines", () => {
    expect(sameLine(2, -1, 2, -1)).toBe(true);
    expect(sameLine(2, -1, 2, 1)).toBe(false);
  });
  it("writes lines the way a textbook does", () => {
    expect(formatLine(2, -1)).toBe("y = 2x − 1");
    expect(formatLine(-1, 4)).toBe("y = −x + 4");
    expect(formatLine(1, 0)).toBe("y = x");
    expect(formatLine(0, 3)).toBe("y = 3");
    expect(formatLine(0, 0)).toBe("y = 0");
    expect(formatLine(-0.5, 3)).toBe("y = −0.5x + 3");
  });
  it("describes slope and intercept in words", () => {
    expect(riseOverRun(2)).toBe("up 2 for every 1 step right");
    expect(riseOverRun(-0.5)).toBe("down 0.5 for every 1 step right");
    expect(riseOverRun(0)).toMatch(/flat/);
    expect(yIntercept(-1)).toBe("crosses the y-axis at y = −1");
  });
  it("nudges toward the target", () => {
    expect(nudge(1, 2, "m")).toMatch(/too small/);
    expect(nudge(3, 2, "m")).toMatch(/too big/);
    expect(nudge(2, 2, "m")).toBeNull();
  });
});
