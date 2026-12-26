"use client";

import { useState } from "react";
import { LessonDone, LessonTop } from "@/components/LessonTop";
import { LineGraph } from "@/components/LineGraph";
import { Quiz } from "@/components/Quiz";
import { formatLine, nudge, riseOverRun, sameLine, yIntercept } from "@/lib/lines";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import { LINES_CHECK, score } from "@/lib/quiz";

const LESSON_ID = "lines";
const STEPS = ["Warm-up", "Meet b", "Meet m", "Match 1", "Match 2", "Final check", "Done"] as const;
const TARGET_1 = { m: 2, b: -1 };
const TARGET_2 = { m: -0.5, b: 3 };

function Slider({ name, value, onChange, what }: { name: "m" | "b"; value: number; onChange: (v: number) => void; what: string }) {
  return (
    <label className="slider">
      <span>
        {name} = {String(value).replace("-", "−")} <span className="slider-what">({what})</span>
      </span>
      <input type="range" min={-3} max={3} step={0.5} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function LinesLesson() {
  const [step, setStep] = useState(0);
  const [m, setM] = useState(1);
  const [b, setB] = useState(0);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);
  const next = () => setStep((s) => s + 1);
  const goTo = (s: number, start: { m: number; b: number }) => {
    setM(start.m);
    setB(start.b);
    setStep(s);
  };

  function finish(answers: Record<string, number>) {
    const postCorrect = score(LINES_CHECK, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), LESSON_ID, {
        preCorrect: pre,
        preTotal: LINES_CHECK.length,
        postCorrect,
        postTotal: LINES_CHECK.length,
        completedAt: new Date().toISOString(),
      }),
    );
    next();
  }

  const lineNow = (
    <p className="readout" aria-live="polite">
      Your line: <strong>{formatLine(m, b)}</strong>
    </p>
  );

  const match = (target: { m: number; b: number }, after: () => void, button: string) => {
    const done = sameLine(m, b, target.m, target.b);
    const tips = [nudge(m, target.m, "m"), nudge(b, target.b, "b")].filter(Boolean);
    return (
      <>
        <LineGraph m={m} b={b} target={target} />
        <Slider name="m" value={m} onChange={setM} what="steepness" />
        <Slider name="b" value={b} onChange={setB} what="where it crosses the y-axis" />
        {lineNow}
        {done ? (
          <>
            <p className="win">Exact match: <strong>{formatLine(target.m, target.b)}</strong>.</p>
            <button type="button" className="primary" onClick={after}>{button}</button>
          </>
        ) : (
          <p className="hint">{tips[0]}</p>
        )}
      </>
    );
  };

  return (
    <main className="lesson">
      <LessonTop steps={STEPS} step={step} />

      {step === 0 && (
        <section className="card">
          <p className="tag">Warm-up: 2 quick questions, no pressure</p>
          <Quiz questions={LINES_CHECK} mode="pre" onDone={(a) => { setPre(score(LINES_CHECK, a)); goTo(1, { m: 1, b: 0 }); }} />
        </section>
      )}

      {step === 1 && (
        <section className="card">
          <h1>Meet b: where it crosses</h1>
          <p>Every straight line can be written y = mx + b. Start with b. Slide it and watch the green dot on the y-axis.</p>
          <LineGraph m={m} b={b} />
          <Slider name="b" value={b} onChange={setB} what="where it crosses the y-axis" />
          {lineNow}
          {b === 2 ? (
            <>
              <p className="win">The line {yIntercept(b)}. That is what <strong>b</strong> does: it moves the line up and down.</p>
              <button type="button" className="primary" onClick={() => goTo(2, { m: 1, b: 0 })}>Now meet m</button>
            </>
          ) : (
            <p className="hint">Make the line cross the y-axis at 2.</p>
          )}
        </section>
      )}

      {step === 2 && (
        <section className="card">
          <h1>Meet m: how steep</h1>
          <p>m is the slope. The gold steps show it: go 1 step right, then up (or down) by m.</p>
          <LineGraph m={m} b={b} showRise />
          <Slider name="m" value={m} onChange={setM} what="steepness" />
          {lineNow}
          <p className="readout">The line goes <strong className="small-strong">{riseOverRun(m)}</strong></p>
          {m < 0 ? (
            <>
              <p className="win">Downhill! A <strong>negative m</strong> means the line falls as you go right. Bigger numbers mean steeper.</p>
              <button type="button" className="primary" onClick={() => goTo(3, { m: 0, b: 0 })}>Match a line</button>
            </>
          ) : (
            <p className="hint">Make the line go downhill from left to right.</p>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <p className="tag">Challenge 1 of 2</p>
          <h1>Match the gold line</h1>
          <p>Use both sliders until your line sits exactly on the dashed gold one.</p>
          {match(TARGET_1, () => goTo(4, { m: 0, b: 0 }), "Next challenge")}
        </section>
      )}

      {step === 4 && (
        <section className="card">
          <p className="tag">Challenge 2 of 2</p>
          <h1>Now a gentle downhill one</h1>
          <p>Hint: it crosses high up, and falls half a step for every step right.</p>
          {match(TARGET_2, next, "Final check")}
        </section>
      )}

      {step === 5 && (
        <section className="card">
          <p className="tag">Final check: the same 2 questions</p>
          <Quiz questions={LINES_CHECK} mode="check" onDone={finish} />
        </section>
      )}

      {step === 6 && (
        <LessonDone takeaway="In y = mx + b, m is the steepness and b is where it crosses the y-axis." pre={pre} post={post} total={LINES_CHECK.length} />
      )}
    </main>
  );
}
