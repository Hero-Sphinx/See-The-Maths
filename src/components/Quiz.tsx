"use client";

import { useState } from "react";
import type { Question } from "@/lib/quiz";
import { isCorrect } from "@/lib/quiz";
import styles from "./Quiz.module.css";

interface Props {
  questions: Question[];
  /** "check" shows right/wrong straight away. "pre" just records, so we don't teach before the lesson. */
  mode: "pre" | "check";
  onDone: (answers: Record<string, number>) => void;
}

export function Quiz({ questions, mode, onDone }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const q = questions[index];
  const chosen = answers[q.id];
  const answered = chosen !== undefined;

  function choose(i: number) {
    if (answered) return;
    setAnswers({ ...answers, [q.id]: i });
  }

  function next() {
    if (index + 1 < questions.length) setIndex(index + 1);
    else onDone(answers);
  }

  return (
    <div className={styles.quiz}>
      <p className={styles.counter}>
        Question {index + 1} of {questions.length}
      </p>
      <h2 className={styles.prompt}>{q.prompt}</h2>
      <div className={styles.options} role="group" aria-label="Answers">
        {q.options.map((option, i) => {
          let state = "";
          let mark = "";
          if (answered && mode === "check") {
            if (i === q.correctIndex) [state, mark] = [styles.right, "✓"];
            else if (i === chosen) [state, mark] = [styles.wrong, "✕"];
            else state = styles.faded;
          } else if (answered && i === chosen) [state, mark] = [styles.picked, "•"];
          else if (answered) state = styles.faded;
          return (
            <button key={option} type="button" className={`${styles.option} ${state}`} onClick={() => choose(i)} disabled={answered}>
              <span className={styles.mark} aria-hidden="true">{mark}</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className={styles.feedback}>
        {answered && mode === "check" && (
          <p>
            <strong>{isCorrect(q, chosen) ? "Yes! " : "Not quite. "}</strong>
            {q.explain}
          </p>
        )}
        {answered && mode === "pre" && <p>Got it. No pressure, we are about to find out.</p>}
      </div>
      {answered && (
        <button type="button" className="primary" onClick={next}>
          {index + 1 < questions.length ? "Next question" : "Continue"}
        </button>
      )}
    </div>
  );
}
