"use client";

import { useState } from "react";
import { BaseTen } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { fromTensOnes } from "@/lib/elementary";
import { PLACE_VALUE_CHECK } from "@/lib/quiz";

function Build({ next }: { next: () => void }) {
  const [t, setT] = useState(0);
  const [o, setO] = useState(0);
  const n = fromTensOnes(t, o);
  return (
    <>
      <h1>Build 34</h1>
      <p>A green rod is 10. A gold cube is 1. Build the number 34.</p>
      <BaseTen tens={t} ones={o} />
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setT((v) => Math.min(9, v + 1))}>Add a ten</button>
        <button type="button" className="secondary" onClick={() => setT((v) => Math.max(0, v - 1))}>Remove a ten</button>
      </div>
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setO((v) => Math.min(9, v + 1))}>Add a one</button>
        <button type="button" className="secondary" onClick={() => setO((v) => Math.max(0, v - 1))}>Remove a one</button>
      </div>
      <p className="readout" aria-live="polite">Tens: <strong>{t}</strong> &nbsp; Ones: <strong>{o}</strong> &nbsp; Number: <strong>{n}</strong></p>
      {n === 34 ? (
        <>
          <p className="win">3 tens and 4 ones make <strong>34</strong>. The 3 is worth 30.</p>
          <button type="button" className="primary" onClick={next}>Read a number</button>
        </>
      ) : (
        <p className="hint">{t !== 3 ? "34 needs 3 tens (30)." : "Now the ones: 4 more."}</p>
      )}
    </>
  );
}

function ReadIt({ next }: { next: () => void }) {
  return (
    <>
      <h1>What number is this?</h1>
      <p>5 green rods and 2 gold cubes.</p>
      <BaseTen tens={5} ones={2} />
      <Pick label="5 tens and 2 ones is" options={["25", "52", "7"]} correct={1} wrongHint="Tens go first: 5 tens is 50.">
        <p className="win">50 + 2 = <strong>52</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function PlaceValueLesson() {
  return (
    <LessonShell id="place-value" explore={["Build 34", "Read a number"]} check={PLACE_VALUE_CHECK} takeaway="In a two-digit number, the first digit counts tens and the second counts ones.">
      {(i, next) => (i === 0 ? <Build next={next} /> : <ReadIt next={next} />)}
    </LessonShell>
  );
}
