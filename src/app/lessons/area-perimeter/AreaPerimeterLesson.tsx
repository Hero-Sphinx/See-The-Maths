"use client";

import { useState } from "react";
import { RectGrid } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { rectArea, rectPerimeter } from "@/lib/elementary";
import { AREA_PERIMETER_CHECK } from "@/lib/quiz";

function Garden({ next }: { next: () => void }) {
  const [w, setW] = useState(2);
  const [h, setH] = useState(2);
  const a = rectArea(w, h);
  const p = rectPerimeter(w, h);
  const done = a === 12 && p === 14;
  return (
    <>
      <h1>A garden: 12 squares, 14 fence</h1>
      <p>Area counts the squares inside. Perimeter is the gold fence around the edge. Make area 12 and perimeter 14.</p>
      <RectGrid w={w} h={h} />
      <Slider label="long" value={w} min={1} max={8} step={1} onChange={setW} />
      <Slider label="wide" value={h} min={1} max={6} step={1} onChange={setH} />
      <p className="readout" aria-live="polite">Area: <strong>{a}</strong> squares &nbsp; Perimeter: <strong>{p}</strong></p>
      {done ? (
        <>
          <p className="win">{w} × {h} = 12 inside, and {w} + {h} + {w} + {h} = 14 around.</p>
          <button type="button" className="primary" onClick={next}>Walk the edge</button>
        </>
      ) : (
        <p className="hint">{a !== 12 ? "Get 12 squares first (which two numbers multiply to 12?)." : "12 squares, but the fence is wrong. Try a different shape with 12."}</p>
      )}
    </>
  );
}

function Edge({ next }: { next: () => void }) {
  return (
    <>
      <h1>Walk around a 5 by 2</h1>
      <p>Add up all four sides.</p>
      <RectGrid w={5} h={2} />
      <Pick label="The perimeter is" options={["10", "7", "14"]} correct={2} wrongHint="That is not all four sides. Go round: 5 + 2 + 5 + 2.">
        <p className="win">5 + 2 + 5 + 2 = <strong>14</strong>. (The area is 10.)</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function AreaPerimeterLesson() {
  return (
    <LessonShell id="area-perimeter" explore={["Plan a garden", "Walk the edge"]} check={AREA_PERIMETER_CHECK} takeaway="Area counts squares inside (long × wide). Perimeter adds the sides all the way round.">
      {(i, next) => (i === 0 ? <Garden next={next} /> : <Edge next={next} />)}
    </LessonShell>
  );
}
