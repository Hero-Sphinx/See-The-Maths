"use client";

import { useState } from "react";
import { LessonShell, Pick } from "@/components/LessonShell";
import { RaceBars } from "@/components/Pictures";
import { expAt, firstOvertake, linearAt, stepsToReach } from "@/lib/exponential";
import { EXPONENTIAL_CHECK } from "@/lib/quiz";

const PASS_DAY = firstOvertake(10, 10, 1, 2) ?? 7;
const THOUSAND_DAY = stepsToReach(1, 2, 1000);
const LAST_DAY = 10;

function Race({ next }: { next: () => void }) {
  const [day, setDay] = useState(0);
  const days = Array.from({ length: day + 1 }, (_, d) => d);
  const add = linearAt(10, 10, day);
  const dbl = expAt(1, 2, day);
  return (
    <>
      <h1>The race</h1>
      <p>Green starts with 10 and adds 10 every day. Gold starts with just 1 but doubles every day. Who wins?</p>
      <RaceBars adds={days.map((d) => linearAt(10, 10, d))} doubles={days.map((d) => expAt(1, 2, d))} />
      <p className="key-row"><span className="k-green">+ 10 a day</span><span className="k-gold">× 2 a day</span></p>
      <p className="readout" aria-live="polite">Day {day}: green <strong>{add}</strong>, gold <strong>{dbl}</strong></p>
      {day < LAST_DAY && <button type="button" className="secondary" onClick={() => setDay(day + 1)}>Next day</button>}
      {day >= PASS_DAY ? (
        <>
          <p className="win">
            On day {PASS_DAY} doubling passes adding, and it never looks back. By day 10 it is {expAt(1, 2, 10)} against {linearAt(10, 10, 10)}.
          </p>
          <button type="button" className="primary" onClick={next}>Guess the day</button>
        </>
      ) : (
        <p className="hint">Gold looks hopeless at first. Keep pressing Next day.</p>
      )}
    </>
  );
}

function Guess({ next }: { next: () => void }) {
  return (
    <>
      <h1>Guess the day</h1>
      <p>Start at 1 and double every day. On which day do you first pass 1,000?</p>
      <Pick label="The day you pass 1,000" options={[`day ${THOUSAND_DAY}`, "day 100", "day 500"]} correct={0} wrongHint="Much sooner. Count: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512…">
        <p className="win">Day {THOUSAND_DAY}: 2¹⁰ = 1024. Just ten doublings take 1 past a thousand. That is <strong>exponential growth</strong>.</p>
        <button type="button" className="primary" onClick={next}>Final check</button>
      </Pick>
    </>
  );
}

export function ExponentialLesson() {
  return (
    <LessonShell id="exponential" explore={["The race", "Guess the day"]} check={EXPONENTIAL_CHECK} takeaway="Multiplying by the same amount again and again always beats adding in the end.">
      {(i, next) => (i === 0 ? <Race next={next} /> : <Guess next={next} />)}
    </LessonShell>
  );
}
