"use client";

import { useState } from "react";
import { LessonDone, LessonTop } from "@/components/LessonTop";
import { PowerBars } from "@/components/PowerBars";
import { Quiz } from "@/components/Quiz";
import { formatLog, formatPower, powerSteps } from "@/lib/logs";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import { LOG_CHECK, score } from "@/lib/quiz";

const LESSON_ID = "logarithms";
const STEPS = ["Warm-up", "Double up", "Undo it", "Base 3", "Final check", "Done"] as const;
const UNDO_FROM = 6; // 2⁶ = 64
const BASE3_CHOICES = [3, 4, 27];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function LogLesson() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);
  const goTo = (s: number) => {
    setCount(0);
    setPick(null);
    setStep(s);
  };

  function finish(answers: Record<string, number>) {
    const postCorrect = score(LOG_CHECK, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), LESSON_ID, {
        preCorrect: pre,
        preTotal: LOG_CHECK.length,
        postCorrect,
        postTotal: LOG_CHECK.length,
        completedAt: new Date().toISOString(),
      }),
    );
    setStep(5);
  }

  const doubled = 2 ** count;
  const halved = 2 ** (UNDO_FROM - count);
  const tripled = 3 ** count;

  return (
    <main className="lesson">
      <LessonTop steps={STEPS} step={step} />

      {step === 0 && (
        <section className="card">
          <p className="tag">Warm-up: 2 quick questions, no pressure</p>
          <Quiz questions={LOG_CHECK} mode="pre" onDone={(a) => { setPre(score(LOG_CHECK, a)); goTo(1); }} />
        </section>
      )}

      {step === 1 && (
        <section className="card">
          <h1>Double up</h1>
          <p>Start at 1. Each press doubles the number. Keep going until you reach 32.</p>
          <PowerBars values={powerSteps(2, count)} highlight={count} />
          <p className="readout" aria-live="polite">
            {count === 0 ? <>Now: <strong>1</strong></> : <>After {plural(count, "doubling")}: <strong>{formatPower(2, count)}</strong></>}
          </p>
          {doubled === 32 ? (
            <>
              <p className="win">Five doublings make 32, so <strong>2⁵ = 32</strong>. The small 5 counts the doublings.</p>
              <button type="button" className="primary" onClick={() => goTo(2)}>Now undo it</button>
            </>
          ) : (
            <>
              <button type="button" className="secondary" onClick={() => setCount((c) => c + 1)}>Double it (× 2)</button>
              <p className="hint">Count your presses as you go.</p>
            </>
          )}
        </section>
      )}

      {step === 2 && (
        <section className="card">
          <h1>Undo it</h1>
          <p>Here is 64. Halve it until you get back to 1. How many steps will it take?</p>
          <PowerBars values={powerSteps(2, UNDO_FROM)} highlight={UNDO_FROM - count} />
          <p className="readout" aria-live="polite">
            {count === 0 ? <>Now: <strong>64</strong></> : <>After {plural(count, "halving")}: <strong>{halved}</strong></>}
          </p>
          {halved === 1 ? (
            <>
              <p className="win">
                Six halvings take 64 back to 1. So <strong>{formatLog(2, 64, 6)}</strong>. A logarithm counts the steps: it undoes the power.
              </p>
              <button type="button" className="primary" onClick={() => goTo(3)}>Try base 3</button>
            </>
          ) : (
            <>
              <button type="button" className="secondary" onClick={() => setCount((c) => c + 1)}>Halve it (÷ 2)</button>
              <p className="hint">The green bar shows where you are.</p>
            </>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <h1>Same idea, base 3</h1>
          <p>log₃ 81 asks: how many times do you multiply by 3, starting at 1, to reach 81?</p>
          <PowerBars values={powerSteps(3, count)} highlight={count} />
          <p className="readout" aria-live="polite">
            {count === 0 ? <>Now: <strong>1</strong></> : <>After {plural(count, "tripling")}: <strong>{formatPower(3, count)}</strong></>}
          </p>
          {tripled < 81 && (
            <>
              <button type="button" className="secondary" onClick={() => setCount((c) => c + 1)}>Triple it (× 3)</button>
              <p className="hint">Keep tripling until you reach 81.</p>
            </>
          )}
          {tripled === 81 && (
            <>
              <p className="small-strong">So what is log₃ 81?</p>
              <div className="choice-row" role="group" aria-label="log₃ 81 is">
                {BASE3_CHOICES.map((n) => (
                  <button key={n} type="button" className="secondary" aria-pressed={pick === n} onClick={() => setPick(n)}>{n}</button>
                ))}
              </div>
              {pick === 4 && (
                <>
                  <p className="win">Yes: <strong>{formatLog(3, 81, 4)}</strong>, because {formatPower(3, 4)}.</p>
                  <button type="button" className="primary" onClick={() => setStep(4)}>Final check</button>
                </>
              )}
              {pick !== null && pick !== 4 && (
                <p className="win wrongish">Count the presses, not the bars: 1 → 3 → 9 → 27 → 81 is 4 triplings.</p>
              )}
            </>
          )}
        </section>
      )}

      {step === 4 && (
        <section className="card">
          <p className="tag">Final check: the same 2 questions</p>
          <Quiz questions={LOG_CHECK} mode="check" onDone={finish} />
        </section>
      )}

      {step === 5 && (
        <LessonDone takeaway="A logarithm asks: how many times do I multiply by the base to get this number?" pre={pre} post={post} total={LOG_CHECK.length} />
      )}
    </main>
  );
}
