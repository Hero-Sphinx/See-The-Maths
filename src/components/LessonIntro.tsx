"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { LESSONS, levelInfo } from "@/lib/lessons";
import { BEAT, BeatContext, INTROS, type IntroId } from "./intros";
import { ReadAloud } from "./ReadAloud";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * A short picture-first explanation shown before a lesson's warm-up.
 * The drawing sketches itself in three beats, each with one line of text. Any beat can be
 * tapped to see it again. With reduced motion the finished picture shows at once.
 */
export function LessonIntro({ id, children }: { id: IntroId; children: ReactNode }) {
  const [started, setStarted] = useState(false);
  const [beat, setBeat] = useState(-1);
  const [run, setRun] = useState(0);
  const intro = INTROS[id];
  const lesson = LESSONS.find((l) => l.id === id);
  const book = lesson ? levelInfo(lesson.level).textbook : null;

  // Play the three beats in order. A new run (Watch it again) starts from the top.
  useEffect(() => {
    if (reducedMotion()) {
      const t = setTimeout(() => setBeat(2), 0);
      return () => clearTimeout(t);
    }
    const timers = [0, 1, 2].map((b) => setTimeout(() => setBeat(b), 150 + b * BEAT * 1000));
    return () => timers.forEach(clearTimeout);
  }, [run]);

  if (started) return <>{children}</>;

  const replay = () => {
    setBeat(-1);
    setRun((r) => r + 1);
  };

  return (
    <main className="lesson">
      <header className="lesson-top">
        <div className="lesson-top-row">
          <Link href="/" className="back">← All lessons</Link>
          <p className="step-name">Before you start</p>
        </div>
      </header>
      <section className="card intro" aria-labelledby="intro-title">
        <ReadAloud getText={() => [intro.title, `Where you'll meet this: ${intro.hook}`, ...intro.beats].join(". ")} />
        <p className="tag">The idea in 10 seconds</p>
        <h1 id="intro-title">{intro.title}</h1>
        <p className="intro-hook"><span>Where you&rsquo;ll meet this:</span> {intro.hook}</p>
        <BeatContext.Provider value={beat}>
          <svg className="intro-pic" viewBox="0 0 320 180" role="img" aria-label={intro.alt}>
            {intro.picture}
          </svg>
        </BeatContext.Provider>
        <ol className="intro-beats" aria-label="The idea, step by step">
          {intro.beats.map((text, i) => (
            <li key={text} className={i === beat ? "now" : i < beat ? "seen" : ""}>
              <button type="button" onClick={() => setBeat(i)} aria-current={i === beat ? "step" : undefined}>
                <span className="beat-num" aria-hidden="true">{i + 1}</span>
                <span>{text}</span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="primary" onClick={() => { setStarted(true); window.scrollTo?.(0, 0); }}>
          Start the warm-up
        </button>
        <div className="intro-links">
          <button type="button" className="link-button" onClick={replay}>Watch it again</button>
          {book && (
            <a className="link-button" href={book.url} target="_blank" rel="noopener noreferrer">
              Read more: {book.title} (free textbook)
            </a>
          )}
        </div>
      </section>
    </main>
  );
}
