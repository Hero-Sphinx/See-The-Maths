"use client";

import { useState } from "react";
import { LessonShell, Pick } from "@/components/LessonShell";
import { Ripple } from "@/components/MorePictures";
import { RELATED_RATES_CHECK } from "@/lib/quiz";
import { circleArea, ringArea } from "@/lib/relatedRates";

const r1 = (n: number) => Math.round(n * 10) / 10;

function Grow({ next }: { next: () => void }) {
  const [r, setR] = useState(1);
  const added = r > 1 ? ringArea(r - 1) : circleArea(1);
  const done = r >= 6;
  return (
    <>
      <h1>Watch a ripple grow</h1>
      <p>A stone drops in a pond. The ripple&rsquo;s radius grows 1 cm every second, always the same. Does the area grow at a steady speed too?</p>
      <Ripple r={r} />
      <button type="button" className="secondary" onClick={() => setR((v) => Math.min(6, v + 1))} disabled={done}>Wait 1 second</button>
      <p className="readout" aria-live="polite">
        Radius: <strong>{r} cm</strong> &nbsp; Area: <strong>{r1(circleArea(r))} cm²</strong> &nbsp; Added this second (gold ring): <strong>{r1(added)} cm²</strong>
      </p>
      {done ? (
        <>
          <p className="win">Steady radius, but each gold ring is bigger than the last. The area grows faster and faster: dA/dt = 2πr × dr/dt.</p>
          <button type="button" className="primary" onClick={next}>Try a square</button>
        </>
      ) : (
        <p className="hint">Keep waiting and watch the &ldquo;added&rdquo; number.</p>
      )}
    </>
  );
}

function Square({ next }: { next: () => void }) {
  return (
    <>
      <h1>A growing square</h1>
      <p>A square&rsquo;s side grows 1 cm each second. Its area is s². The rate rule says dA/dt = 2s × ds/dt.</p>
      <Pick label="When the side is 10 cm, the area grows about" options={["10 cm² per second", "20 cm² per second", "100 cm² per second"]} correct={1} wrongHint="Put s = 10 and ds/dt = 1 into 2s × ds/dt.">
        <p className="win">2 × 10 × 1 = <strong>20 cm² per second</strong>. One rate (the side) tells you another (the area).</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function RelatedRatesLesson() {
  return (
    <LessonShell id="related-rates" explore={["Watch a ripple", "A growing square"]} check={RELATED_RATES_CHECK} takeaway="When two amounts are linked, their rates are linked too: differentiate the link with respect to time.">
      {(i, next) => (i === 0 ? <Grow next={next} /> : <Square next={next} />)}
    </LessonShell>
  );
}
