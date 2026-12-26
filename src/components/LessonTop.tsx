import Link from "next/link";
import { FocusHelper } from "@/components/FocusHelper";
import { ReadAloud, textOf } from "@/components/ReadAloud";

/** Back link, a progress track and the current step's name, shared by every lesson. */
export function LessonTop({ steps, step }: { steps: readonly string[]; step: number }) {
  return (
    <header className="lesson-top">
      <div className="lesson-top-row">
        <Link href="/" className="back">← All lessons</Link>
        <p className="step-name" aria-live="polite">
          Step {step + 1} of {steps.length}: {steps[step]}
        </p>
      </div>
      <ol className="track" aria-hidden="true">
        {steps.map((name, i) => (
          <li key={name} className={i < step ? "done" : i === step ? "now" : ""} />
        ))}
      </ol>
      <div className="lesson-tools">
        {/* key={step}: a new step stops any reading still going from the last one. */}
        <ReadAloud key={step} label="Read this step to me" getText={() => textOf(document.querySelector("main .card"))} />
        <FocusHelper />
      </div>
    </header>
  );
}

/** The end-of-lesson screen: the one-line takeaway and the warm-up vs final score. */
export function LessonDone({ takeaway, pre, post, total }: { takeaway: string; pre: number; post: number; total: number }) {
  const improved = post > pre;
  return (
    <section className="card center">
      <p className="done-mark" aria-hidden="true">✓</p>
      <h1>{takeaway}</h1>
      <div className="score" aria-label={`Warm-up ${pre}/${total} → Final ${post}/${total}`}>
        <div className="score-part">
          <span className="score-num">{pre}/{total}</span>
          <span className="score-label">warm-up</span>
        </div>
        <span className="score-arrow" aria-hidden="true">→</span>
        <div className="score-part final">
          <span className="score-num">{post}/{total}</span>
          <span className="score-label">final check</span>
        </div>
      </div>
      <p>{improved ? "You know more than you did three minutes ago." : post === total ? "Full marks, both times." : "Run it again any time: it only takes three minutes."}</p>
      <Link href="/" className="primary">Back to all lessons</Link>
    </section>
  );
}
