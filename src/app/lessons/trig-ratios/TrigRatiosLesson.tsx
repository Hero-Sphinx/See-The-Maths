"use client";

import { useState } from "react";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { TrigTriangle } from "@/components/MorePictures";
import { TRIG_RATIOS_CHECK } from "@/lib/quiz";
import { ratios } from "@/lib/trigRatios";

function Tilt({ next }: { next: () => void }) {
  const [deg, setDeg] = useState(20);
  const r = ratios(deg);
  const even = deg === 45;
  return (
    <>
      <h1>Tilt the triangle</h1>
      <p>The long side (hypotenuse) stays 1 long. As the angle grows, the gold opposite side grows and the green adjacent side shrinks.</p>
      <TrigTriangle deg={deg} />
      <Slider label="angle" value={deg} min={10} max={80} step={5} onChange={setDeg} unit="°" />
      <p className="readout" aria-live="polite">
        sin = opposite ÷ hyp = <strong>{r.sin}</strong> &nbsp; cos = adjacent ÷ hyp = <strong>{r.cos}</strong> &nbsp; tan = opp ÷ adj = <strong>{r.tan}</strong>
      </p>
      {even ? (
        <>
          <p className="win">At 45° the opposite and adjacent sides are the same length, so tan 45° = <strong>1</strong>.</p>
          <button type="button" className="primary" onClick={next}>Use it on a ramp</button>
        </>
      ) : (
        <p className="hint">Find the angle where the gold and green sides are equal (tan = 1).</p>
      )}
    </>
  );
}

function Ramp({ next }: { next: () => void }) {
  return (
    <>
      <h1>How high is the ramp?</h1>
      <p>A ramp is 10 m long and rises at 30°. sin 30° = 0.5, and sin = opposite ÷ hypotenuse. So the height is 10 × 0.5.</p>
      <TrigTriangle deg={30} />
      <Pick label="The height of the ramp" options={["8.7 m", "5 m", "10 m"]} correct={1} wrongHint="Height = hypotenuse × sin 30° = 10 × 0.5.">
        <p className="win"><strong>5 m</strong>. SOH CAH TOA turns an angle and one side into any other side.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function TrigRatiosLesson() {
  return (
    <LessonShell id="trig-ratios" explore={["Tilt the triangle", "Ramp problem"]} check={TRIG_RATIOS_CHECK} takeaway="SOH CAH TOA: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.">
      {(i, next) => (i === 0 ? <Tilt next={next} /> : <Ramp next={next} />)}
    </LessonShell>
  );
}
