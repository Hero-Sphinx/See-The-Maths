"use client";

import { useState } from "react";
import { LessonShell, Pick } from "@/components/LessonShell";
import { Gears, Machine } from "@/components/Pictures";
import { chainRate, gearTurns } from "@/lib/chain";
import { CHAIN_CHECK } from "@/lib/quiz";

const RATIOS = [3, 2];

function GearStep({ next }: { next: () => void }) {
  const [a, setA] = useState(0);
  const [ta, tb, tc] = gearTurns(a, RATIOS);
  return (
    <>
      <h1>Gears multiply</h1>
      <p>Gear B is a third the size of A, so it spins 3 times as fast. C is half the size of B, so it spins 2 times as fast as B. Watch the red marks.</p>
      <Gears turns={[ta, tb, tc]} />
      <button type="button" className="secondary" onClick={() => setA(a + 1)}>Turn A once</button>
      <p className="readout" aria-live="polite">A: <strong>{ta}</strong> &nbsp; B: <strong>{tb}</strong> &nbsp; C: <strong>{tc}</strong> turns</p>
      {a > 0 ? (
        <>
          <p className="small-strong">So for every turn of A, C turns…</p>
          <Pick label="C turns" options={["5 times", "6 times", "9 times"]} correct={1} wrongHint="Not added: multiplied. B is 3 times A, and C is 2 times B.">
            <p className="win">3 × 2 = <strong>6</strong>. Rates in a chain multiply. That is the whole idea of the chain rule.</p>
            <button type="button" className="primary" onClick={next}>Two machines</button>
          </Pick>
        </>
      ) : (
        <p className="hint">Press Turn A once and count C&rsquo;s turns.</p>
      )}
    </>
  );
}

function Machines({ next }: { next: () => void }) {
  const outside = 2 * 3;
  return (
    <>
      <h1>Two machines, one after the other</h1>
      <p>y = (3x)² is two machines. The inside one triples x. The outside one squares the result.</p>
      <Machine rule="× 3" input={1} output={3} />
      <Machine rule="square it" input={3} output={9} />
      <p>At x = 1: the inside changes <strong>3 times</strong> as fast as x. The outside, u², changes 2u = <strong>{outside} times</strong> as fast as its input (u = 3).</p>
      <p className="small-strong">So at x = 1, y changes how many times as fast as x?</p>
      <Pick label="y changes" options={["9", String(chainRate(outside, 3)), "6"]} correct={1} wrongHint="Multiply the two rates: outside rate × inside rate.">
        <p className="win">{outside} × 3 = <strong>{chainRate(outside, 3)}</strong>. Check: (3x)² = 9x², whose slope is 18x, which is 18 at x = 1.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function ChainLesson() {
  return (
    <LessonShell id="chain-rule" explore={["Gears", "Two machines"]} check={CHAIN_CHECK} takeaway="Chain rule: the slope of the outside times the slope of the inside.">
      {(i, next) => (i === 0 ? <GearStep next={next} /> : <Machines next={next} />)}
    </LessonShell>
  );
}
