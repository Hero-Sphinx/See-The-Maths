"use client";

import { useState } from "react";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { PenPicture } from "@/components/MorePictures";
import { bestWidth, fenceArea } from "@/lib/optimisation";
import { OPTIMISATION_CHECK } from "@/lib/quiz";

const P = 20;

function Pen({ next }: { next: () => void }) {
  const [w, setW] = useState(1);
  const [best, setBest] = useState(fenceArea(P, 1));
  const area = fenceArea(P, w);
  const change = (v: number) => {
    setW(v);
    setBest((b) => Math.max(b, fenceArea(P, v)));
  };
  const done = w === bestWidth(P);
  return (
    <>
      <h1>The biggest pen</h1>
      <p>You have 20 m of fence for a rectangle pen. Change the width and find the most space you can fence in.</p>
      <PenPicture w={w} perimeter={P} />
      <Slider label="width" value={w} min={1} max={9} step={1} onChange={change} unit=" m" />
      <p className="readout" aria-live="polite">{w} m × {P / 2 - w} m = <strong>{area} m²</strong> &nbsp; Best so far: <strong>{best} m²</strong></p>
      {done ? (
        <>
          <p className="win">5 m × 5 m = <strong>25 m²</strong>, the top of the curve. A square wins.</p>
          <button type="button" className="primary" onClick={next}>Why the top?</button>
        </>
      ) : (
        <p className="hint">Watch the green dot on the curve. Can you get it higher?</p>
      )}
    </>
  );
}

function Flat({ next }: { next: () => void }) {
  return (
    <>
      <h1>What is the slope at the top?</h1>
      <p>Left of the top the curve rises. Right of the top it falls. Right at the top…</p>
      <PenPicture w={5} perimeter={P} />
      <Pick label="The slope at the top is" options={["positive", "negative", "0"]} correct={2} wrongHint="Between going up and going down, it is flat for an instant.">
        <p className="win">Slope <strong>0</strong>. That is the calculus trick: find where the derivative is 0 to find the best value.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function OptimisationLesson() {
  return (
    <LessonShell id="optimisation" explore={["The biggest pen", "Flat at the top"]} check={OPTIMISATION_CHECK} takeaway="The best value sits where the graph is flat: set the derivative to 0.">
      {(i, next) => (i === 0 ? <Pen next={next} /> : <Flat next={next} />)}
    </LessonShell>
  );
}
