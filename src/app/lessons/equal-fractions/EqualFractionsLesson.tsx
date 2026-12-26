"use client";

import { useState } from "react";
import { FractionBar } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { EQUAL_FRACTIONS_CHECK } from "@/lib/quiz";

function Split({ next }: { next: () => void }) {
  const [k, setK] = useState(1);
  return (
    <>
      <h1>Cut 3/4 into eighths</h1>
      <p>Cut every part of the bar into smaller equal pieces. The shaded amount never changes.</p>
      <FractionBar parts={4} shaded={3} />
      <FractionBar parts={4 * k} shaded={3 * k} color="green" />
      <Slider label="cut each part into" value={k} min={1} max={3} step={1} onChange={setK} />
      <p className="readout" aria-live="polite">3/4 = <strong>{3 * k}/{4 * k}</strong></p>
      {k === 2 ? (
        <>
          <p className="win">3/4 = <strong>6/8</strong>. Same amount, more pieces: multiply top and bottom by the same number.</p>
          <button type="button" className="primary" onClick={next}>Your turn</button>
        </>
      ) : (
        <p className="hint">Find the cut that makes 8 parts in all.</p>
      )}
    </>
  );
}

function YourTurn({ next }: { next: () => void }) {
  return (
    <>
      <h1>1/2 = ?/8</h1>
      <p>Cut each half into 4 pieces.</p>
      <FractionBar parts={2} shaded={1} />
      <FractionBar parts={8} shaded={4} color="green" />
      <Pick label="1/2 = ?/8" options={["2", "4", "6"]} correct={1} wrongHint="Count the green pieces under the gold half.">
        <p className="win">1/2 = <strong>4/8</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function EqualFractionsLesson() {
  return (
    <LessonShell id="equal-fractions" explore={["Cut into eighths", "Your turn"]} check={EQUAL_FRACTIONS_CHECK} takeaway="Multiply the top and bottom by the same number and the fraction stays the same size.">
      {(i, next) => (i === 0 ? <Split next={next} /> : <YourTurn next={next} />)}
    </LessonShell>
  );
}
