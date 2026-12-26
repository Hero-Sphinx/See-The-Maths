"use client";

import { useState } from "react";
import { LessonShell } from "@/components/LessonShell";
import { TermTiles } from "@/components/Pictures";
import type { Term } from "@/lib/likeTerms";
import { collect, formatCollected, formatTerms } from "@/lib/likeTerms";
import { LIKE_TERMS_CHECK } from "@/lib/quiz";

const FIRST: Term[] = [{ coef: 2, x: true }, { coef: 3, x: false }, { coef: 1, x: true }, { coef: 1, x: false }];
const SECOND: Term[] = [{ coef: 1, x: true }, { coef: 5, x: false }, { coef: 3, x: true }, { coef: 2, x: false }];

function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <span>{label}</span>
      <button type="button" className="secondary" aria-label={`One fewer ${label}`} onClick={() => onChange(Math.max(0, value - 1))}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" className="secondary" aria-label={`One more ${label}`} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

function Sort({ next }: { next: () => void }) {
  const [grouped, setGrouped] = useState(false);
  const { xs, ones } = collect(FIRST);
  return (
    <>
      <h1>Sort the tiles</h1>
      <p>Here is {formatTerms(FIRST)} as tiles: gold boxes are x&rsquo;s, green dots are 1&rsquo;s. They are all mixed up.</p>
      <TermTiles terms={FIRST} grouped={grouped} />
      {!grouped ? (
        <>
          <button type="button" className="secondary" onClick={() => setGrouped(true)}>Slide like terms together</button>
          <p className="hint">Like terms are the same kind of tile. Press the button and watch.</p>
        </>
      ) : (
        <>
          <p className="readout">2x + x = <strong>3x</strong> and 3 + 1 = <strong>4</strong></p>
          <p className="win">{formatTerms(FIRST)} is just <strong>{formatCollected(xs, ones)}</strong>. Same tiles, tidier.</p>
          <button type="button" className="primary" onClick={next}>Your turn</button>
        </>
      )}
    </>
  );
}

function CountUp({ next }: { next: () => void }) {
  const [xs, setXs] = useState(0);
  const [ones, setOnes] = useState(0);
  const [grouped, setGrouped] = useState(false);
  const goal = collect(SECOND);
  const right = xs === goal.xs && ones === goal.ones;
  return (
    <>
      <h1>Your turn: {formatTerms(SECOND)}</h1>
      <p>Count the tiles and build the short answer.</p>
      <TermTiles terms={SECOND} grouped={grouped} />
      {!grouped && <button type="button" className="link-button" onClick={() => setGrouped(true)}>Slide them together for me</button>}
      <Stepper label="x's" value={xs} onChange={setXs} />
      <Stepper label="1's" value={ones} onChange={setOnes} />
      <p className="readout" aria-live="polite">Your answer: <strong>{formatCollected(xs, ones)}</strong></p>
      {right ? (
        <>
          <p className="win">Yes: {formatTerms(SECOND)} = <strong>{formatCollected(xs, ones)}</strong>.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">Count the gold boxes for the x&rsquo;s and the green dots for the plain numbers.</p>
      )}
    </>
  );
}

export function LikeTermsLesson() {
  return (
    <LessonShell
      id="like-terms"
      explore={["Sort the tiles", "Your turn"]}
      check={LIKE_TERMS_CHECK}
      takeaway="Add the x's to the x's and the numbers to the numbers. Never mix the two."
    >
      {(i, next) => (i === 0 ? <Sort next={next} /> : <CountUp next={next} />)}
    </LessonShell>
  );
}
