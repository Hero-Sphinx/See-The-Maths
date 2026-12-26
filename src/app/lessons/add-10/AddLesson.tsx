"use client";

import { useState } from "react";
import { TenFrame, TwoGroups } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { bondPartner } from "@/lib/elementary";
import { ADD_10_CHECK } from "@/lib/quiz";

function Together({ next }: { next: () => void }) {
  const [joined, setJoined] = useState(false);
  return (
    <>
      <h1>3 + 4: put them together</h1>
      <p>3 apples and 4 pears. Push them into one box and count all the fruit.</p>
      {joined ? <TenFrame gold={3} green={4} numbered={false} /> : <TwoGroups top={3} bottom={4} />}
      {!joined && <button type="button" className="secondary" onClick={() => setJoined(true)}>Push them together</button>}
      {joined && (
        <Pick label="3 + 4 =" options={["6", "7", "8"]} correct={1} wrongHint="Count on from 3: 4, 5, 6, 7.">
          <p className="win">3 + 4 = <strong>7</strong>.</p>
          <button type="button" className="primary" onClick={next}>Make 10</button>
        </Pick>
      )}
    </>
  );
}

function MakeTen({ next }: { next: () => void }) {
  const [g, setG] = useState(0);
  const total = 6 + g;
  return (
    <>
      <h1>Make 10</h1>
      <p>6 apples are in the box. Add pears until the box is full.</p>
      <TenFrame gold={6} green={g} />
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setG((v) => Math.min(4, v + 1))}>Add a pear</button>
        <button type="button" className="secondary" onClick={() => setG((v) => Math.max(0, v - 1))}>Take one out</button>
      </div>
      <p className="readout" aria-live="polite">6 + <strong>{g}</strong> = <strong>{total}</strong></p>
      {total === 10 ? (
        <>
          <p className="win">6 + {bondPartner(10, 6)} = 10. 6 and 4 are partners that make 10.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">Count the empty boxes.</p>
      )}
    </>
  );
}

export function AddLesson() {
  return (
    <LessonShell id="add-10" explore={["Put them together", "Make 10"]} check={ADD_10_CHECK} takeaway="Adding puts groups together. Count on from the first number.">
      {(i, next) => (i === 0 ? <Together next={next} /> : <MakeTen next={next} />)}
    </LessonShell>
  );
}
