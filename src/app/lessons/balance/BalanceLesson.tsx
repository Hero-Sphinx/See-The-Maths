"use client";

import { useState } from "react";
import { Balance } from "@/components/Balance";
import { LessonDone, LessonTop } from "@/components/LessonTop";
import { Quiz } from "@/components/Quiz";
import type { Equation, Move } from "@/lib/algebra";
import { applyMove, formatEquation, formatNumber, isSolved, leftValue, moveLabel, solutionOf, suggestMove, tiltDegrees } from "@/lib/algebra";
import { loadProgress, recordLesson, saveProgress } from "@/lib/progress";
import { BALANCE_CHECK, score } from "@/lib/quiz";

const LESSON_ID = "balance";
const STEPS = ["Warm-up", "The balance", "Solve it", "Challenge", "Check it", "Final check", "Done"] as const;

/** Step 1: x + 2 = 5, where x is really 3. */
const DEMO: Equation = { a: 1, b: 2, c: 5 };
const DEMO_X = 3;
/** Step 2 and step 3 puzzles, each with a few fair moves to choose from (not all of them help). */
const PUZZLE: Equation = { a: 2, b: 3, c: 11 };
const PUZZLE_MOVES: Move[] = [
  { kind: "subtract", n: 3 },
  { kind: "add", n: 3 },
  { kind: "divide", n: 2 },
  { kind: "divide", n: 3 },
];
const CHALLENGE: Equation = { a: 3, b: -4, c: 11 };
const CHALLENGE_MOVES: Move[] = [
  { kind: "add", n: 4 },
  { kind: "subtract", n: 4 },
  { kind: "divide", n: 3 },
  { kind: "multiply", n: 3 },
];

/** A puzzle board: the balance, the moves so far, fair-move buttons and a start-over button. */
function Solver({ start, moves, onSolved }: { start: Equation; moves: Move[]; onSolved: (x: number) => void }) {
  const [history, setHistory] = useState<Equation[]>([start]);
  const eq = history[history.length - 1];
  const solved = isSolved(eq);
  const tip = suggestMove(eq);
  const messy = ![eq.a, eq.b, eq.c].every(Number.isInteger);

  function make(move: Move) {
    const nextEq = applyMove(eq, move);
    setHistory([...history, nextEq]);
    if (isSolved(nextEq)) onSolved(nextEq.c);
  }

  return (
    <>
      <Balance eq={eq} />
      <ol className="eq-steps" aria-label="Your working">
        {history.map((e, i) => (
          <li key={i} className={i === history.length - 1 ? "now" : ""}>{formatEquation(e)}</li>
        ))}
      </ol>
      {!solved && (
        <>
          <div className="moves" role="group" aria-label="Fair moves">
            {moves.map((m) => (
              <button key={moveLabel(m)} type="button" className="secondary" onClick={() => make(m)}>
                {moveLabel(m)}
              </button>
            ))}
          </div>
          {history.length > 1 && (
            <button type="button" className="link-button" onClick={() => setHistory([start])}>Start over</button>
          )}
          <p className="hint">
            {messy
              ? "Decimals make this harder. Press Start over and try a different first move."
              : tip && tip.kind !== "divide"
                ? "Get rid of the plain number on the x side first."
                : "Now get x on its own: divide by the number in front of x."}
          </p>
        </>
      )}
    </>
  );
}

