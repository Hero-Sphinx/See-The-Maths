"use client";

import { useState } from "react";
import { FractionBar } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { FRACTIONS_CHECK } from "@/lib/quiz";

function Shade({ next }: { next: () => void }) {
  const [n, setN] = useState(0);
  return (
    <>
      <h1>Shade 3/4 of the bar</h1>
      <p>The bar is cut into 4 equal parts. 3/4 means 3 of those 4 parts.</p>
      <FractionBar parts={4} shaded={n} />
      <Slider label="parts shaded" value={n} min={0} max={4} step={1} onChange={setN} />
      <p className="readout" aria-live="polite">Shaded: <strong>{n}/4</strong></p>
      {n === 3 ? (
        <>
          <p className="win"><strong>3/4</strong>: 3 parts shaded, out of 4 equal parts.</p>
          <button type="button" className="primary" onClick={next}>Compare</button>
        </>
      ) : (
        <p className="hint">The bottom number (4) is how many parts. The top number (3) is how many to shade.</p>
      )}
    </>
  );
}

function Compare({ next }: { next: () => void }) {
  return (
    <>
      <h1>Which is bigger: 1/2 or 1/4?</h1>
      <p>Top bar: 1/2. Bottom bar: 1/4. Same size bars.</p>
      <FractionBar parts={2} shaded={1} />
      <FractionBar parts={4} shaded={1} color="green" />
      <Pick label="Which is bigger?" options={["1/4", "1/2", "the same"]} correct={1} wrongHint="Look at the shaded parts. Which one covers more of the bar?">
        <p className="win"><strong>1/2</strong> is bigger. Fewer parts means bigger parts.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function FractionsLesson() {
  return (
    <LessonShell id="fractions" explore={["Shade 3/4", "Compare"]} check={FRACTIONS_CHECK} takeaway="A fraction is parts of a whole cut into equal pieces: top counts the shaded parts, bottom counts all parts.">
      {(i, next) => (i === 0 ? <Shade next={next} /> : <Compare next={next} />)}
    </LessonShell>
  );
}
