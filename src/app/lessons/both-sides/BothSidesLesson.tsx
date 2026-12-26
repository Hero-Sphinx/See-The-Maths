"use client";

import { useState } from "react";
import { BalanceBoth } from "@/components/Balance";
import { LessonShell } from "@/components/LessonShell";
import { formatNumber } from "@/lib/algebra";
import { BOTH_SIDES_CHECK } from "@/lib/quiz";
import type { Move2, TwoSided } from "@/lib/twoSided";
import { applyMove2, formatTwo, hint2, isSolved2, moveLabel2, solution2 } from "@/lib/twoSided";

const PUZZLE: TwoSided = { a: 3, b: 2, c: 1, d: 8 };
const PUZZLE_MOVES: Move2[] = [
  { kind: "subX", n: 1 },
  { kind: "subX", n: 3 },
  { kind: "subN", n: 2 },
  { kind: "divide", n: 2 },
];
const CHALLENGE: TwoSided = { a: 4, b: -3, c: 1, d: 9 };
const CHALLENGE_MOVES: Move2[] = [
  { kind: "subX", n: 1 },
  { kind: "addN", n: 3 },
  { kind: "subN", n: 3 },
  { kind: "divide", n: 3 },
];

function Solver2({ start, moves, title, intro, button, next }: {
  start: TwoSided; moves: Move2[]; title: string; intro: string; button: string; next: () => void;
}) {
  const [history, setHistory] = useState<TwoSided[]>([start]);
  const e = history[history.length - 1];
  const solved = isSolved2(e);
  return (
    <>
      <h1>{title}</h1>
      <p>{intro}</p>
      <BalanceBoth e={e} />
      <ol className="eq-steps" aria-label="Your working">
        {history.map((h, i) => <li key={i} className={i === history.length - 1 ? "now" : ""}>{formatTwo(h)}</li>)}
      </ol>
      {solved ? (
        <>
          <p className="win">Solved: <strong>x = {formatNumber(solution2(e))}</strong>. Check: put it back into {formatTwo(start)} and both sides match.</p>
          <button type="button" className="primary" onClick={next}>{button}</button>
        </>
      ) : (
        <>
          <div className="moves" role="group" aria-label="Fair moves">
            {moves.map((m) => (
              <button key={moveLabel2(m)} type="button" className="secondary" onClick={() => setHistory([...history, applyMove2(e, m)])}>
                {moveLabel2(m)}
              </button>
            ))}
          </div>
          {history.length > 1 && <button type="button" className="link-button" onClick={() => setHistory([start])}>Start over</button>}
          <p className="hint">{hint2(e)}</p>
        </>
      )}
    </>
  );
}

export function BothSidesLesson() {
  return (
    <LessonShell
      id="both-sides"
      explore={["Move the x's", "Challenge"]}
      check={BOTH_SIDES_CHECK}
      takeaway="Move all the x's to one side first, then solve it like before."
    >
      {(i, next) =>
        i === 0 ? (
          <Solver2
            start={PUZZLE}
            moves={PUZZLE_MOVES}
            title="x's on both pans"
            intro="Now there are x boxes on both sides. Take the same number of x's off both pans so they are only on one side."
            button="Try a challenge"
            next={next}
          />
        ) : (
          <Solver2
            start={CHALLENGE}
            moves={CHALLENGE_MOVES}
            title="Challenge: 4x − 3 = x + 9"
            intro="Same plan: x's to one side, then the plain numbers, then divide."
            button="Final check"
            next={next}
          />
        )
      }
    </LessonShell>
  );
}
