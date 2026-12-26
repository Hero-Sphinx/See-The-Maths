"use client";

import { useState } from "react";
import { RatioRows } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { scaleRatio } from "@/lib/middleSchool";
import { RATIOS_CHECK } from "@/lib/quiz";

function Batches({ next }: { next: () => void }) {
  const [k, setK] = useState(1);
  const [flour, milk] = scaleRatio(2, 3, k);
  return (
    <>
      <h1>Pancakes for a crowd</h1>
      <p>One batch is 2 cups of flour (gold) to 3 cups of milk (green). You have 6 cups of flour. How many batches?</p>
      <RatioRows a={2} b={3} batches={k} />
      <Slider label="batches" value={k} min={1} max={5} step={1} onChange={setK} />
      <p className="readout" aria-live="polite">Flour : milk = <strong>{flour} : {milk}</strong></p>
      {flour === 6 ? (
        <>
          <p className="win">3 batches: <strong>6 : 9</strong>. Same taste, because the ratio 2 : 3 is kept.</p>
          <button type="button" className="primary" onClick={next}>Lemonade</button>
        </>
      ) : (
        <p className="hint">{flour < 6 ? "Not enough flour used yet." : "That needs more than 6 cups of flour."}</p>
      )}
    </>
  );
}

function Lemonade({ next }: { next: () => void }) {
  return (
    <>
      <h1>Lemonade: 1 lemon to 4 cups of water</h1>
      <p>You have 3 lemons. Keep the same ratio.</p>
      <RatioRows a={1} b={4} batches={3} />
      <Pick label="Cups of water for 3 lemons" options={["7", "3", "12"]} correct={2} wrongHint="Each lemon needs its own 4 cups.">
        <p className="win">3 × 4 = <strong>12 cups</strong>. 1 : 4 is the same as 3 : 12.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function RatiosLesson() {
  return (
    <LessonShell id="ratios" explore={["Pancakes", "Lemonade"]} check={RATIOS_CHECK} takeaway="A ratio stays the same when you multiply both parts by the same number.">
      {(i, next) => (i === 0 ? <Batches next={next} /> : <Lemonade next={next} />)}
    </LessonShell>
  );
}
