"use client";

import { useState } from "react";
import { CurveGraph, X_MAX, X_MIN } from "@/components/CurveGraph";
import { derivative, describeSlope, roundTo } from "@/lib/calculus";

const f = (x: number) => x * x;

/** The home page opens with maths you can touch straight away: drag the dot, watch the slope. */
export function HeroDemo() {
  const [x, setX] = useState(1);
  const slope = derivative(f, x);
  return (
    <figure className="demo" aria-label="Try it: move a point along the curve y = x squared">
      <CurveGraph f={f} x={x} onX={setX} showTangent height={240} />
      <label className="slider">
        <span className="sr-only">Move the point</span>
        <input type="range" min={X_MIN} max={X_MAX} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} />
      </label>
      <figcaption className="demo-readout" aria-live="polite">
        <span className="big">slope {roundTo(slope, 1).toFixed(1)}</span>
        <span className="what">Drag the green dot. The line shows how steep y = x² is right there: {describeSlope(slope)}.</span>
      </figcaption>
    </figure>
  );
}
