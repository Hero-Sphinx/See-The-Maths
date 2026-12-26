"use client";

import { useState } from "react";
import { CubeBox } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { boxVolume } from "@/lib/elementary";
import { VOLUME_CHECK } from "@/lib/quiz";

function Build({ next }: { next: () => void }) {
  const [l, setL] = useState(1);
  const [w, setW] = useState(1);
  const [h, setH] = useState(1);
  const v = boxVolume(l, w, h);
  return (
    <>
      <h1>Build a box of 24 cubes</h1>
      <p>Volume counts the cubes that fill a box: length × width × height. Make it 24.</p>
      <CubeBox l={l} w={w} h={h} />
      <Slider label="length" value={l} min={1} max={6} step={1} onChange={setL} />
      <Slider label="width" value={w} min={1} max={4} step={1} onChange={setW} />
      <Slider label="height" value={h} min={1} max={4} step={1} onChange={setH} />
      <p className="readout" aria-live="polite">{l} × {w} × {h} = <strong>{v}</strong> cubes</p>
      {v === 24 ? (
        <>
          <p className="win"><strong>24</strong> cubes. One layer has {l * w}, and there are {h} layers.</p>
          <button type="button" className="primary" onClick={next}>Your turn</button>
        </>
      ) : (
        <p className="hint">{v < 24 ? "Not enough. Make the box bigger." : "Too many. Make it smaller."}</p>
      )}
    </>
  );
}

function YourTurn({ next }: { next: () => void }) {
  return (
    <>
      <h1>5 long, 2 wide, 3 high</h1>
      <p>Count one layer, then times the number of layers.</p>
      <CubeBox l={5} w={2} h={3} />
      <Pick label="How many cubes?" options={["10", "15", "30"]} correct={2} wrongHint="One layer is 5 × 2 = 10. How many layers?">
        <p className="win">10 per layer × 3 layers = <strong>30</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function VolumeLesson() {
  return (
    <LessonShell id="volume" explore={["Build 24", "Your turn"]} check={VOLUME_CHECK} takeaway="Volume = length × width × height: one layer of cubes times the number of layers.">
      {(i, next) => (i === 0 ? <Build next={next} /> : <YourTurn next={next} />)}
    </LessonShell>
  );
}
