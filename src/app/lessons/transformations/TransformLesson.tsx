"use client";

import { useState } from "react";
import { LessonDone, LessonTop } from "@/components/LessonTop";
import { ParabolaGraph } from "@/components/ParabolaGraph";
import { Quiz } from "@/components/Quiz";
import { nudge } from "@/lib/lines";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import { score, TRANSFORM_CHECK } from "@/lib/quiz";
import type { Parabola } from "@/lib/transform";
import { formatParabola, sameParabola, turningPoint, widthWord } from "@/lib/transform";

const LESSON_ID = "transformations";
const STEPS = ["Warm-up", "Slide up", "Slide sideways", "Stretch", "Match it", "Final check", "Done"] as const;
const PLAIN: Parabola = { a: 1, h: 0, k: 0 };
const TARGET: Parabola = { a: 2, h: -1, k: -3 };

type Key = keyof Parabola;
const RANGES: Record<Key, { min: number; max: number; step: number; what: string }> = {
  a: { min: 0.5, max: 3, step: 0.5, what: "stretch" },
  h: { min: -3, max: 3, step: 1, what: "left and right" },
  k: { min: -3, max: 3, step: 1, what: "up and down" },
};

function Slider({ name, value, onChange }: { name: Key; value: number; onChange: (v: number) => void }) {
  const r = RANGES[name];
  return (
    <label className="slider">
      <span>
        {name} = {String(value).replace("-", "−")} <span className="slider-what">({r.what})</span>
      </span>
      <input type="range" min={r.min} max={r.max} step={r.step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function TransformLesson() {
  const [step, setStep] = useState(0);
  const [p, setP] = useState<Parabola>(PLAIN);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);
  const set = (key: Key) => (v: number) => setP((old) => ({ ...old, [key]: v }));
  const goTo = (s: number) => {
    setP(PLAIN);
    setStep(s);
  };

  function finish(answers: Record<string, number>) {
    const postCorrect = score(TRANSFORM_CHECK, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), LESSON_ID, {
        preCorrect: pre,
        preTotal: TRANSFORM_CHECK.length,
        postCorrect,
        postTotal: TRANSFORM_CHECK.length,
        completedAt: new Date().toISOString(),
      }),
    );
    setStep(6);
  }

  const now = (
    <p className="readout" aria-live="polite">
      Your graph: <strong>{formatParabola(p)}</strong>
    </p>
  );

  const matched = sameParabola(p, TARGET);
  const tip = [nudge(p.a, TARGET.a, "a"), nudge(p.h, TARGET.h, "h"), nudge(p.k, TARGET.k, "k")].find(Boolean);

  return (
    <main className="lesson">
      <LessonTop steps={STEPS} step={step} />

      {step === 0 && (
        <section className="card">
          <p className="tag">Warm-up: 2 quick questions, no pressure</p>
          <Quiz questions={TRANSFORM_CHECK} mode="pre" onDone={(a) => { setPre(score(TRANSFORM_CHECK, a)); goTo(1); }} />
        </section>
      )}

      {step === 1 && (
        <section className="card">
          <h1>Slide it up and down</h1>
          <p>The grey dashed U is y = x². Change k, the number added at the end, and watch the whole U move.</p>
          <ParabolaGraph p={p} showBase />
          <Slider name="k" value={p.k} onChange={set("k")} />
          {now}
          {p.k === 2 ? (
            <>
              <p className="win">Adding 2 lifts every point by 2, so {turningPoint(p)}.</p>
              <button type="button" className="primary" onClick={() => goTo(2)}>Now slide sideways</button>
            </>
          ) : (
            <p className="hint">Lift the U so its bottom sits at y = 2.</p>
          )}
        </section>
      )}

      {step === 2 && (
        <section className="card">
          <h1>Slide it left and right</h1>
          <p>Now change h, the number inside the bracket. Watch the equation as well as the graph.</p>
          <ParabolaGraph p={p} showBase />
          <Slider name="h" value={p.h} onChange={set("h")} />
          {now}
          {p.h === 3 ? (
            <>
              <p className="win">
                It says <strong>x − 3</strong> but the U moved <strong>right</strong> by 3. That is because the bracket is 0 when x = 3, so that is where the bottom goes.
              </p>
              <button type="button" className="primary" onClick={() => goTo(3)}>Now stretch it</button>
            </>
          ) : (
            <p className="hint">Move the bottom of the U to x = 3.</p>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <h1>Stretch it</h1>
          <p>a multiplies every height. Big a pulls the sides up fast. Small a lets them rise slowly.</p>
          <ParabolaGraph p={p} showBase />
          <Slider name="a" value={p.a} onChange={set("a")} />
          {now}
          <p className="readout">This U is <strong className="small-strong">{widthWord(p.a)}</strong></p>
          {p.a === 2 ? (
            <>
              <p className="win">a = 2 doubles every height, so the U gets narrower.</p>
              <button type="button" className="primary" onClick={() => goTo(4)}>Match a graph</button>
            </>
          ) : (
            <p className="hint">Make the U twice as steep as the grey one.</p>
          )}
        </section>
      )}

      {step === 4 && (
        <section className="card">
          <p className="tag">Challenge</p>
          <h1>Match the gold U</h1>
          <p>Use all three sliders until your graph sits on the dashed gold one.</p>
          <ParabolaGraph p={p} target={TARGET} />
          <Slider name="a" value={p.a} onChange={set("a")} />
          <Slider name="h" value={p.h} onChange={set("h")} />
          <Slider name="k" value={p.k} onChange={set("k")} />
          {now}
          {matched ? (
            <>
              <p className="win">Exact match: <strong>{formatParabola(TARGET)}</strong>.</p>
              <button type="button" className="primary" onClick={() => setStep(5)}>Final check</button>
            </>
          ) : (
            <p className="hint">{tip}</p>
          )}
        </section>
      )}

      {step === 5 && (
        <section className="card">
          <p className="tag">Final check: the same 2 questions</p>
          <Quiz questions={TRANSFORM_CHECK} mode="check" onDone={finish} />
        </section>
      )}

      {step === 6 && (
        <LessonDone
          takeaway="In y = a(x − h)² + k, k moves it up, h moves it right, and a stretches it."
          pre={pre}
          post={post}
          total={TRANSFORM_CHECK.length}
        />
      )}
    </main>
  );
}
