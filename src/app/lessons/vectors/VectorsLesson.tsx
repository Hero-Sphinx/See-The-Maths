"use client";

import { useState } from "react";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { VectorGraph } from "@/components/MorePictures";
import { VECTORS_CHECK } from "@/lib/quiz";
import { addVec, formatVec, type Vec } from "@/lib/vectors";

const U: Vec = [3, 1];
const TARGET: Vec = [1, 4];

function TipToTail({ next }: { next: () => void }) {
  const [vx, setVx] = useState(0);
  const [vy, setVy] = useState(0);
  const sum = addVec(U, [vx, vy]);
  const done = sum[0] === TARGET[0] && sum[1] === TARGET[1];
  return (
    <>
      <h1>Walk to the gold arrow</h1>
      <p>A vector is a walk: so many across, so many up. The dark walk is {formatVec(U)}. Choose the green walk so you end at the tip of the gold arrow, {formatVec(TARGET)}.</p>
      <VectorGraph u={U} v={[vx, vy]} target={TARGET} />
      <Slider label="green across" value={vx} min={-4} max={4} step={1} onChange={setVx} />
      <Slider label="green up" value={vy} min={-2} max={5} step={1} onChange={setVy} />
      <p className="readout" aria-live="polite">{formatVec(U)} + {formatVec([vx, vy])} = <strong>{formatVec(sum)}</strong></p>
      {done ? (
        <>
          <p className="win">{formatVec(U)} + (−2, 3) = {formatVec(TARGET)}. Adding vectors is walking one, then the other.</p>
          <button type="button" className="primary" onClick={next}>How long is it?</button>
        </>
      ) : (
        <p className="hint">{sum[0] !== TARGET[0] ? (sum[0] > TARGET[0] ? "You end too far right." : "You end too far left.") : sum[1] > TARGET[1] ? "You end too high." : "You end too low."}</p>
      )}
    </>
  );
}

function Length({ next }: { next: () => void }) {
  return (
    <>
      <h1>How long is the arrow (3, 4)?</h1>
      <p>3 across and 4 up make a right triangle. The arrow is its long side.</p>
      <VectorGraph u={[3, 0]} v={[0, 4]} target={[3, 4]} />
      <Pick label="The length of (3, 4)" options={["5", "7", "12"]} correct={0} wrongHint="Use Pythagoras: √(3² + 4²).">
        <p className="win">√(9 + 16) = √25 = <strong>5</strong>. A vector&rsquo;s length is Pythagoras on its two parts.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function VectorsLesson() {
  return (
    <LessonShell id="vectors" explore={["Tip to tail", "How long is it?"]} check={VECTORS_CHECK} takeaway="Add vectors tip to tail: add the across parts and the up parts. Length is √(across² + up²).">
      {(i, next) => (i === 0 ? <TipToTail next={next} /> : <Length next={next} />)}
    </LessonShell>
  );
}
