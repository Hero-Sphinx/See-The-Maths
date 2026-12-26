"use client";

import { useState } from "react";
import { LessonShell, Pick } from "@/components/LessonShell";
import { Machine } from "@/components/Pictures";
import type { Rule } from "@/lib/functions";
import { applyRule, formatRule, isFunction } from "@/lib/functions";
import { FUNCTIONS_CHECK } from "@/lib/quiz";

const RULE: Rule = { mul: 2, add: 1 };
const INPUTS = [-1, 0, 1, 2, 3];
const CARDS: [number, number][][] = [
  [[1, 3], [2, 5], [3, 7]],
  [[1, 4], [2, 4], [3, 4]],
  [[1, 2], [1, 5], [2, 6]],
];
const FAKE = CARDS.findIndex((c) => !isFunction(c));
const cardText = (c: [number, number][]) => c.map(([i, o]) => `${i} → ${o}`).join(", ");
const minus = (n: number) => String(n).replace("-", "−");

function TheMachine({ next }: { next: () => void }) {
  const [fed, setFed] = useState<number[]>([]);
  const last = fed.length ? fed[fed.length - 1] : null;
  const distinct = new Set(fed).size;
  return (
    <>
      <h1>The function machine</h1>
      <p>A function is a machine with one rule. Drop a number in and see what comes out.</p>
      <Machine rule={formatRule(RULE)} input={last} output={last === null ? null : applyRule(RULE, last)} />
      <div className="choice-row five" role="group" aria-label="Drop in a number">
        {INPUTS.map((n) => (
          <button key={n} type="button" className="secondary" onClick={() => setFed([...fed, n])}>Drop in {minus(n)}</button>
        ))}
      </div>
      {fed.length > 0 && (
        <ol className="eq-steps" aria-label="What came out">
          {fed.map((n, i) => <li key={i} className={i === fed.length - 1 ? "now" : ""}>f({minus(n)}) = {minus(applyRule(RULE, n))}</li>)}
        </ol>
      )}
      {distinct >= 3 ? (
        <>
          <p className="win">Every input gave exactly <strong>one</strong> output, every time. That is what makes it a function: f(x) = 2x + 1.</p>
          <button type="button" className="primary" onClick={next}>Spot the fake</button>
        </>
      ) : (
        <p className="hint">Try {3 - distinct} more different number{3 - distinct === 1 ? "" : "s"}. Dropping the same one twice? You get the same answer.</p>
      )}
    </>
  );
}

function SpotFake({ next }: { next: () => void }) {
  return (
    <>
      <h1>Spot the fake</h1>
      <p>Each card lists what a machine did (input → output). One of them cannot be a function. Which one?</p>
      <Pick
        label="Which is not a function"
        options={CARDS.map(cardText)}
        correct={FAKE}
        wrongHint="That one is fine. Many inputs giving the same output is allowed. Look for one input with two different outputs."
      >
        <p className="win">Right: input 1 came out as 2 <strong>and</strong> as 5. A function never does that.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function FunctionsLesson() {
  return (
    <LessonShell id="functions" explore={["The machine", "Spot the fake"]} check={FUNCTIONS_CHECK} takeaway="A function gives exactly one output for each input.">
      {(i, next) => (i === 0 ? <TheMachine next={next} /> : <SpotFake next={next} />)}
    </LessonShell>
  );
}
