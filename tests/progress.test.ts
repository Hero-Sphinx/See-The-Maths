import { describe, expect, it } from "vitest";
import { EMPTY_PROGRESS, currentStreak, loadProgress, localDay, parseProgress, recordLesson, saveProgress } from "@/lib/progress";

const result = (postCorrect: number, when: string) => ({
  preCorrect: 0, preTotal: 2, postCorrect, postTotal: 2, completedAt: when,
});

describe("recordLesson", () => {
  it("stores the result and the day", () => {
    const p = recordLesson(EMPTY_PROGRESS, "a", result(2, "2026-12-24T12:00:00"));
    expect(p.lessons.a.postCorrect).toBe(2);
    expect(p.activeDays).toEqual(["2026-12-24"]);
  });
  it("keeps the best final score when a lesson is repeated", () => {
    let p = recordLesson(EMPTY_PROGRESS, "a", result(2, "2026-12-24T12:00:00"));
    p = recordLesson(p, "a", result(1, "2026-12-25T12:00:00"));
    expect(p.lessons.a.postCorrect).toBe(2);
    expect(p.activeDays).toEqual(["2026-12-24", "2026-12-25"]);
  });
  it("does not duplicate a day", () => {
    let p = recordLesson(EMPTY_PROGRESS, "a", result(1, "2026-12-24T09:00:00"));
    p = recordLesson(p, "b", result(1, "2026-12-24T18:00:00"));
    expect(p.activeDays).toEqual(["2026-12-24"]);
  });
});

describe("currentStreak", () => {
  const today = new Date(2026, 11, 24);
  it("counts consecutive days ending today", () => {
    expect(currentStreak(["2026-12-22", "2026-12-23", "2026-12-24"], today)).toBe(3);
  });
  it("still counts if the learner has not studied yet today", () => {
    expect(currentStreak(["2026-12-22", "2026-12-23"], today)).toBe(2);
  });
  it("breaks on a missed day", () => {
    expect(currentStreak(["2026-12-20", "2026-12-24"], today)).toBe(1);
    expect(currentStreak(["2026-12-21"], today)).toBe(0);
  });
  it("works across a month boundary", () => {
    expect(currentStreak(["2026-11-30", "2026-12-01"], new Date(2026, 11, 1))).toBe(2);
  });
});

describe("parseProgress", () => {
  it("survives bad data", () => {
    expect(parseProgress("not json")).toEqual(EMPTY_PROGRESS);
    expect(parseProgress("null")).toEqual(EMPTY_PROGRESS);
    expect(parseProgress(null)).toEqual(EMPTY_PROGRESS);
    expect(parseProgress('{"activeDays":["2026-12-24", 5, "bad"]}').activeDays).toEqual(["2026-12-24"]);
  });
});

describe("storage adapter", () => {
  it("round-trips and never throws", () => {
    const store = new Map<string, string>();
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    const p = recordLesson(EMPTY_PROGRESS, "a", result(2, "2026-12-24T12:00:00"));
    saveProgress(storage, p);
    expect(loadProgress(storage)).toEqual(p);
    const broken = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("full"); } };
    expect(loadProgress(broken)).toEqual(EMPTY_PROGRESS);
    expect(() => saveProgress(broken, p)).not.toThrow();
    expect(localDay(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});
