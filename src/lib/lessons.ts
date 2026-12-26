/** Lesson catalogue, grouped by level. The order inside a level is the order to learn in. */

export type LevelId = "algebra" | "grade10" | "grade11" | "grade12" | "calculus";

export interface LevelInfo {
  id: LevelId;
  name: string;
  /** One short line: what this level covers. */
  covers: string;
}

export const LEVELS: LevelInfo[] = [
  { id: "algebra", name: "Basic algebra", covers: "Solve for x and work with simple equations." },
  { id: "grade10", name: "Grade 10", covers: "Lines, slopes and quadratics." },
  { id: "grade11", name: "Grade 11", covers: "Functions, exponents and trigonometry." },
  { id: "grade12", name: "Grade 12 / Pre-calculus", covers: "Polynomials, logarithms and the unit circle." },
  { id: "calculus", name: "Calculus", covers: "Limits and derivatives." },
];

export const DEFAULT_LEVEL: LevelId = "algebra";

export interface LessonInfo {
  id: string;
  level: LevelId;
  title: string;
  idea: string;
  minutes: number;
  href: string;
  ready: boolean;
}

const soon = (level: LevelId, id: string, title: string, idea: string): LessonInfo => ({
  id,
  level,
  title,
  idea,
  minutes: 3,
  href: "#",
  ready: false,
});

export const LESSONS: LessonInfo[] = [
  {
    id: "balance",
    level: "algebra",
    title: "Solve for x: keep it balanced",
    idea: "An equation is a balance. Do the same thing to both sides until x is alone.",
    minutes: 3,
    href: "/lessons/balance",
    ready: true,
  },
  soon("algebra", "like-terms", "Collect like terms", "Put the x's together and the plain numbers together."),
  soon("algebra", "both-sides", "x on both sides", "Move every x to one side, then solve."),

  {
    id: "lines",
    level: "grade10",
    title: "Lines: y = mx + b",
    idea: "Slide m and b and watch what each one does to the line.",
    minutes: 3,
    href: "/lessons/lines",
    ready: true,
  },
  soon("grade10", "systems", "Where two lines meet", "Two equations, one point that works for both."),
  soon("grade10", "quadratics", "Quadratics: the shape of x²", "Bend a line into a parabola and find its vertex."),

  soon("grade11", "functions", "What is a function?", "One input in, exactly one output out."),
  {
    id: "transformations",
    level: "grade11",
    title: "Shift and stretch a graph",
    idea: "Slide y = x² up, down, left and right, then stretch it.",
    minutes: 3,
    href: "/lessons/transformations",
    ready: true,
  },
  soon("grade11", "exponential", "Exponential growth", "Doubling again and again, and why it gets huge."),

  soon("grade12", "polynomials", "Polynomials: ends and turns", "Read a polynomial's shape from its degree."),
  {
    id: "logarithms",
    level: "grade12",
    title: "Logarithms undo exponents",
    idea: "Double, then undo it: a logarithm counts the steps.",
    minutes: 3,
    href: "/lessons/logarithms",
    ready: true,
  },
  soon("grade12", "unit-circle", "The unit circle", "Sine and cosine as a point walking around a circle."),

  {
    id: "limits",
    level: "calculus",
    title: "Limits: getting closer",
    idea: "Sneak up on a value without touching it.",
    minutes: 3,
    href: "/lessons/limits",
    ready: true,
  },
  {
    id: "derivative-slope",
    level: "calculus",
    title: "The derivative is a slope",
    idea: "Drag a point along a curve and watch how steep it is right there.",
    minutes: 3,
    href: "/lessons/derivative-slope",
    ready: true,
  },
  soon("calculus", "chain-rule", "The chain rule", "Two machines, one after the other."),
  soon("calculus", "area", "Area under a curve", "Fill it with rectangles, then make them thinner."),
];

export function isLevelId(value: unknown): value is LevelId {
  return LEVELS.some((l) => l.id === value);
}

export function lessonsFor(level: LevelId): LessonInfo[] {
  return LESSONS.filter((l) => l.level === level);
}

export function levelInfo(level: LevelId): LevelInfo {
  return LEVELS.find((l) => l.id === level) ?? LEVELS[0];
}
