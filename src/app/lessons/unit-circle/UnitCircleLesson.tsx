"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { CircleGraph } from "@/components/Pictures";
import { formatNumber } from "@/lib/algebra";
import { UNIT_CIRCLE_CHECK } from "@/lib/quiz";
import { describeTrig, pointAt } from "@/lib/unitCircle";

interface Goal {
  title: string;
  intro: string;
  hit: (deg: number) => boolean;
  hint: string;
  win: (deg: number) => string;
  button: string;
}

const GOALS: Goal[] = [
  {
    title: "Walk around the circle",
    intro: "The circle has radius 1. Slide the angle: the green part is how far across the point is (cos), the gold part is how high (sin). Walk to the very top.",
    hit: (d) => d === 90,
    hint: "Keep walking until the point is at the very top.",
    win: () => "At 90° the point is (0, 1): no distance across, full height. So cos 90° = 0 and sin 90° = 1.",
    button: "Next",
  },
  {
    title: "Find cos = −1",
    intro: "cos is negative when the point is left of centre. Find the angle where cos is as small as it gets: −1.",
    hit: (d) => d === 180,
    hint: "Find where the point is furthest to the left.",
    win: () => "At 180° the point is (−1, 0), so cos 180° = −1 and sin 180° = 0.",
    button: "Next",
  },
  {
    title: "Where green and gold match",
    intro: "Find an angle where the point is exactly as far across as it is high (cos = sin, both positive).",
    hit: (d) => d === 45,
    hint: "Somewhere between 0° and 90°: halfway.",
    win: () => "At 45° they are equal: cos 45° = sin 45° = √2/2 ≈ 0.71.",
    button: "Final check",
  },
];

function Walk({ goal, next }: { goal: Goal; next: () => void }) {
  const [deg, setDeg] = useState(0);
  const p = pointAt(deg);
  return (
    <>
      <h1>{goal.title}</h1>
      <p>{goal.intro}</p>
      <CircleGraph x={p.x} y={p.y} />
      <Slider label="angle" value={deg} min={0} max={360} step={15} onChange={setDeg} unit="°" />
      <p className="readout" aria-live="polite">
        Point: <strong>({formatNumber(p.x)}, {formatNumber(p.y)})</strong>
      </p>
      <p className="readout small-strong">{describeTrig("cos", deg)} &nbsp; {describeTrig("sin", deg)}</p>
      {goal.hit(deg) ? (
        <>
          <p className="win">{goal.win(deg)}</p>
          <button type="button" className="primary" onClick={next}>{goal.button}</button>
        </>
      ) : (
        <p className="hint">{goal.hint}</p>
      )}
    </>
  );
}

export function UnitCircleLesson() {
  return (
    <LessonShell id="unit-circle" explore={["Walk around", "Find −1", "Match"]} check={UNIT_CIRCLE_CHECK} takeaway="On the unit circle, the point at angle θ is (cos θ, sin θ): across, then up.">
      {(i, next) => <Walk goal={GOALS[i]} next={next} />}
    </LessonShell>
  );
}
