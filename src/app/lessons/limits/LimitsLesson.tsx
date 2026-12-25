"use client";

import Link from "next/link";
import { useState } from "react";
import { LIMIT_X_MAX, LIMIT_X_MIN, LimitGraph } from "@/components/LimitGraph";
import { Quiz } from "@/components/Quiz";
import { roundTo } from "@/lib/calculus";
import type { Side } from "@/lib/limits";
import { LIMIT_A, approachX, describeGap, formatValue, halveGap, holeFn, jumpFn } from "@/lib/limits";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import { LIMIT_CHECK, score } from "@/lib/quiz";

const LESSON_ID = "limits";
const STEPS = ["Warm-up", "The hole", "Sneak up", "Challenge", "Two sides", "Check", "Done"] as const;

/** Sneaking up counts as "there" once the gap is this small. */
const CLOSE_ENOUGH = 0.01;
/** Challenge: get f(x) this close to 2 without standing on x = 1. */
const TARGET = 2;
const TOLERANCE = 0.01;

type Gaps = Record<Side, number[]> & { lastSide: Side };
const START: Gaps = { left: [1], right: [1], lastSide: "left" };
const last = (list: number[]) => list[list.length - 1];
/** The x of the side the learner moved most recently, to show on the graph. */
const sneakX = (g: Gaps) => approachX(LIMIT_A, g.lastSide, last(g[g.lastSide]));

/** Buttons that move halfway closer from each side, plus a small table of what f(x) did. */
function SneakUp({ f, gaps, onCloser }: { f: (x: number) => number; gaps: Gaps; onCloser: (side: Side) => void }) {
  return (
    <div className="sneak">
      {(["left", "right"] as const).map((side) => {
        const gap = last(gaps[side]);
        const x = approachX(LIMIT_A, side, gap);
        return (
          <div key={side} className="sneak-side">
            <button type="button" className="secondary" onClick={() => onCloser(side)} disabled={gap <= CLOSE_ENOUGH}>
              {side === "left" ? "← From the left: halfway closer" : "From the right: halfway closer →"}
            </button>
            <p className="readout" aria-live="polite">
              x = {formatValue(x)} · f(x) = <strong>{formatValue(f(x))}</strong>
            </p>
            <p className="hint">{describeGap(gap)}</p>
          </div>
        );
      })}
    </div>
  );
}

