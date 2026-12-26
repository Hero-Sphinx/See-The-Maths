"use client";

import { useState } from "react";
import { ArrayGrid } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { arrayFact } from "@/lib/elementary";
import { ARRAYS_CHECK } from "@/lib/quiz";

function Chairs({ next }: { next: () => void }) {
  const [rows, setRows] = useState(1);
  const [cols, setCols] = useState(1);
  const done = rows === 3 && rows * cols === 12;
  return (
    <>
      <h1>Set out 12 chairs in 3 rows</h1>
      <p>Each dot is a chair. Choose how many rows and how many in each row.</p>
      <ArrayGrid rows={rows} cols={cols} />
      <Slider label="rows" value={rows} min={1} max={6} step={1} onChange={setRows} />
      <Slider label="in each row" value={cols} min={1} max={6} step={1} onChange={setCols} />
      <p className="readout" aria-live="polite"><strong>{arrayFact(rows, cols)}</strong> chairs</p>
      {done ? (
        <>
          <p className="win">3 rows of 4: 3 × 4 = <strong>12</strong>. An array shows a multiplication.</p>
          <button type="button" className="primary" onClick={next}>Try one</button>
        </>
      ) : (
        <p className="hint">{rows !== 3 ? "Make it 3 rows first." : rows * cols < 12 ? "Not enough chairs. Put more in each row." : "Too many chairs."}</p>
      )}
    </>
  );
}

function Fact({ next }: { next: () => void }) {
  return (
    <>
      <h1>4 rows of 5</h1>
      <p>Count by 5s, once for each row.</p>
      <ArrayGrid rows={4} cols={5} />
      <Pick label="4 × 5 =" options={["9", "45", "20"]} correct={2} wrongHint="Count by 5s four times: 5, 10, 15, …">
        <p className="win">5, 10, 15, 20: 4 × 5 = <strong>20</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function ArraysLesson() {
  return (
    <LessonShell id="arrays" explore={["12 chairs", "4 rows of 5"]} check={ARRAYS_CHECK} takeaway="Rows times how many in each row: an array shows a multiplication fact.">
      {(i, next) => (i === 0 ? <Chairs next={next} /> : <Fact next={next} />)}
    </LessonShell>
  );
}
