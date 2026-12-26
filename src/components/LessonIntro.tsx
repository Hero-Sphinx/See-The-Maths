"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import { at, INTROS, type IntroId } from "./intros";

/**
 * A short picture-first explanation shown before a lesson's warm-up.
 * The drawing sketches itself in three beats, each with one line of text.
 * With reduced motion the finished picture shows at once.
 */
export function LessonIntro({ id, children }: { id: IntroId; children: ReactNode }) {
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const intro = INTROS[id];

  if (started) return <>{children}</>;

  return (
    <main className="lesson">
      <header className="lesson-top">
        <div className="lesson-top-row">
          <Link href="/" className="back">← All lessons</Link>
          <p className="step-name">Before you start</p>
        </div>
      </header>
      <section className="card intro" aria-labelledby="intro-title">
        <p className="tag">The idea in 10 seconds</p>
        <h1 id="intro-title">{intro.title}</h1>
        <div className="intro-stage" key={run}>
          <svg className="intro-pic" viewBox="0 0 320 180" role="img" aria-label={intro.alt}>
            {intro.picture}
          </svg>
          <ol className="intro-beats">
            {intro.beats.map((beat, i) => (
              <li key={beat} style={at(i)}>{beat}</li>
            ))}
          </ol>
        </div>
        <button type="button" className="primary" onClick={() => { setStarted(true); window.scrollTo?.(0, 0); }}>
          Start the warm-up
        </button>
        <button type="button" className="link-button" onClick={() => setRun((r) => r + 1)}>
          Watch it again
        </button>
      </section>
    </main>
  );
}
