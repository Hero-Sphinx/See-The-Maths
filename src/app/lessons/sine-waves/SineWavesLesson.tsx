"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { WaveGraph } from "@/components/MorePictures";
import { SINE_WAVES_CHECK } from "@/lib/quiz";
import { periodOf } from "@/lib/sineWaves";

function Height({ next }: { next: () => void }) {
  const [a, setA] = useState(1);
  return (
    <>
      <h1>Make the wave taller</h1>
      <p>y = a sin x. The number a sets how high the wave goes (the amplitude). Make the wave reach a height of 3, like a big ocean swell.</p>
      <WaveGraph a={a} k={1} />
      <Slider label="a" value={a} min={0.5} max={3} step={0.5} onChange={setA} what="height" />
      <p className="readout" aria-live="polite">Highest point: <strong>{a}</strong> &nbsp; Lowest point: <strong>−{a}</strong></p>
      {a === 3 ? (
        <>
          <p className="win">a = 3: the wave goes from −3 up to 3. Louder sounds are taller waves.</p>
          <button type="button" className="primary" onClick={next}>Squeeze it</button>
        </>
      ) : (
        <p className="hint">The gold dashed line shows the top. Raise it to 3.</p>
      )}
    </>
  );
}

function Squeeze({ next }: { next: () => void }) {
  const [k, setK] = useState(1);
  return (
    <>
      <h1>Squeeze the wave</h1>
      <p>y = sin(kx). The number k squeezes the wave, so it repeats sooner. Make one full wave take 180°.</p>
      <WaveGraph a={1} k={k} />
      <Slider label="k" value={k} min={1} max={4} step={1} onChange={setK} what="squeeze" />
      <p className="readout" aria-live="polite">Waves in 360°: <strong>{k}</strong> &nbsp; One wave takes: <strong>{periodOf(k)}°</strong></p>
      {k === 2 ? (
        <>
          <p className="win">k = 2 fits two waves in 360°, so each takes <strong>180°</strong>. Higher-pitched notes are squeezed waves.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">{k < 2 ? "Squeeze it more." : "Too squeezed. Ease off."}</p>
      )}
    </>
  );
}

export function SineWavesLesson() {
  return (
    <LessonShell id="sine-waves" explore={["Make it taller", "Squeeze it"]} check={SINE_WAVES_CHECK} takeaway="In y = a sin(kx), a sets the height and k sets how often it repeats: one wave takes 360° ÷ k.">
      {(i, next) => (i === 0 ? <Height next={next} /> : <Squeeze next={next} />)}
    </LessonShell>
  );
}
