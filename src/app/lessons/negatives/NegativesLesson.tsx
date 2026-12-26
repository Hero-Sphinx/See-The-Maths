"use client";

import { useState } from "react";
import { NumberLine } from "@/components/EarlyPictures";
import { LessonShell, Pick } from "@/components/LessonShell";
import { signed } from "@/lib/middleSchool";
import { NEGATIVES_CHECK } from "@/lib/quiz";

function Colder({ next }: { next: () => void }) {
  const [t, setT] = useState(3);
  return (
    <>
      <h1>The night gets colder</h1>
      <p>It is 3° in the evening. By morning it is −2°. Move the temperature.</p>
      <NumberLine min={-6} max={6} path={[3, t]} />
      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setT((v) => Math.max(-6, v - 1))}>Colder by 1°</button>
        <button type="button" className="secondary" onClick={() => setT((v) => Math.min(6, v + 1))}>Warmer by 1°</button>
      </div>
      <p className="readout" aria-live="polite">Temperature: <strong>{signed(t)}°</strong></p>
      {t === -2 ? (
        <>
          <p className="win">From 3° down to −2° is 5 degrees colder: 3 to reach 0, then 2 below.</p>
          <button type="button" className="primary" onClick={next}>Which is colder?</button>
        </>
      ) : (
        <p className="hint">{t > -2 ? "Colder still. Below zero is to the left of 0." : "Too cold. Warm it up."}</p>
      )}
    </>
  );
}

function WhichColder({ next }: { next: () => void }) {
  return (
    <>
      <h1>Which is colder: −5° or −2°?</h1>
      <p>Further left on the line is colder.</p>
      <NumberLine min={-6} max={6} path={[-5]} />
      <Pick label="Which is colder?" options={["−2°", "−5°", "the same"]} correct={1} wrongHint="5 is bigger than 2, but below zero that means further down.">
        <p className="win"><strong>−5°</strong> is colder: it is further below zero.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function NegativesLesson() {
  return (
    <LessonShell id="negatives" explore={["Getting colder", "Which is colder?"]} check={NEGATIVES_CHECK} takeaway="Negative numbers are below zero. The further left on the number line, the smaller.">
      {(i, next) => (i === 0 ? <Colder next={next} /> : <WhichColder next={next} />)}
    </LessonShell>
  );
}
