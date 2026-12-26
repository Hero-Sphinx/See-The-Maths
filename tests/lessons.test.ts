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
  it("covers algebra through calculus, in order", () => {
    expect(LEVELS.map((l) => l.id)).toEqual(["algebra", "grade10", "grade11", "grade12", "calculus"]);
    expect(isLevelId(DEFAULT_LEVEL)).toBe(true);
    expect(isLevelId("grade9")).toBe(false);
  });
  it("puts limits before derivatives", () => {
    expect(lessonsFor("calculus").map((l) => l.id).slice(0, 2)).toEqual(["limits", "derivative-slope"]);
  });
});
