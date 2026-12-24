/** Learner progress, kept only in the browser (localStorage). Pure logic plus a tiny storage adapter. */

export interface LessonResult {
  preCorrect: number;
  preTotal: number;
  postCorrect: number;
  postTotal: number;
  completedAt: string; // ISO date-time
}

export interface Progress {
  lessons: Record<string, LessonResult>;
  /** Days (YYYY-MM-DD, local time) on which the learner finished at least one lesson. */
  activeDays: string[];
}

export const EMPTY_PROGRESS: Progress = { lessons: {}, activeDays: [] };
export const STORAGE_KEY = "see-the-math:progress:v1";

export function localDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Record a finished lesson. Keeps the best post-check score if the lesson is repeated. */
export function recordLesson(progress: Progress, lessonId: string, result: LessonResult): Progress {
  const previous = progress.lessons[lessonId];
  const best =
    previous && previous.postCorrect / previous.postTotal > result.postCorrect / result.postTotal
      ? { ...result, postCorrect: previous.postCorrect, postTotal: previous.postTotal }
      : result;
  const day = localDay(new Date(result.completedAt));
  const activeDays = progress.activeDays.includes(day)
    ? progress.activeDays
    : [...progress.activeDays, day].sort();
  return { lessons: { ...progress.lessons, [lessonId]: best }, activeDays };
}

/** Consecutive days up to and including today (or yesterday, so a streak survives until today ends). */
export function currentStreak(activeDays: string[], today: Date): number {
  const days = new Set(activeDays);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(localDay(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Parse stored JSON defensively: bad or old data gives empty progress instead of crashing. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return EMPTY_PROGRESS;
  try {
    const data = JSON.parse(raw) as Partial<Progress>;
    if (typeof data !== "object" || data === null) return EMPTY_PROGRESS;
    const lessons = typeof data.lessons === "object" && data.lessons !== null ? data.lessons : {};
    const activeDays = Array.isArray(data.activeDays)
      ? data.activeDays.filter((d): d is string => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))
      : [];
    return { lessons: lessons as Record<string, LessonResult>, activeDays };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function loadProgress(storage: Pick<Storage, "getItem"> | undefined): Progress {
  try {
    return parseProgress(storage?.getItem(STORAGE_KEY) ?? null);
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(storage: Pick<Storage, "setItem"> | undefined, progress: Progress): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private mode or full storage: progress just isn't saved. The lesson still works.
  }
}
