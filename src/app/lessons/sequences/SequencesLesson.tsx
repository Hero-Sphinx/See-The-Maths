"use client";

import { useState } from "react";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { SeqBars } from "@/components/MorePictures";
import { SEQUENCES_CHECK } from "@/lib/quiz";
import { arithmetic } from "@/lib/sequences";

const TARGET = arithmetic(3, 4, 6);

function Pattern({ next }: { next: () => void }) {
  const [a, setA] = useState(1);
  const [d, setD] = useState(1);
  const terms = arithmetic(a, d, 6);
  const done = a === 3 && d === 4;
  return (
    <>
      <h1>Match the pattern</h1>
      <p>Make your bars fill the dashed gold ones: {TARGET.join(", ")}. Pick where it starts and how much it adds each time.</p>
      <SeqBars terms={terms} target={TARGET} />
      <Slider label="start" value={a} min={1} max={6} step={1} onChange={setA} />
      <Slider label="add each time" value={d} min={1} max={6} step={1} onChange={setD} />
      <p className="readout" aria-live="polite">Your pattern: <strong>{terms.join(", ")}</strong></p>
      {done ? (
        <>
          <p className="win">Start 3, add 4. Term n is 3 + 4(n − 1), so term 100 is <strong>399</strong>, no counting needed.</p>
          <button type="button" className="primary" onClick={next}>Add them up</button>
        </>
      ) : (
        <p className="hint">{a !== 3 ? "Look at the first gold bar: where does it start?" : "Now the gap: how much bigger is each gold bar than the last?"}</p>
      )}
    </>
  );
}

function Pairs({ next }: { next: () => void }) {
  return (
    <>
      <h1>The pairing trick</h1>
      <p>Add 1 + 2 + 3 + … + 10. Pair the ends: 1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6. Each pair makes 11.</p>
      <SeqBars terms={arithmetic(1, 1, 10)} />
      <Pick label="1 + 2 + … + 10 =" options={["50", "55", "100"]} correct={1} wrongHint="How many pairs of 11 are there?">
        <p className="win">Five pairs of 11: <strong>55</strong>. That is the sum formula: n × (first + last) ÷ 2.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function SequencesLesson() {
  return (
    <LessonShell id="sequences" explore={["Match the pattern", "The pairing trick"]} check={SEQUENCES_CHECK} takeaway="An arithmetic sequence adds the same amount each time. Pair the ends to add it up fast.">
      {(i, next) => (i === 0 ? <Pattern next={next} /> : <Pairs next={next} />)}
    </LessonShell>
  );
}
