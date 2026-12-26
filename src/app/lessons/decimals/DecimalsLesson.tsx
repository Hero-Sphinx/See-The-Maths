"use client";

import { useState } from "react";
import { HundredGrid } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { decimalOf } from "@/lib/elementary";
import { DECIMALS_CHECK } from "@/lib/quiz";

function Shade({ next }: { next: () => void }) {
  const [t, setT] = useState(0);
  const [h, setH] = useState(0);
  const value = decimalOf(t, h);
  return (
    <>
      <h1>Shade 0.35</h1>
      <p>The whole grid is 1. A green column is one tenth (0.1). A gold square is one hundredth (0.01).</p>
      <HundredGrid filled={t * 10 + h} />
      <Slider label="tenths" value={t} min={0} max={9} step={1} onChange={setT} what="columns" />
      <Slider label="hundredths" value={h} min={0} max={9} step={1} onChange={setH} what="squares" />
      <p className="readout" aria-live="polite">Shaded: <strong>{value}</strong> ({t * 10 + h} of 100 squares)</p>
      {value === "0.35" ? (
        <>
          <p className="win">3 tenths and 5 hundredths = <strong>0.35</strong>, which is 35 hundredths.</p>
          <button type="button" className="primary" onClick={next}>Compare</button>
        </>
      ) : (
        <p className="hint">{t !== 3 ? "The 3 in 0.35 is tenths: 3 columns." : "The 5 is hundredths: 5 squares."}</p>
      )}
    </>
  );
}

function Bigger({ next }: { next: () => void }) {
  return (
    <>
      <h1>Which is bigger: 0.5 or 0.45?</h1>
      <p>0.5 shaded first, then 0.45.</p>
      <div className="pair">
        <HundredGrid filled={50} />
        <HundredGrid filled={45} />
      </div>
      <Pick label="Which is bigger?" options={["0.45", "0.5", "the same"]} correct={1} wrongHint="45 looks bigger than 5, but compare the shaded squares: 50 or 45?">
        <p className="win"><strong>0.5</strong> = 50 hundredths, more than 45.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function DecimalsLesson() {
  return (
    <LessonShell id="decimals" explore={["Shade 0.35", "Compare"]} check={DECIMALS_CHECK} takeaway="After the point: first place is tenths, second is hundredths. Compare by counting hundredths.">
      {(i, next) => (i === 0 ? <Shade next={next} /> : <Bigger next={next} />)}
    </LessonShell>
  );
}
