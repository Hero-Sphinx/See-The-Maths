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

export function LessonList() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const progress = parseProgress(raw);
  // Only read the clock in the browser: during prerender raw is null, so the page stays static.
  const streak = raw === null ? 0 : currentStreak(progress.activeDays, new Date());
  const done = LESSONS.filter((l) => progress.lessons[l.id]).length;

  return (
    <>
      <p className="stats" aria-live="polite">
        {done} of {LESSONS.filter((l) => l.ready).length} ready lessons done
        {streak > 0 && <> · 🔥 {streak}-day streak</>}
      </p>
      <ul className="lessons">
        {LESSONS.map((l) => {
          const result = progress.lessons[l.id];
          return (
            <li key={l.id} className={`lesson-card ${l.ready ? "" : "soon"}`}>
              <div>
                <h2>{l.title}</h2>
                <p>{l.idea}</p>
                <p className="meta">
                  {l.minutes} min
                  {result && <> · ✓ done, final check {result.postCorrect}/{result.postTotal}</>}
                </p>
              </div>
              {l.ready ? (
                <Link className="primary" href={l.href}>{result ? "Again" : "Start"}</Link>
              ) : (
                <span className="badge">Coming soon</span>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
