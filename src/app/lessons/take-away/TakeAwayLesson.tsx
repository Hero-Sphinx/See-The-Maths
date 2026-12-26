"use client";

import { useState } from "react";
import { TenFrame } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { TAKE_AWAY_CHECK } from "@/lib/quiz";

function Away({ next }: { next: () => void }) {
  const [gone, setGone] = useState(0);
  return (
    <>
      <h1>9 − 3: take away 3</h1>
      <p>There are 9 cookies. Tap to eat one. Eat 3.</p>
      <TenFrame gold={9} crossed={gone} kinds={["cookie", "cookie"]} />
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setGone((v) => Math.min(9, v + 1))}>Take one away</button>
        <button type="button" className="secondary" onClick={() => setGone((v) => Math.max(0, v - 1))}>Put one back</button>
      </div>
      <p className="readout" aria-live="polite">Eaten: <strong>{gone}</strong> &nbsp; Left: <strong>{9 - gone}</strong></p>
      {gone === 3 ? (
        <>
          <p className="win">9 − 3 = <strong>6</strong>. 6 cookies are left.</p>
          <button type="button" className="primary" onClick={next}>Your turn</button>
        </>
      ) : gone > 3 ? (
        <p className="win wrongish">That is more than 3. Put some back.</p>
      ) : (
        <p className="hint">Eat {3 - gone} more.</p>
      )}
    </>
  );
}

function YourTurn({ next }: { next: () => void }) {
  return (
    <>
      <h1>8 − 5 = ?</h1>
      <p>8 cookies, and 5 are eaten.</p>
      <TenFrame gold={8} crossed={5} kinds={["cookie", "cookie"]} numbered={false} />
      <Pick label="8 − 5 =" options={["2", "4", "3"]} correct={2} wrongHint="Count the cookies that are not crossed out.">
        <p className="win">8 − 5 = <strong>3</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function TakeAwayLesson() {
  return (
    <LessonShell id="take-away" explore={["Take away 3", "Your turn"]} check={TAKE_AWAY_CHECK} takeaway="Taking away leaves fewer. Count what is left.">
      {(i, next) => (i === 0 ? <Away next={next} /> : <YourTurn next={next} />)}
    </LessonShell>
  );
}
