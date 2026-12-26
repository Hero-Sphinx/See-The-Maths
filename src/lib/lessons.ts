/** Lesson catalogue, grouped by level. The order inside a level is the order to learn in. */

export type LevelId = "algebra" | "grade10" | "grade11" | "grade12" | "calculus";

export interface LevelInfo {
  id: LevelId;
  name: string;
  /** One short line: what this level covers. */
  covers: string;
  /** A free OpenStax textbook that covers this level, for anyone who wants to read more. */
  textbook: { title: string; url: string };
}

const book = (title: string, slug: string) => ({ title, url: `https://openstax.org/details/books/${slug}` });

export const LEVELS: LevelInfo[] = [
  { id: "algebra", name: "Basic algebra", covers: "Solve for x and work with simple equations.", textbook: book("Elementary Algebra 2e", "elementary-algebra-2e") },
  { id: "grade10", name: "Grade 10", covers: "Lines, slopes and quadratics.", textbook: book("Intermediate Algebra 2e", "intermediate-algebra-2e") },
  { id: "grade11", name: "Grade 11", covers: "Functions, exponents and trigonometry.", textbook: book("Algebra and Trigonometry 2e", "algebra-and-trigonometry-2e") },
  { id: "grade12", name: "Grade 12 / Pre-calculus", covers: "Polynomials, logarithms and the unit circle.", textbook: book("Precalculus 2e", "precalculus-2e") },
  { id: "calculus", name: "Calculus", covers: "Limits, derivatives and area.", textbook: book("Calculus Volume 1", "calculus-volume-1") },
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
  {
    id: "like-terms",
    level: "algebra",
    title: "Collect like terms",
    idea: "Put the x's together and the plain numbers together.",
    minutes: 3,
    href: "/lessons/like-terms",
    ready: true,
  },
  {
    id: "both-sides",
    level: "algebra",
    title: "x on both sides",
    idea: "Move every x to one side, then solve.",
    minutes: 3,
    href: "/lessons/both-sides",
    ready: true,
  },

  {
    id: "lines",
    level: "grade10",
    title: "Lines: y = mx + b",
    idea: "Slide m and b and watch what each one does to the line.",
    minutes: 3,
    href: "/lessons/lines",
    ready: true,
  },
  {
    id: "systems",
    level: "grade10",
    title: "Where two lines meet",
    idea: "Two equations, one point that works for both.",
    minutes: 3,
    href: "/lessons/systems",
    ready: true,
  },
  {
    id: "quadratics",
    level: "grade10",
    title: "Quadratics: the shape of x²",
    idea: "Plot x², then find the lowest point and where it hits zero.",
    minutes: 3,
    href: "/lessons/quadratics",
    ready: true,
  },

  {
    id: "functions",
    level: "grade11",
    title: "What is a function?",
    idea: "One input in, exactly one output out.",
    minutes: 3,
    href: "/lessons/functions",
    ready: true,
  },
  {
    id: "transformations",
    level: "grade11",
    title: "Shift and stretch a graph",
    idea: "Slide y = x² up, down, left and right, then stretch it.",
    minutes: 3,
    href: "/lessons/transformations",
    ready: true,
  },
  {
    id: "exponential",
    level: "grade11",
    title: "Exponential growth",
    idea: "Doubling again and again, and why it gets huge.",
    minutes: 3,
    href: "/lessons/exponential",
    ready: true,
  },

  {
    id: "polynomials",
    level: "grade12",
    title: "Polynomials: ends and turns",
    idea: "Read a polynomial's shape from its degree.",
    minutes: 3,
    href: "/lessons/polynomials",
    ready: true,
  },
  {
    id: "logarithms",
    level: "grade12",
    title: "Logarithms undo exponents",
    idea: "Double, then undo it: a logarithm counts the steps.",
    minutes: 3,
    href: "/lessons/logarithms",
    ready: true,
  },
  {
    id: "unit-circle",
    level: "grade12",
    title: "The unit circle",
    idea: "Sine and cosine as a point walking around a circle.",
    minutes: 3,
    href: "/lessons/unit-circle",
    ready: true,
  },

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
  {
    id: "chain-rule",
    level: "calculus",
    title: "The chain rule",
    idea: "Two machines, one after the other.",
    minutes: 3,
    href: "/lessons/chain-rule",
    ready: true,
  },
  {
    id: "area",
    level: "calculus",
    title: "Area under a curve",
    idea: "Fill it with rectangles, then make them thinner.",
    minutes: 3,
    href: "/lessons/area",
    ready: true,
  },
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
