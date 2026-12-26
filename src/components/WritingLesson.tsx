"use client";

import { useState } from "react";
import type { Question } from "@/lib/quiz";
import { LessonShell } from "./LessonShell";
import type { ThingKind } from "./Things";
import { TraceDigit } from "./TraceDigit";

/** One number to write: trace it, then see that many objects, each carrying its number. */
function WriteStep({ text, kind, last, next }: { text: string; kind: ThingKind; last: boolean; next: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <h1>Write {text}</h1>
      <p>Put your finger on the green dot and follow the dots. Press &ldquo;Show me how&rdquo; to watch first.</p>
      <TraceDigit key={text} text={text} kind={kind} onDone={() => setDone(true)} />
      {done ? (
        <button type="button" className="primary" onClick={next}>{last ? "Final check" : "Next number"}</button>
      ) : (
        <p className="hint">Go slowly. If you go off the dots, come back and keep going.</p>
      )}
    </>
  );
}

export function WritingLesson({ id, numbers, kinds, check, takeaway }: { id: string; numbers: string[]; kinds: ThingKind[]; check: Question[]; takeaway: string }) {
  return (
    <LessonShell id={id} explore={numbers.map((n) => `Write ${n}`)} check={check} takeaway={takeaway}>
      {(i, next) => <WriteStep key={i} text={numbers[i]} kind={kinds[i % kinds.length]} last={i === numbers.length - 1} next={next} />}
    </LessonShell>
  );
}
