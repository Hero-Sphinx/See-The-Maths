"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { LessonDone, LessonTop } from "@/components/LessonTop";
import { Quiz } from "@/components/Quiz";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import type { Question } from "@/lib/quiz";
import { score } from "@/lib/quiz";

interface Props {
  id: string;
  /** The middle steps only, e.g. ["Sort the tiles", "Your turn"]. Warm-up, Final check and Done are added. */
  explore: readonly string[];
  check: Question[];
  takeaway: string;
  /** Renders explore step `i` (0-based). Call `next` to move on; each step mounts fresh. */
  children: (i: number, next: () => void) => ReactNode;
}

/**
 * The shared frame of a lesson: warm-up quiz, the lesson's own steps, the same quiz again,
 * then the before/after score. Progress is saved in this browser only.
 */
export function LessonShell({ id, explore, check, takeaway, children }: Props) {
  const steps = ["Warm-up", ...explore, "Final check", "Done"];
  const [step, setStep] = useState(0);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);
  const next = () => setStep((s) => s + 1);
  const finalStep = steps.length - 2;

  function finish(answers: Record<string, number>) {
    const postCorrect = score(check, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), id, {
        preCorrect: pre,
        preTotal: check.length,
        postCorrect,
        postTotal: check.length,
        completedAt: new Date().toISOString(),
      }),
    );
    next();
  }

  return (
    <main className="lesson">
      <LessonTop steps={steps} step={step} />
      {step === 0 && (
        <section className="card">
          <p className="tag">Warm-up: {check.length} quick questions, no pressure</p>
          <Quiz questions={check} mode="pre" onDone={(a) => { setPre(score(check, a)); next(); }} />
        </section>
      )}
      {step > 0 && step < finalStep && (
        <section className="card" key={step}>
          {children(step - 1, next)}
        </section>
      )}
      {step === finalStep && (
        <section className="card">
          <p className="tag">Final check: the same {check.length} questions</p>
          <Quiz questions={check} mode="check" onDone={finish} />
        </section>
      )}
      {step === finalStep + 1 && <LessonDone takeaway={takeaway} pre={pre} post={post} total={check.length} />}
    </main>
  );
}

/** A labelled range slider with the value written out (real minus sign). */
export function Slider({ label, value, min, max, step, onChange, what, unit = "" }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; what?: string; unit?: string;
}) {
  return (
    <label className="slider">
      <span>
        {label} = {String(value).replace("-", "−")}{unit} {what && <span className="slider-what">({what})</span>}
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

/** A row of answer buttons for a quick in-lesson question. Shows `children` once the right one is picked, a hint otherwise. */
export function Pick({ label, options, correct, wrongHint, children }: {
  label: string; options: string[]; correct: number; wrongHint: string; children: ReactNode;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <>
      <div className="choice-row" role="group" aria-label={label}>
        {options.map((o, i) => (
          <button key={o} type="button" className="secondary" aria-pressed={picked === i} onClick={() => setPicked(i)}>{o}</button>
        ))}
      </div>
      {picked === correct && children}
      {picked !== null && picked !== correct && <p className="win wrongish">{wrongHint}</p>}
    </>
  );
}
