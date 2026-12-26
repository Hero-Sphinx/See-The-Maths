"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { RationalGraph } from "@/components/MorePictures";
import { RATIONAL_CHECK } from "@/lib/quiz";
import { rationalAt, TOWARD_ZERO } from "@/lib/rational";

function Closer({ next }: { next: () => void }) {
  const [i, setI] = useState(0);
  const x = TOWARD_ZERO[i];
  const y = rationalAt(1, 0, x) ?? 0;
  const last = i === TOWARD_ZERO.length - 1;
  return (
    <>
      <h1>Sneak up on zero</h1>
      <p>y = 1 ÷ x. Move x closer and closer to 0 and watch y.</p>
      <RationalGraph h={0} point={[x, y]} />
      <Slider label="step" value={i} min={0} max={TOWARD_ZERO.length - 1} step={1} onChange={setI} what={`x = ${x}`} />
      <p className="readout" aria-live="polite">x = <strong>{x}</strong> &nbsp; y = 1 ÷ {x} = <strong>{y}</strong></p>
      {last ? (
        <>
          <p className="win">At x = 0.01, y is already 100. At x = 0 there is no answer: the graph can never touch the red wall.</p>
          <button type="button" className="primary" onClick={next}>Move the wall</button>
        </>
      ) : (
        <p className="hint">Keep moving x closer to 0.</p>
      )}
    </>
  );
}

function Wall({ next }: { next: () => void }) {
  const [h, setH] = useState(0);
  return (
    <>
      <h1>Move the wall to x = 2</h1>
      <p>y = 1 ÷ (x − h). The wall sits wherever the bottom becomes zero. Put it at x = 2.</p>
      <RationalGraph h={h} />
      <Slider label="h" value={h} min={-3} max={3} step={1} onChange={setH} />
      <p className="readout" aria-live="polite">y = 1 ÷ (x {h < 0 ? `+ ${-h}` : `− ${h}`}) &nbsp; Wall at x = <strong>{String(h).replace("-", "−")}</strong></p>
      {h === 2 ? (
        <>
          <p className="win">h = 2: x − 2 is zero at x = 2, so that is the wall (the asymptote).</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">{h < 2 ? "Slide the wall right." : "Slide the wall left."}</p>
      )}
    </>
  );
}

export function RationalLesson() {
  return (
    <LessonShell id="rational" explore={["Sneak up on zero", "Move the wall"]} check={RATIONAL_CHECK} takeaway="y = 1 ÷ (x − h) shoots off near x = h and never touches it: that wall is an asymptote.">
      {(i, next) => (i === 0 ? <Closer next={next} /> : <Wall next={next} />)}
    </LessonShell>
  );
}
