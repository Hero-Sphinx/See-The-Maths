"use client";

import { LessonDone, LessonTop } from "@/components/LessonTop";
import { useState } from "react";
import { CurveGraph, X_MAX, X_MIN } from "@/components/CurveGraph";
import { Quiz } from "@/components/Quiz";
import { describeSlope, derivative, roundTo, secantSlope } from "@/lib/calculus";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import { DERIVATIVE_CHECK, score } from "@/lib/quiz";

const f = (x: number) => x * x;
const LESSON_ID = "derivative-slope";
const STEPS = ["Warm-up", "Drag", "Zoom in", "Tangent", "Check", "Done"] as const;

/** The two tangent challenges: reach this slope (within the tolerance). */
const TARGETS = [0, 2];
const TOLERANCE = 0.15;

export function DerivativeLesson() {
  const [step, setStep] = useState(0);
  const [x, setX] = useState(-1.5);
  const [h, setH] = useState(1.5);
  const [target, setTarget] = useState(0);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);

  const slope = derivative(f, x);
  const hit = Math.abs(slope - TARGETS[target]) <= TOLERANCE;
  const next = () => setStep((s) => s + 1);

  function finish(answers: Record<string, number>) {
    const postCorrect = score(DERIVATIVE_CHECK, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), LESSON_ID, {
        preCorrect: pre,
        preTotal: DERIVATIVE_CHECK.length,
        postCorrect,
        postTotal: DERIVATIVE_CHECK.length,
        completedAt: new Date().toISOString(),
      }),
    );
    next();
  }

  const slider = (
    <label className="slider">
      <span>Move the point: x = {roundTo(x, 2).toFixed(2)}</span>
      <input type="range" min={X_MIN} max={X_MAX} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} />
    </label>
  );

  return (
    <main className="lesson">
      <LessonTop steps={STEPS} step={step} />

      {step === 0 && (
        <section className="card">
          <p className="tag">Warm-up: 2 quick questions, no pressure</p>
          <Quiz questions={DERIVATIVE_CHECK} mode="pre" onDone={(a) => { setPre(score(DERIVATIVE_CHECK, a)); next(); }} />
        </section>
      )}

      {step === 1 && (
        <section className="card">
          <h1>This is the curve y = x²</h1>
          <p>Drag the green dot along it. Notice where it climbs fast and where it is almost flat.</p>
          <CurveGraph f={f} x={x} onX={setX} />
          {slider}
          <button type="button" className="primary" onClick={next}>I can see it</button>
        </section>
      )}

      {step === 2 && (
        <section className="card">
          <h1>Slope between two points</h1>
          <p>
            The gold line joins your dot to a second point. Its slope is <strong>rise ÷ run</strong>. Slide the gap down
            towards zero and watch the slope settle.
          </p>
          <CurveGraph f={f} x={x} onX={setX} h={h} />
          {slider}
          <label className="slider">
            <span>Gap between the points: {roundTo(h, 2).toFixed(2)}</span>
            <input type="range" min={0.01} max={1.5} step={0.01} value={h} onChange={(e) => setH(Number(e.target.value))} />
          </label>
          <p className="readout" aria-live="polite">
            Gold slope: <strong>{roundTo(secantSlope(f, x, h), 2).toFixed(2)}</strong>
          </p>
          {h <= 0.05 ? (
            <>
              <p className="win">When the gap is almost zero, the line only touches the curve. That is the <strong>tangent</strong>.</p>
              <button type="button" className="primary" onClick={next}>Show me the tangent</button>
            </>
          ) : (
            <p className="hint">Keep sliding the gap down…</p>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <p className="tag">Challenge {target + 1} of {TARGETS.length}</p>
          <h1>Make the slope {TARGETS[target]}</h1>
          <p>The green line is the tangent. Its slope <em>is</em> the derivative at your dot.</p>
          <CurveGraph f={f} x={x} onX={setX} showTangent />
          {slider}
          <p className="readout" aria-live="polite">
            Slope here: <strong>{roundTo(slope, 2).toFixed(2)}</strong> ({describeSlope(slope)})
          </p>
          {hit ? (
            <>
              <p className="win">Nailed it! At x = {roundTo(x, 1)} the slope is {TARGETS[target]}.</p>
              <button type="button" className="primary" onClick={() => (target + 1 < TARGETS.length ? setTarget(target + 1) : next())}>
                {target + 1 < TARGETS.length ? "Next challenge" : "Final check"}
              </button>
            </>
          ) : (
            <p className="hint">{slope < TARGETS[target] ? "Steeper: move right." : "Flatter: move left."}</p>
          )}
        </section>
      )}

      {step === 4 && (
        <section className="card">
          <p className="tag">Final check: the same 2 questions</p>
          <Quiz questions={DERIVATIVE_CHECK} mode="check" onDone={finish} />
        </section>
      )}

      {step === 5 && (
        <LessonDone takeaway="The derivative is the slope of the tangent line." pre={pre} post={post} total={DERIVATIVE_CHECK.length} />
      )}
    </main>
  );
}
