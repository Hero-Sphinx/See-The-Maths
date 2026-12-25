"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { LESSONS } from "@/lib/lessons";
import { STORAGE_KEY, currentStreak, parseProgress } from "@/lib/progress";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
const readRaw = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

function useProgress() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const progress = parseProgress(raw);
  // Only read the clock in the browser: during prerender raw is null, so the page stays static.
  const streak = raw === null ? 0 : currentStreak(progress.activeDays, new Date());
  return { progress, streak };
}

/** Shown in the top bar once the learner has a streak going. */
export function StreakBadge() {
  const { streak } = useProgress();
  if (streak === 0) return null;
  return <span className="streak">{streak}-day streak</span>;
}

/** The lessons as a path: they build on each other, so the order is part of the information. */
export function LessonList() {
  const { progress } = useProgress();
  const ready = LESSONS.filter((l) => l.ready);
  const done = ready.filter((l) => progress.lessons[l.id]).length;

  return (
    <section aria-labelledby="path-title">
      <h2 id="path-title" className="path-title">
        Your path{done > 0 && `: ${done} of ${ready.length} done`}
      </h2>
      <ol className="path">
        {LESSONS.map((l, i) => {
          const result = progress.lessons[l.id];
          const state = !l.ready ? "soon" : result ? "done" : "ready";
          return (
            <li key={l.id} className={`stop ${state}`}>
              <span className="stop-node" aria-hidden="true">{result ? "✓" : i + 1}</span>
              <div className="stop-body">
                <div>
                  <h2>{l.title}</h2>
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
