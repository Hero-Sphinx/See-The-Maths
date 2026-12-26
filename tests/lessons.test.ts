import { describe, expect, it } from "vitest";
import { DEFAULT_LEVEL, LESSONS, LEVELS, isLevelId, lessonsFor } from "@/lib/lessons";

describe("lesson catalogue", () => {
  it("gives every lesson a known level and a unique id", () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of LESSONS) expect(isLevelId(l.level)).toBe(true);
  });
  it("links every ready lesson to a page", () => {
    for (const l of LESSONS.filter((x) => x.ready)) expect(l.href).toMatch(/^\/lessons\//);
  });
  it("covers Kindergarten through calculus, in order", () => {
    expect(LEVELS.map((l) => l.id)).toEqual([
      "k", "grade1", "grade2", "grade3", "grade4", "grade5", "grade6", "grade7", "grade8", "algebra", "grade10", "grade11", "grade12", "calculus",
    ]);
    for (const l of LEVELS) expect(l.name).toContain(l.short === "K" ? "K" : l.short);
    for (const l of LEVELS) expect(lessonsFor(l.id).filter((x) => x.ready).length).toBeGreaterThanOrEqual(2);
    expect(isLevelId(DEFAULT_LEVEL)).toBe(true);
    expect(isLevelId("grade9")).toBe(false);
  });
  it("puts limits before derivatives", () => {
    expect(lessonsFor("calculus").map((l) => l.id).slice(0, 2)).toEqual(["limits", "derivative-slope"]);
  });
});
