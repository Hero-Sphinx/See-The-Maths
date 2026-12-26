"use client";

import { useState } from "react";
import { TilePattern } from "@/components/EarlyPictures";
import { LessonShell, Pick, Slider } from "@/components/LessonShell";
import { formatRule } from "@/lib/middleSchool";
import { PATTERNS_CHECK } from "@/lib/quiz";

const ACTUAL = [3, 5, 7];

function Rule({ next }: { next: () => void }) {
  const [m, setM] = useState(1);
  const [b, setB] = useState(0);
  const guess = ACTUAL.map((_, i) => m * (i + 1) + b);
  const done = guess.every((g, i) => g === ACTUAL[i]);
  return (
    <>
      <h1>Find the rule</h1>
      <p>Figures 1, 2 and 3 have 3, 5 and 7 tiles. Find a rule &ldquo;m × n + b&rdquo; that gives the tiles in figure n.</p>
      <TilePattern count={3} />
      <Slider label="m" value={m} min={1} max={4} step={1} onChange={setM} what="added each figure" />
      <Slider label="b" value={b} min={0} max={3} step={1} onChange={setB} what="extra" />
      <p className="readout" aria-live="polite">Rule {formatRule({ m, b })} gives <strong>{guess.join(", ")}</strong> (want 3, 5, 7)</p>
      {done ? (
        <>
          <p className="win">Tiles = <strong>2n + 1</strong>: 2 more each figure, plus the gold centre tile.</p>
          <button type="button" className="primary" onClick={next}>Predict</button>
        </>
      ) : (
        <p className="hint">{m !== 2 ? "How many tiles are added from one figure to the next?" : "Now the extra: figure 1 has 3 tiles, and 2 × 1 is only 2."}</p>
      )}
    </>
  );
}

function Predict({ next }: { next: () => void }) {
  return (
    <>
      <h1>How many tiles in figure 10?</h1>
      <p>No need to draw it. Use the rule 2n + 1.</p>
      <Pick label="Figure 10 has" options={["20", "21", "13"]} correct={1} wrongHint="2 × 10, then add the centre tile.">
        <p className="win">2 × 10 + 1 = <strong>21</strong> tiles. A rule predicts any figure.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function PatternsLesson() {
  return (
    <LessonShell id="patterns" explore={["Find the rule", "Predict"]} check={PATTERNS_CHECK} takeaway="When a pattern grows by the same amount each time, the rule is (amount) × n + (start adjustment).">
      {(i, next) => (i === 0 ? <Rule next={next} /> : <Predict next={next} />)}
    </LessonShell>
  );
}
