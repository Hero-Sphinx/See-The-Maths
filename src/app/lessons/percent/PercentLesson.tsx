"use client";

import { useState } from "react";
import { HundredGrid } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { percentOf } from "@/lib/middleSchool";
import { PERCENT_CHECK } from "@/lib/quiz";

function Shade({ next }: { next: () => void }) {
  const [p, setP] = useState(0);
  return (
    <>
      <h1>Shade 25%</h1>
      <p>Per cent means out of 100. The grid has 100 squares.</p>
      <HundredGrid filled={p} />
      <Slider label="per cent" value={p} min={0} max={100} step={5} onChange={setP} unit="%" />
      <p className="readout" aria-live="polite"><strong>{p}</strong> of 100 squares = <strong>{p}%</strong></p>
      {p === 25 ? (
        <>
          <p className="win">25% is 25 out of 100: a quarter of the grid.</p>
          <button type="button" className="primary" onClick={next}>Use it</button>
        </>
      ) : (
        <p className="hint">{p < 25 ? "More." : "Less."}</p>
      )}
    </>
  );
}

function Sale({ next }: { next: () => void }) {
  return (
    <>
      <h1>25% off an $80 game</h1>
      <p>25% is a quarter. How much do you save?</p>
      <HundredGrid filled={25} />
      <Pick label="25% of 80 is" options={["25", "20", "40"]} correct={1} wrongHint="A quarter of 80: split 80 into 4 equal parts.">
        <p className="win">80 ÷ 4 = <strong>${percentOf(25, 80)}</strong> off, so the game costs $60.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function PercentLesson() {
  return (
    <LessonShell id="percent" explore={["Shade 25%", "A sale"]} check={PERCENT_CHECK} takeaway="Per cent means out of 100. 50% is half, 25% is a quarter.">
      {(i, next) => (i === 0 ? <Shade next={next} /> : <Sale next={next} />)}
    </LessonShell>
  );
}
