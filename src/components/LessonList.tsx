"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { LevelId } from "@/lib/lessons";
import { BANDS, DEFAULT_LEVEL, LEVELS, isLevelId, lessonsFor, levelInfo } from "@/lib/lessons";
import { STORAGE_KEY, currentStreak, parseProgress } from "@/lib/progress";

export const LEVEL_KEY = "see-the-math:level:v1";
const LEVEL_EVENT = "see-the-math:level";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LEVEL_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LEVEL_EVENT, onChange);
  };
}
const read = (key: string) => () => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const readProgress = read(STORAGE_KEY);
const readLevel = read(LEVEL_KEY);

function useProgress() {
  const raw = useSyncExternalStore(subscribe, readProgress, () => null);
  const progress = parseProgress(raw);
  // Only read the clock in the browser: during prerender raw is null, so the page stays static.
  const streak = raw === null ? 0 : currentStreak(progress.activeDays, new Date());
  return { progress, streak };
}

/** The chosen level, remembered in this browser only. */
function useLevel(): [LevelId, (level: LevelId) => void] {
  const raw = useSyncExternalStore(subscribe, readLevel, () => null);
  const level = isLevelId(raw) ? raw : DEFAULT_LEVEL;
  const choose = (next: LevelId) => {
    try {
      window.localStorage.setItem(LEVEL_KEY, next);
    } catch {
      // Private mode or storage full: the choice just won't be remembered.
    }
    window.dispatchEvent(new Event(LEVEL_EVENT));
  };
  return [level, choose];
}

/** Shown in the top bar once the learner has a streak going. */
export function StreakBadge() {
  const { streak } = useProgress();
  if (streak === 0) return null;
  return <span className="streak">{streak}-day streak</span>;
}

/** Step 1 of "How to use": pick a level. Then the lessons of that level as a path. */
export function LessonList() {
  const { progress } = useProgress();
  const [level, setLevel] = useLevel();
  const lessons = lessonsFor(level);
  const ready = lessons.filter((l) => l.ready);
  const done = ready.filter((l) => progress.lessons[l.id]).length;
  const info = levelInfo(level);

  return (
    <section id="levels" aria-labelledby="levels-title" className="levels-section">
      <h2 id="levels-title" className="path-title">Pick your level</h2>
      <div className="bands">
        {BANDS.map((band) => (
          <div key={band} className="band" role="group" aria-label={band}>
            <p className="band-name" aria-hidden="true">{band}</p>
            <div className="levels">
              {LEVELS.filter((l) => l.band === band).map((l) => (
                <button key={l.id} type="button" className="level" aria-label={l.name} aria-pressed={l.id === level} onClick={() => setLevel(l.id)}>
                  {l.short}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="level-covers"><strong>{info.name}:</strong> {info.covers}</p>

      <h2 className="path-title">
        {info.name} path{ready.length > 0 && `: ${done} of ${ready.length} done`}
      </h2>
      {ready.length === 0 && (
        <p className="level-empty">
          Lessons for {info.name} are on the way. Here is what is coming. Until then, try another level.
        </p>
      )}
      <ol className="path">
        {lessons.map((l, i) => {
          const result = progress.lessons[l.id];
          const state = !l.ready ? "soon" : result ? "done" : "ready";
          return (
            <li key={l.id} className={`stop ${state}`}>
              <span className="stop-node" aria-hidden="true">{result ? "✓" : i + 1}</span>
              <div className="stop-body">
                <div>
                  <h3>{l.title}</h3>
                  <p>{l.idea}</p>
                  <p className="stop-meta">
                    {result ? `Done. Final check ${result.postCorrect} of ${result.postTotal}.` : `${l.minutes} minutes`}
                  </p>
                </div>
                {l.ready ? (
                  <Link className="primary" href={l.href} aria-label={`${result ? "Do again" : "Start"}: ${l.title}`}>
                    {result ? "Again" : "Start"}
                  </Link>
                ) : (
                  <span className="soon-label">Coming soon</span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
