"use client";

import { useState } from "react";
import { LessonShell, Slider } from "@/components/LessonShell";
import { LinesGraph } from "@/components/Pictures";
import { formatNumber } from "@/lib/algebra";
import { formatLine } from "@/lib/lines";
import { SYSTEMS_CHECK } from "@/lib/quiz";
import { formatPoint, intersect } from "@/lib/systems";

const INK = "var(--ink)";
const GREEN = "var(--emerald)";

function Meet({ next }: { next: () => void }) {
  const [x, setX] = useState(-2);
  const y1 = x + 1;
  const y2 = -x + 5;
  const met = y1 === y2;
  return (
    <>
      <h1>Find where they meet</h1>
      <p>Two lines: {formatLine(1, 1)} (dark) and {formatLine(-1, 5)} (green). Slide x and compare their heights.</p>
      <LinesGraph lines={[{ m: 1, b: 1, color: INK }, { m: -1, b: 5, color: GREEN }]} guideX={x} meet={met ? { x, y: y1 } : null} />
      <Slider label="x" value={x} min={-4} max={4} step={1} onChange={setX} />
      <p className="readout" aria-live="polite">
        Dark line: <strong>{formatNumber(y1)}</strong> &nbsp; Green line: <strong>{formatNumber(y2)}</strong>
      </p>
      {met ? (
        <>
          <p className="win">At x = 2 both give y = 3. They meet at <strong>(2, 3)</strong>: the one point that makes both equations true.</p>
          <button type="button" className="primary" onClick={next}>Move a line</button>
        </>
      ) : (
        <p className="hint">{y1 < y2 ? "The dark line is lower. Slide x right." : "The dark line is higher. Slide x left."}</p>
      )}
    </>
  );
}

function MoveLine({ next }: { next: () => void }) {
  const [b, setB] = useState(0);
  const p = intersect(2, -1, -1, b);
  const done = b === 5;
  return (
    <>
      <h1>Make them meet at x = 2</h1>
      <p>The dark line {formatLine(2, -1)} stays put. Slide b to move the green line {formatLine(-1, b)} up and down.</p>
      <LinesGraph lines={[{ m: 2, b: -1, color: INK }, { m: -1, b, color: GREEN }]} meet={p} />
      <Slider label="b" value={b} min={-3} max={8} step={1} onChange={setB} what="where the green line crosses the y-axis" />
      <p className="readout" aria-live="polite">They meet at <strong>{p ? formatPoint(p) : "nowhere"}</strong></p>
      {done ? (
        <>
          <p className="win">b = 5 puts the meeting point at <strong>(2, 3)</strong>. Check: 2(2) − 1 = 3 and −2 + 5 = 3.</p>
          <button type="button" className="primary" onClick={next}>Final check</button>
        </>
      ) : (
        <p className="hint">{p && p.x < 2 ? "The meeting point is left of 2. Raise the green line." : "The meeting point is right of 2. Lower the green line."}</p>
      )}
    </>
  );
}

export function SystemsLesson() {
  return (
    <LessonShell id="systems" explore={["Find where they meet", "Move a line"]} check={SYSTEMS_CHECK} takeaway="Two lines meet at the one point that makes both equations true.">
      {(i, next) => (i === 0 ? <Meet next={next} /> : <MoveLine next={next} />)}
    </LessonShell>
  );
}
