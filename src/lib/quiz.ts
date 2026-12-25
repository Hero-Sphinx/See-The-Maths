export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  /** Shown after answering: one short sentence. */
  explain: string;
}

export function isCorrect(q: Question, choice: number): boolean {
  return choice === q.correctIndex;
}

export function score(questions: Question[], answers: Record<string, number>): number {
  return questions.filter((q) => answers[q.id] !== undefined && isCorrect(q, answers[q.id])).length;
}

/** Same questions before and after, so the change in score means something. */
export const DERIVATIVE_CHECK: Question[] = [
  {
    id: "meaning",
    prompt: "The derivative of a curve at a point tells you…",
    options: ["how high the curve is there", "how steep the curve is there", "the area under the curve"],
    correctIndex: 1,
    explain: "The derivative is the slope: how steep the curve is at that exact point.",
  },
  {
    id: "flat",
    prompt: "On y = x², where is the curve flat (slope 0)?",
    options: ["at x = 0", "at x = 1", "nowhere"],
    correctIndex: 0,
    explain: "At the bottom of the bowl, x = 0, the tangent line is flat.",
  },
];

export const LIMIT_CHECK: Question[] = [
  {
    id: "meaning",
    prompt: "“The limit of f(x) as x approaches 1” means…",
    options: ["the value of f at exactly x = 1", "the value f(x) gets closer to as x gets close to 1", "the biggest value f ever reaches"],
    correctIndex: 1,
    explain: "A limit is where f(x) is heading as x sneaks up on 1. It does not need a value at 1 itself.",
  },
  {
    id: "sides",
    prompt: "From the left f(x) heads to 2, from the right it heads to 3. The limit there…",
    options: ["is 2", "is 2.5", "does not exist"],
    correctIndex: 2,
    explain: "Both sides must head to the same value. They disagree, so there is no limit.",
  },
];
