import { describe, expect, it } from "vitest";
import { formatParabola, parabolaAt, sameParabola, turningPoint, widthWord } from "@/lib/transform";

describe("transform", () => {
  it("evaluates a(x − h)² + k", () => {
    expect(parabolaAt({ a: 1, h: 0, k: 0 }, 3)).toBe(9);
    expect(parabolaAt({ a: 2, h: 1, k: -3 }, 3)).toBe(5);
  });
  it("formats the equation the way a textbook writes it", () => {
    expect(formatParabola({ a: 1, h: 0, k: 0 })).toBe("y = x²");
    expect(formatParabola({ a: 1, h: 3, k: 2 })).toBe("y = (x − 3)² + 2");
    expect(formatParabola({ a: 2, h: -1, k: -3 })).toBe("y = 2(x + 1)² − 3");
    expect(formatParabola({ a: 0.5, h: 0, k: 0 })).toBe("y = 0.5x²");
    expect(formatParabola({ a: -1, h: 0, k: 1 })).toBe("y = −x² + 1");
  });
  it("names the turning point and width", () => {
    expect(turningPoint({ a: 1, h: 3, k: -1 })).toBe("the turning point is at (3, −1)");
    expect(widthWord(1)).toBe("the same width as y = x²");
    expect(widthWord(2)).toBe("2 times as steep: narrower");
    expect(widthWord(0.5)).toBe("0.5 times as steep: wider");
  });
  it("compares parabolas", () => {
    expect(sameParabola({ a: 2, h: -1, k: -3 }, { a: 2, h: -1, k: -3 })).toBe(true);
    expect(sameParabola({ a: 2, h: 1, k: -3 }, { a: 2, h: -1, k: -3 })).toBe(false);
  });
});
