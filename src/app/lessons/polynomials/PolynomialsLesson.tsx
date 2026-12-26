"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { ShapeGraph } from "@/components/Pictures";
import { describeEnds, endBehaviour, maxTurns, sampleShape } from "@/lib/polynomials";
import { POLYNOMIALS_CHECK } from "@/lib/quiz";

const SUP = ["", "", "²", "³", "⁴", "⁵"];
const lead = (degree: number, sign: 1 | -1) => `${sign < 0 ? "−" : ""}x${SUP[degree]}`;

function Readout({ degree, sign }: { degree: number; sign: 1 | -1 }) {
  return (
    <p className="readout" aria-live="polite">
      Starts with <strong>{lead(degree, sign)}</strong>: {describeEnds(endBehaviour(degree, sign))}, up to {maxTurns(degree)} turn{maxTurns(degree) === 1 ? "" : "s"}
    </p>
  );
}

function Degree({ next }: { next: () => void }) {
  const [degree, setDegree] = useState(1);
  const [seen, setSeen] = useState<number[]>([1]);
  const evenSeen = seen.some((d) => d % 2 === 0);
  const oddSeen = seen.some((d) => d % 2 === 1);
  const move = (d: number) => {
    setDegree(d);
    if (!seen.includes(d)) setSeen([...seen, d]);
  };
  return (
    <>
      <h1>Degree: the biggest power</h1>
      <p>Slide the degree and watch two things: which way the ends point, and how many times the graph turns.</p>
      <ShapeGraph f={sampleShape(degree, 1)} />
      <Slider label="degree" value={degree} min={1} max={5} step={1} onChange={move} />
      <Readout degree={degree} sign={1} />
      {evenSeen && oddSeen && seen.length >= 3 ? (
        <>
          <p className="win"><strong>Even</strong> degree: both ends point the same way. <strong>Odd</strong> degree: the ends point opposite ways. And degree n turns at most n − 1 times.</p>
          <button type="button" className="primary" onClick={next}>Flip the sign</button>
        </>
      ) : (
        <p className="hint">Try at least three degrees, some even and some odd.</p>
      )}
    </>
  );
}

function Sign({ next }: { next: () => void }) {
  const [degree, setDegree] = useState(3);
  const [sign, setSign] = useState<1 | -1>(1);
  const e = endBehaviour(degree, sign);
  const done = e.left === "down" && e.right === "down";
  return (
    <>
      <h1>The leading sign</h1>
      <p>A minus sign in front flips the whole graph upside down. Make <strong>both ends point down</strong>.</p>
      <ShapeGraph f={sampleShape(degree, sign)} />
      <Slider label="degree" value={degree} min={1} max={5} step={1} onChange={setDegree} />
      <button type="button" className="secondary" aria-pressed={sign < 0} onClick={() => setSign(sign > 0 ? -1 : 1)}>
        Leading number: {sign > 0 ? "positive (press to make it negative)" : "negative (press to make it positive)"}
      </button>
      <Readout degree={degree} sign={sign} />
      {done ? (
        <>
          <p className="win">Even degree with a negative leading number: both ends point down, like an upside-down U.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">{degree % 2 === 1 ? "With an odd degree the ends always disagree. Try an even degree." : "Even degree, good. Now flip the sign."}</p>
      )}
    </>
  );
}

export function PolynomialsLesson() {
  return (
    <LessonShell id="polynomials" explore={["Degree", "Leading sign"]} check={POLYNOMIALS_CHECK} takeaway="The degree and the sign of the first term tell you where the ends of the graph go.">
      {(i, next) => (i === 0 ? <Degree next={next} /> : <Sign next={next} />)}
    </LessonShell>
  );
}
