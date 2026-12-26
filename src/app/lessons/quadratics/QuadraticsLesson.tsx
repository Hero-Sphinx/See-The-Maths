"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { QuadGraph } from "@/components/Pictures";
import { formatNumber } from "@/lib/algebra";
import { formatQuad, quadAt, roots, vertexOf } from "@/lib/quadratics";
import { QUADRATICS_CHECK } from "@/lib/quiz";

const square = (x: number) => x * x;
const f = (x: number) => quadAt(1, -4, 3, x);
const V = vertexOf(1, -4, 3);
const ZEROS = roots(1, -4, 3);

function Plot({ next }: { next: () => void }) {
  const [x, setX] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const all = seen.length === 7;
  const move = (v: number) => {
    setX(v);
    if (!seen.includes(v)) setSeen([...seen, v]);
  };
  return (
    <>
      <h1>Plot the points of y = x²</h1>
      <p>Slide x. Each x you visit leaves a gold dot at height x². Visit all seven, from −3 to 3.</p>
      <QuadGraph f={square} x={x} visited={seen} showCurve={all} />
      <Slider label="x" value={x} min={-3} max={3} step={1} onChange={move} />
      <p className="readout" aria-live="polite">({formatNumber(x)})² = <strong>{formatNumber(square(x))}</strong></p>
      {all ? (
        <>
          <p className="win">Joined up, the dots make a U called a <strong>parabola</strong>. −2 and 2 give the same height, so the U is symmetric.</p>
          <button type="button" className="primary" onClick={next}>Find the lowest point</button>
        </>
      ) : (
        <p className="hint">{7 - seen.length} more to visit.</p>
      )}
    </>
  );
}

function Lowest({ next }: { next: () => void }) {
  const [x, setX] = useState(-1);
  const found = x === V.x;
  return (
    <>
      <h1>Find the lowest point</h1>
      <p>Here is {formatQuad(1, -4, 3)}. Slide x to find where the U is lowest.</p>
      <QuadGraph f={f} x={x} showCurve />
      <Slider label="x" value={x} min={-1} max={5} step={0.5} onChange={setX} />
      <p className="readout" aria-live="polite">At x = {formatNumber(x)}, y = <strong>{formatNumber(f(x))}</strong></p>
      {found ? (
        <>
          <p className="win">The lowest point, the <strong>vertex</strong>, is (2, −1). The U is a mirror image either side of x = 2.</p>
          <button type="button" className="primary" onClick={next}>Where it hits zero</button>
        </>
      ) : (
        <p className="hint">Watch y: keep going while it gets smaller.</p>
      )}
    </>
  );
}

function Zeros({ next }: { next: () => void }) {
  const [x, setX] = useState(-1);
  const [found, setFound] = useState<number[]>([]);
  const move = (v: number) => {
    setX(v);
    if (ZEROS.includes(v) && !found.includes(v)) setFound([...found, v]);
  };
  const done = found.length === ZEROS.length;
  return (
    <>
      <h1>Where does it hit zero?</h1>
      <p>Find every x where the U crosses the x-axis, so y = 0. There are two.</p>
      <QuadGraph f={f} x={x} visited={found} showCurve />
      <Slider label="x" value={x} min={-1} max={5} step={0.5} onChange={move} />
      <p className="readout" aria-live="polite">At x = {formatNumber(x)}, y = <strong>{formatNumber(f(x))}</strong> &nbsp; Found: {found.length} of 2</p>
      {done ? (
        <>
          <p className="win">y = 0 at <strong>x = 1 and x = 3</strong>: these are the zeros. The vertex, x = 2, sits exactly halfway between them.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">{found.length === 1 ? "One found. The other is the same distance on the other side of x = 2." : "Look for y exactly 0."}</p>
      )}
    </>
  );
}

export function QuadraticsLesson() {
  return (
    <LessonShell
      id="quadratics"
      explore={["Plot the points", "Lowest point", "Zeros"]}
      check={QUADRATICS_CHECK}
      takeaway="A quadratic makes a U: it has a lowest point (the vertex) and can cross zero twice."
    >
      {(i, next) => (i === 0 ? <Plot next={next} /> : i === 1 ? <Lowest next={next} /> : <Zeros next={next} />)}
    </LessonShell>
  );
}
