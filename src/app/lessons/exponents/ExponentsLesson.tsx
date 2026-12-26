"use client";

import { useState } from "react";
import { SeqBars } from "@/components/MorePictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { expand, power } from "@/lib/middleSchool";
import { EXPONENTS_CHECK } from "@/lib/quiz";

function Fold({ next }: { next: () => void }) {
  const [folds, setFolds] = useState(0);
  const layers = Array.from({ length: folds + 1 }, (_, i) => power(2, i));
  return (
    <>
      <h1>Fold a paper in half, again and again</h1>
      <p>Each fold doubles the layers. Fold 5 times.</p>
      <SeqBars terms={layers} />
      <button type="button" className="secondary" onClick={() => setFolds((f) => Math.min(5, f + 1))}>Fold it</button>
      <p className="readout" aria-live="polite">
        Folds: <strong>{folds}</strong> &nbsp; Layers: 2<sup>{folds}</sup> = {expand(2, folds)} = <strong>{power(2, folds)}</strong>
      </p>
      {folds === 5 ? (
        <>
          <p className="win">2⁵ = 2 × 2 × 2 × 2 × 2 = <strong>32</strong> layers. The small number counts the 2s.</p>
          <button type="button" className="primary" onClick={next}>Try 3⁴</button>
        </>
      ) : (
        <p className="hint">Keep folding.</p>
      )}
    </>
  );
}

function Three({ next }: { next: () => void }) {
  return (
    <>
      <h1>3⁴ = ?</h1>
      <p>3⁴ means four 3s multiplied: 3 × 3 × 3 × 3.</p>
      <SeqBars terms={[3, 9, 27]} />
      <Pick label="3⁴ =" options={["12", "81", "64"]} correct={1} wrongHint="Not 3 × 4. Multiply: 3 × 3 = 9, × 3 = 27, × 3 = …">
        <p className="win">9, 27, <strong>81</strong>. Exponents grow fast.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function ExponentsLesson() {
  return (
    <LessonShell id="exponents" explore={["Fold the paper", "Try 3⁴"]} check={EXPONENTS_CHECK} takeaway="An exponent counts how many times to multiply a number by itself: 2⁵ = 2 × 2 × 2 × 2 × 2.">
      {(i, next) => (i === 0 ? <Fold next={next} /> : <Three next={next} />)}
    </LessonShell>
  );
}
