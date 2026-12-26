"use client";

import { useState } from "react";
import { NumberLine } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { skipCount } from "@/lib/elementary";
import { SKIP_COUNT_CHECK } from "@/lib/quiz";

function Hops({ next }: { next: () => void }) {
  const [hops, setHops] = useState(0);
  const landed = skipCount(5, hops);
  return (
    <>
      <h1>Hop by 5s to 30</h1>
      <p>A frog hops 5 at a time. Tap to hop until it lands on 30.</p>
      <NumberLine min={0} max={30} path={[0, ...landed]} labelEvery={5} />
      <button type="button" className="secondary" onClick={() => setHops((h) => Math.min(6, h + 1))}>Hop 5</button>
      <p className="readout" aria-live="polite">Landed on: <strong>{landed.length ? landed.join(", ") : "nothing yet"}</strong></p>
      {hops === 6 ? (
        <>
          <p className="win">5, 10, 15, 20, 25, <strong>30</strong>. Six hops of 5 make 30.</p>
          <button type="button" className="primary" onClick={next}>Count by 10s</button>
        </>
      ) : (
        <p className="hint">Keep hopping.</p>
      )}
    </>
  );
}

function Tens({ next }: { next: () => void }) {
  return (
    <>
      <h1>Count by 10s</h1>
      <p>10, 20, 30, … what comes next?</p>
      <NumberLine min={0} max={50} path={[0, 10, 20, 30]} labelEvery={10} />
      <Pick label="10, 20, 30, __" options={["31", "40", "50"]} correct={1} wrongHint="Each hop adds 10, not 1.">
        <p className="win"><strong>40</strong>. Counting by 10s is counting tens.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function SkipCountLesson() {
  return (
    <LessonShell id="skip-count" explore={["Hop by 5s", "Count by 10s"]} check={SKIP_COUNT_CHECK} takeaway="Skip counting adds the same number each hop: by 2s, 5s or 10s.">
      {(i, next) => (i === 0 ? <Hops next={next} /> : <Tens next={next} />)}
    </LessonShell>
  );
}
