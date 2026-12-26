"use client";

import { useState } from "react";
import { TenFrame } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { COUNT_CHECK } from "@/lib/quiz";

function Fill({ next }: { next: () => void }) {
  const [n, setN] = useState(0);
  return (
    <>
      <h1>Put 7 apples in the box</h1>
      <p>Tap to add an apple. Each apple gets the next number. Stop at 7.</p>
      <TenFrame gold={n} />
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setN((v) => Math.min(10, v + 1))}>Add an apple</button>
        <button type="button" className="secondary" onClick={() => setN((v) => Math.max(0, v - 1))}>Take one out</button>
      </div>
      <p className="readout" aria-live="polite">Apples: <strong>{n}</strong></p>
      {n === 7 ? (
        <>
          <p className="win">7 apples! One row of 5, and 2 more.</p>
          <button type="button" className="primary" onClick={next}>Count these</button>
        </>
      ) : (
        <p className="hint">{n < 7 ? "Add more." : "Too many. Take one out."}</p>
      )}
    </>
  );
}

function HowMany({ next }: { next: () => void }) {
  return (
    <>
      <h1>How many apples?</h1>
      <p>A full row is 5. Count on from 5.</p>
      <TenFrame gold={8} numbered={false} />
      <Pick label="How many apples?" options={["6", "10", "8"]} correct={2} wrongHint="Count the top row (5), then keep going: 6, 7, 8.">
        <p className="win"><strong>8</strong>: 5 on top and 3 more.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function CountLesson() {
  return (
    <LessonShell id="count" explore={["Fill the box", "How many?"]} check={COUNT_CHECK} takeaway="Count each thing once. A full row of the box is 5.">
      {(i, next) => (i === 0 ? <Fill next={next} /> : <HowMany next={next} />)}
    </LessonShell>
  );
}
