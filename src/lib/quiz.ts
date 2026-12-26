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

export const BALANCE_CHECK: Question[] = [
  {
    id: "fair",
    prompt: "To solve x + 7 = 10, the fair first move is…",
    options: ["take 7 from both sides", "take 7 from the left side only", "add 7 to both sides"],
    correctIndex: 0,
    explain: "Whatever you do to one side, do to the other. Taking 7 from both sides leaves x = 3.",
  },
  {
    id: "divide",
    prompt: "If 2x = 12, then x is…",
    options: ["24", "6", "10"],
    correctIndex: 1,
    explain: "Divide both sides by 2: x = 12 ÷ 2 = 6.",
  },
];

export const LINES_CHECK: Question[] = [
  {
    id: "intercept",
    prompt: "Where does the line y = 3x + 2 cross the y-axis?",
    options: ["at y = 3", "at y = 2", "at y = 5"],
    correctIndex: 1,
    explain: "b is where the line crosses the y-axis. Here b = 2.",
  },
  {
    id: "downhill",
    prompt: "Which line goes downhill from left to right?",
    options: ["y = 2x + 1", "y = −x + 4", "y = 0.5x − 3"],
    correctIndex: 1,
    explain: "A negative m means downhill. Only y = −x + 4 has a negative slope (m = −1).",
  },
];
