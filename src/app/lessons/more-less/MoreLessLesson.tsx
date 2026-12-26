"use client";

import { useState } from "react";
import { TwoGroups } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { compare } from "@/lib/elementary";
import { MORE_LESS_CHECK } from "@/lib/quiz";

function Which({ next }: { next: () => void }) {
  return (
    <>
      <h1>Which row has more?</h1>
      <p>Gold row on top, green row below. Line them up.</p>
      <TwoGroups top={5} bottom={3} />
      <Pick label="Which row has more?" options={["Green row", "Gold row", "The same"]} correct={1} wrongHint="Look at the end: which row keeps going after the other stops?">
        <p className="win">The <strong>gold row</strong> has more: 5 is more than 3.</p>
        <button type="button" className="primary" onClick={next}>Make them the same</button>
      </Pick>
    </>
  );
}

function Same({ next }: { next: () => void }) {
  const [g, setG] = useState(2);
  const c = compare(g, 5);
  return (
    <>
      <h1>Make them the same</h1>
      <p>Add or take away green dots until every gold dot has a green partner.</p>
      <TwoGroups top={5} bottom={g} />
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setG((v) => Math.min(8, v + 1))}>Add a green</button>
        <button type="button" className="secondary" onClick={() => setG((v) => Math.max(0, v - 1))}>Take a green away</button>
      </div>
      <p className="readout" aria-live="polite">Gold: <strong>5</strong> &nbsp; Green: <strong>{g}</strong> &nbsp; Green has <strong>{c === "same" ? "the same" : c}</strong></p>
      {c === "same" ? (
        <>
          <p className="win">5 and 5: <strong>the same</strong>. Every dot has a partner.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">{c === "fewer" ? "Green has fewer. Add one." : "Green has more. Take one away."}</p>
      )}
    </>
  );
}

export function MoreLessLesson() {
  return (
    <LessonShell id="more-less" explore={["Which has more?", "Make them the same"]} check={MORE_LESS_CHECK} takeaway="Line two groups up. The one with dots left over has more.">
      {(i, next) => (i === 0 ? <Which next={next} /> : <Same next={next} />)}
    </LessonShell>
  );
}