export function LimitsLesson() {
  const [step, setStep] = useState(0);
  const [x, setX] = useState(0.4);
  const [seenHole, setSeenHole] = useState(false);
  const [gaps, setGaps] = useState<Gaps>(START);
  const [jumpGaps, setJumpGaps] = useState<Gaps>(START);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);

  const next = () => setStep((s) => s + 1);
  const moveX = (value: number) => {
    setX(value);
    if (value === LIMIT_A) setSeenHole(true);
  };
  const closer = (set: (fn: (g: Gaps) => Gaps) => void) => (side: Side) =>
    set((g) => ({ ...g, [side]: [...g[side], halveGap(last(g[side]))], lastSide: side }));
  const bothClose = (g: Gaps) => last(g.left) <= CLOSE_ENOUGH && last(g.right) <= CLOSE_ENOUGH;

  const y = holeFn(x);
  const hit = x !== LIMIT_A && Math.abs(y - TARGET) < TOLERANCE;

  function finish(answers: Record<string, number>) {
    const postCorrect = score(LIMIT_CHECK, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), LESSON_ID, {
        preCorrect: pre,
        preTotal: LIMIT_CHECK.length,
        postCorrect,
        postTotal: LIMIT_CHECK.length,
        completedAt: new Date().toISOString(),
      }),
    );
    next();
  }

  const slider = (fine: boolean) => (
    <label className="slider">
      <span>Move x: x = {roundTo(x, fine ? 3 : 2).toFixed(fine ? 3 : 2)}</span>
      <input
        type="range"
        min={LIMIT_X_MIN}
        max={LIMIT_X_MAX}
        step={fine ? 0.001 : 0.01}
        value={x}
        onChange={(e) => moveX(Number(e.target.value))}
      />
    </label>
  );

  return (
    <main className="lesson">
      <header className="lesson-top">
        <Link href="/" className="back">← Lessons</Link>
        <ol className="dots" aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
          {STEPS.map((name, i) => (
            <li key={name} className={i < step ? "done" : i === step ? "now" : ""} title={name} />
          ))}
        </ol>
      </header>

      {step === 0 && (
        <section className="card">
          <p className="eyebrow">Warm-up · 2 quick questions</p>
          <Quiz questions={LIMIT_CHECK} mode="pre" onDone={(a) => { setPre(score(LIMIT_CHECK, a)); next(); }} />
        </section>
      )}

      {step === 1 && (
        <section className="card">
          <p className="eyebrow">Step 1</p>
          <h1>A line with a hole in it</h1>
          <p>
            This is f(x) = (x² − 1) ÷ (x − 1). It looks like a straight line, but at x = 1 it would be 0 ÷ 0.
            Slide x onto exactly 1.00 and see what happens.
          </p>
          <LimitGraph kind="hole" f={holeFn} x={x} onX={moveX} />
          {slider(false)}
          <p className="readout" aria-live="polite">
            f(x) = <strong>{formatValue(y, 2)}</strong>
          </p>
          {seenHole ? (
            <>
              <p className="win">At x = 1 there is <strong>no value</strong>: just a hole. But the line clearly heads somewhere…</p>
              <button type="button" className="primary" onClick={next}>Where is it heading?</button>
            </>
          ) : (
            <p className="hint">Slide to exactly x = 1.00.</p>
          )}
        </section>
      )}

      {step === 2 && (
        <section className="card">
          <p className="eyebrow">Step 2</p>
          <h1>Sneak up on the hole</h1>
          <p>You can&rsquo;t stand on x = 1, but you can get as close as you like. Move halfway closer from each side.</p>
          <LimitGraph kind="hole" f={holeFn} x={sneakX(gaps)} />
          <SneakUp f={holeFn} gaps={gaps} onCloser={closer(setGaps)} />
          {bothClose(gaps) ? (
            <>
              <p className="win">
                From both sides, f(x) heads to <strong>2</strong>. That is the <strong>limit</strong>: as x → 1, f(x) → 2,
                even though f(1) has no value.
              </p>
              <button type="button" className="primary" onClick={next}>Try a challenge</button>
            </>
          ) : (
            <p className="hint">Get “extremely close” from both sides.</p>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <p className="eyebrow">Step 3 · Challenge</p>
          <h1>Get f(x) within 0.01 of 2</h1>
          <p>Without standing on x = 1. Use the fine slider.</p>
          <LimitGraph kind="hole" f={holeFn} x={x} onX={moveX} />
          {slider(true)}
          <p className="readout" aria-live="polite">
            f(x) = <strong>{formatValue(y)}</strong>
          </p>
          {hit ? (
            <>
              <p className="win">Nailed it! f({roundTo(x, 3)}) = {formatValue(y)}, within 0.01 of the limit.</p>
              <button type="button" className="primary" onClick={next}>One more idea</button>
            </>
          ) : (
            <p className="hint">
              {x === LIMIT_A ? "That's the hole: no value here. Nudge a tiny bit off 1." : y < TARGET ? "Closer: move right." : "Closer: move left."}
            </p>
          )}
        </section>
      )}

      {step === 4 && (
        <section className="card">
          <p className="eyebrow">Step 4</p>
          <h1>Both sides must agree</h1>
          <p>This graph jumps at x = 1. Sneak up from each side again and compare.</p>
          <LimitGraph kind="jump" f={jumpFn} x={sneakX(jumpGaps)} />
          <SneakUp f={jumpFn} gaps={jumpGaps} onCloser={closer(setJumpGaps)} />
          {bothClose(jumpGaps) ? (
            <>
              <p className="win">
                From the left it heads to <strong>2</strong>, from the right to <strong>3</strong>. They disagree, so the
                limit <strong>does not exist</strong>.
              </p>
              <button type="button" className="primary" onClick={next}>Final check</button>
            </>
          ) : (
            <p className="hint">Get “extremely close” from both sides.</p>
          )}
        </section>
      )}

      {step === 5 && (
        <section className="card">
          <p className="eyebrow">Final check · same 2 questions</p>
          <Quiz questions={LIMIT_CHECK} mode="check" onDone={finish} />
        </section>
      )}

      {step === 6 && (
        <section className="card center">
          <p className="eyebrow">Lesson done</p>
          <h1>A limit is where f(x) is heading, from both sides.</h1>
          <p className="score">
            Warm-up {pre}/{LIMIT_CHECK.length} → Final {post}/{LIMIT_CHECK.length}
          </p>
          <Link href="/" className="primary">Back to lessons</Link>
        </section>
      )}
    </main>
  );
}
