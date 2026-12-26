"use client";

import { useState } from "react";
import { NumberLine } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { formatSum, hop } from "@/lib/middleSchool";
import { INTEGERS_CHECK } from "@/lib/quiz";

function Hop({ next }: { next: () => void }) {
  const [d, setD] = useState(0);
  const end = hop(-3, d);
  return (
    <>
      <h1>Start at −3, land on 2</h1>
      <p>Adding a positive number hops right. Adding a negative hops left. What do you add to −3 to land on 2?</p>
      <NumberLine min={-8} max={8} path={[-3, end]} labelEvery={2} />
      <Slider label="add" value={d} min={-5} max={8} step={1} onChange={setD} />
      <p className="readout" aria-live="polite"><strong>{formatSum(-3, d)}</strong></p>
      {end === 2 ? (
        <>
          <p className="win">−3 + 5 = <strong>2</strong>. 3 hops to reach 0, then 2 more.</p>
          <button type="button" className="primary" onClick={next}>Add a negative</button>
        </>
      ) : (
        <p className="hint">{end < 2 ? "Hop further right." : "Too far. Hop less."}</p>
      )}
    </>
  );
}

function AddNegative({ next }: { next: () => void }) {
  return (
    <>
      <h1>4 + (−6) = ?</h1>
      <p>Start at 4 and hop 6 to the left.</p>
      <NumberLine min={-8} max={8} path={[4, -2]} labelEvery={2} />
      <Pick label="4 + (−6) =" options={["10", "−2", "2"]} correct={1} wrongHint="Adding a negative moves left, not right.">
        <p className="win">4 + (−6) = <strong>−2</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function IntegersLesson() {
  return (
    <LessonShell id="integers" explore={["Hop to 2", "Add a negative"]} check={INTEGERS_CHECK} takeaway="On a number line, add a positive to hop right and add a negative to hop left.">
      {(i, next) => (i === 0 ? <Hop next={next} /> : <AddNegative next={next} />)}
    </LessonShell>
  );
}
