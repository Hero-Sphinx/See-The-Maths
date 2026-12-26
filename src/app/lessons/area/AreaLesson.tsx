"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { AreaGraph } from "@/components/Pictures";
import { rectArea, rectangles } from "@/lib/area";
import { AREA_CHECK } from "@/lib/quiz";

const f = (x: number) => x * x;
const TRUE_AREA = 8 / 3;
const fmt = (n: number) => n.toFixed(2);

function Thinner({ next }: { next: () => void }) {
  const [n, setN] = useState(1);
  const est = rectArea(rectangles(f, 0, 2, n, "left"));
  const close = TRUE_AREA - est < 0.25;
  return (
    <>
      <h1>Fill it with rectangles</h1>
      <p>How much space is under y = x² from 0 to 2? Fill it with rectangles and add them up. Slide for more, thinner ones.</p>
      <AreaGraph f={f} rects={rectangles(f, 0, 2, n, "left")} />
      <Slider label="rectangles" value={n} min={1} max={24} step={1} onChange={setN} />
      <p className="readout" aria-live="polite">Rectangles add up to <strong>{fmt(est)}</strong></p>
      {close ? (
        <>
          <p className="win">{n} thin rectangles give {fmt(est)}. The gaps under the curve keep shrinking, so the total creeps up towards the true area.</p>
          <button type="button" className="primary" onClick={next}>Squeeze it</button>
        </>
      ) : (
        <p className="hint">See the gaps between the rectangles and the curve? Use more rectangles to shrink them.</p>
      )}
    </>
  );
}

function Squeeze({ next }: { next: () => void }) {
  const [n, setN] = useState(2);
  const [over, setOver] = useState(false);
  const low = rectArea(rectangles(f, 0, 2, n, "left"));
  const high = rectArea(rectangles(f, 0, 2, n, "right"));
  const done = high - low <= 0.5 + 1e-9;
  return (
    <>
      <h1>Squeeze the true area</h1>
      <p>Rectangles that stay under the curve give too little. Rectangles that poke over give too much. The true area is trapped between.</p>
      <AreaGraph f={f} rects={rectangles(f, 0, 2, n, over ? "right" : "left")} />
      <button type="button" className="secondary" aria-pressed={over} onClick={() => setOver(!over)}>
        Showing: {over ? "over the curve (press for under)" : "under the curve (press for over)"}
      </button>
      <Slider label="rectangles" value={n} min={1} max={24} step={1} onChange={setN} />
      <p className="readout" aria-live="polite">Between <strong>{fmt(low)}</strong> and <strong>{fmt(high)}</strong></p>
      {done ? (
        <>
          <p className="win">
            The true area, 8/3 ≈ 2.67, is squeezed between {fmt(low)} and {fmt(high)}. With infinitely thin rectangles both meet at exactly 8/3: that number is the <strong>integral</strong>.
          </p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">Get the gap between the two totals down to 0.5 or less.</p>
      )}
    </>
  );
}

export function AreaLesson() {
  return (
    <LessonShell id="area" explore={["More rectangles", "Squeeze it"]} check={AREA_CHECK} takeaway="The area under a curve is what thinner and thinner rectangles add up to.">
      {(i, next) => (i === 0 ? <Thinner next={next} /> : <Squeeze next={next} />)}
    </LessonShell>
  );
}
