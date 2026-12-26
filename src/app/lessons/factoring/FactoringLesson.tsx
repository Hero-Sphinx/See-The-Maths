"use client";

import { useState } from "react";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { AreaModel } from "@/components/MorePictures";
import { formatFactored, formatTrinomial } from "@/lib/factoring";
import { FACTORING_CHECK } from "@/lib/quiz";

function Build({ next }: { next: () => void }) {
  const [p, setP] = useState(1);
  const [q, setQ] = useState(1);
  const done = p + q === 5 && p * q === 6;
  return (
    <>
      <h1>Build x² + 5x + 6 as a rectangle</h1>
      <p>A rectangle (x + p) wide and (x + q) tall is made of one x², p + q strips of x, and p × q small squares. Make it match x² + 5x + 6.</p>
      <AreaModel p={p} q={q} />
      <Slider label="p" value={p} min={0} max={6} step={1} onChange={setP} />
      <Slider label="q" value={q} min={0} max={6} step={1} onChange={setQ} />
      <p className="readout" aria-live="polite">
        Strips: p + q = <strong>{p + q}</strong> (want 5) &nbsp; Small squares: p × q = <strong>{p * q}</strong> (want 6)
      </p>
      {done ? (
        <>
          <p className="win">{formatTrinomial(5, 6)} = <strong>{formatFactored(Math.min(p, q), Math.max(p, q))}</strong>. Factoring is finding the rectangle.</p>
          <button type="button" className="primary" onClick={next}>Your turn</button>
        </>
      ) : (
        <p className="hint">You need two numbers that add to 5 and multiply to 6.</p>
      )}
    </>
  );
}

function YourTurn({ next }: { next: () => void }) {
  return (
    <>
      <h1>Factor x² + 7x + 12</h1>
      <p>Find two numbers that add to 7 and multiply to 12.</p>
      <Pick label="x² + 7x + 12 =" options={["(x + 2)(x + 6)", "(x + 1)(x + 12)", "(x + 3)(x + 4)"]} correct={2} wrongHint="Those multiply to 12, but do they add to 7?">
        <AreaModel p={3} q={4} />
        <p className="win">3 + 4 = 7 and 3 × 4 = 12, so x² + 7x + 12 = <strong>(x + 3)(x + 4)</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function FactoringLesson() {
  return (
    <LessonShell id="factoring" explore={["Build the rectangle", "Your turn"]} check={FACTORING_CHECK} takeaway="To factor x² + bx + c, find two numbers that add to b and multiply to c.">
      {(i, next) => (i === 0 ? <Build next={next} /> : <YourTurn next={next} />)}
    </LessonShell>
  );
}
