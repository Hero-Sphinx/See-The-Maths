"use client";

import { useState } from "react";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { RightTriangle } from "@/components/MorePictures";
import { hypotenuse, round2 } from "@/lib/pythagoras";
import { PYTHAGORAS_CHECK } from "@/lib/quiz";

function Squares({ next }: { next: () => void }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(2);
  const c = hypotenuse(a, b);
  const whole = Number.isInteger(c);
  return (
    <>
      <h1>Squares on the sides</h1>
      <p>Change the two short sides. Add their squares, then take the square root: that is the long side c.</p>
      <RightTriangle a={a} b={b} c={round2(c)} />
      <Slider label="a" value={a} min={1} max={8} step={1} onChange={setA} what="side across" />
      <Slider label="b" value={b} min={1} max={6} step={1} onChange={setB} what="side up" />
      <p className="readout" aria-live="polite">
        a² + b² = {a * a} + {b * b} = <strong>{a * a + b * b}</strong>, so c = √{a * a + b * b} = <strong>{round2(c)}</strong>
      </p>
      {whole ? (
        <>
          <p className="win">c = {c} exactly! {a}, {b}, {c} is a whole-number right triangle, used by builders to check square corners.</p>
          <button type="button" className="primary" onClick={next}>Try a ladder</button>
        </>
      ) : (
        <p className="hint">Find sides that give a whole-number c. Try a = 4 and b = 3.</p>
      )}
    </>
  );
}

function Ladder({ next }: { next: () => void }) {
  return (
    <>
      <h1>How high does the ladder reach?</h1>
      <p>A 10 m ladder leans on a wall. Its foot is 6 m from the wall. The ladder is the long side c, so 6² + h² = 10².</p>
      <RightTriangle a={6} b={8} c="10" />
      <Pick label="How high up the wall?" options={["4 m", "16 m", "8 m"]} correct={2} wrongHint="Work it out: 10² − 6² = 100 − 36 = 64. What number squared is 64?">
        <p className="win">√64 = <strong>8 m</strong>. Pythagoras works backwards too: c² − a² = b².</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function PythagorasLesson() {
  return (
    <LessonShell id="pythagoras" explore={["Squares on the sides", "Ladder problem"]} check={PYTHAGORAS_CHECK} takeaway="In a right triangle, a² + b² = c². The long side c is across from the square corner.">
      {(i, next) => (i === 0 ? <Squares next={next} /> : <Ladder next={next} />)}
    </LessonShell>
  );
}