export function BalanceLesson() {
  const [step, setStep] = useState(0);
  const [demo, setDemo] = useState<"start" | "tipped" | "fair">("start");
  const [solvedX, setSolvedX] = useState<number | null>(null);
  const [challengeX, setChallengeX] = useState<number | null>(null);
  const [checkPick, setCheckPick] = useState<number | null>(null);
  const [pre, setPre] = useState(0);
  const [post, setPost] = useState(0);
  const next = () => setStep((s) => s + 1);

  function finish(answers: Record<string, number>) {
    const postCorrect = score(BALANCE_CHECK, answers);
    setPost(postCorrect);
    const storage = typeof window === "undefined" ? undefined : window.localStorage;
    saveProgress(
      storage,
      recordLesson(loadProgress(storage), LESSON_ID, {
        preCorrect: pre,
        preTotal: BALANCE_CHECK.length,
        postCorrect,
        postTotal: BALANCE_CHECK.length,
        completedAt: new Date().toISOString(),
      }),
    );
    next();
  }

  // Step 1 picture: after "left only", the left pan is lighter than the right for the real x.
  const demoEq: Equation = demo === "start" ? DEMO : demo === "tipped" ? { a: 1, b: 0, c: 5 } : { a: 1, b: 0, c: 3 };
  const demoTilt = tiltDegrees(leftValue(demoEq, DEMO_X), demoEq.c);

  const answer = solutionOf(CHALLENGE);
  const checkOptions = [11, 15, 19];

  return (
    <main className="lesson">
      <LessonTop steps={STEPS} step={step} />

      {step === 0 && (
        <section className="card">
          <p className="tag">Warm-up: 2 quick questions, no pressure</p>
          <Quiz questions={BALANCE_CHECK} mode="pre" onDone={(a) => { setPre(score(BALANCE_CHECK, a)); next(); }} />
        </section>
      )}

      {step === 1 && (
        <section className="card">
          <h1>An equation is a balance</h1>
          <p>
            <strong className="eq">{formatEquation(DEMO)}</strong> means both sides weigh the same. The gold box is x, each
            green dot is 1.
          </p>
          <Balance eq={demoEq} tilt={demoTilt} />
          <p className="readout" aria-live="polite">Now: <strong>{formatEquation(demoEq)}</strong></p>
          {demo === "start" && (
            <>
              <p className="hint">Try an unfair move first: take 2 off the left side only.</p>
              <button type="button" className="secondary" onClick={() => setDemo("tipped")}>Take 2 off the left side only</button>
            </>
          )}
          {demo === "tipped" && (
            <>
              <p className="win wrongish">It tips! The left side lost 2 but the right side didn&rsquo;t, so the two sides aren&rsquo;t equal any more.</p>
              <button type="button" className="secondary" onClick={() => setDemo("fair")}>Undo, and take 2 off both sides</button>
            </>
          )}
          {demo === "fair" && (
            <>
              <p className="win">Balanced, and x is alone: <strong>x = 3</strong>. The rule: whatever you do to one side, do to the other.</p>
              <button type="button" className="primary" onClick={next}>Solve one yourself</button>
            </>
          )}
        </section>
      )}

      {step === 2 && (
        <section className="card">
          <h1>Get x on its own</h1>
          <p>Pick fair moves until the left side is just x. Every button changes both sides.</p>
          <Solver start={PUZZLE} moves={PUZZLE_MOVES} onSolved={setSolvedX} />
          {solvedX !== null && (
            <>
              <p className="win">Solved: <strong>x = {formatNumber(solvedX)}</strong>. Plain number first, then divide.</p>
              <button type="button" className="primary" onClick={next}>Try a challenge</button>
            </>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <p className="tag">Challenge</p>
          <h1>This one has a minus</h1>
          <p>Same idea. To undo − 4, you add 4.</p>
          <Solver start={CHALLENGE} moves={CHALLENGE_MOVES} onSolved={setChallengeX} />
          {challengeX !== null && (
            <>
              <p className="win">Nailed it: <strong>x = {formatNumber(challengeX)}</strong>.</p>
              <button type="button" className="primary" onClick={next}>Check the answer</button>
            </>
          )}
        </section>
      )}

      {step === 4 && (
        <section className="card">
          <h1>Check it: put x back in</h1>
          <p>
            You found x = {formatNumber(answer)}. Put it back into <strong className="eq">{formatEquation(CHALLENGE)}</strong>:
            what is 3 × {formatNumber(answer)} − 4?
          </p>
          <div className="moves" role="group" aria-label="Pick the value">
            {checkOptions.map((n) => (
              <button key={n} type="button" className="secondary" onClick={() => setCheckPick(n)} disabled={checkPick === leftValue(CHALLENGE, answer)}>
                {n}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {checkPick !== null && checkPick === leftValue(CHALLENGE, answer) && (
              <>
                <p className="win">3 × 5 − 4 = 11, and the right side is 11. It balances, so x = 5 is right. Always check like this.</p>
                <button type="button" className="primary" onClick={next}>Final check</button>
              </>
            )}
            {checkPick !== null && checkPick !== leftValue(CHALLENGE, answer) && (
              <p className="hint">Not quite. 3 × 5 is 15, then take away 4.</p>
            )}
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="card">
          <p className="tag">Final check: the same 2 questions</p>
          <Quiz questions={BALANCE_CHECK} mode="check" onDone={finish} />
        </section>
      )}

      {step === 6 && (
        <LessonDone takeaway="Do the same to both sides, and the equation stays true." pre={pre} post={post} total={BALANCE_CHECK.length} />
      )}
    </main>
  );
}
