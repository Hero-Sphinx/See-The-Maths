/** Lesson catalogue, grouped by level. The order inside a level is the order to learn in. */

export type LevelId =
  | "k" | "grade1" | "grade2" | "grade3" | "grade4" | "grade5" | "grade6" | "grade7" | "grade8"
  | "algebra" | "grade10" | "grade11" | "grade12" | "calculus";

/** Levels are shown in bands so the picker stays short. */
export type Band = "Early years" | "Grades 3 to 5" | "Grades 6 to 8" | "High school";

export interface LevelInfo {
  id: LevelId;
  /** Full name, e.g. "Grade 4". Also the button's accessible name. */
  name: string;
  /** What the level button shows, e.g. "4". Must appear in `name`. */
  short: string;
  band: Band;
  /** One short line: what this level covers. */
  covers: string;
  /** A free OpenStax textbook for this level, where one exists (OpenStax has none below Grade 6). */
  textbook?: { title: string; url: string };
}

const book = (title: string, slug: string) => ({ title, url: `https://openstax.org/details/books/${slug}` });
const PREALGEBRA = book("Prealgebra 2e", "prealgebra-2e");

export const BANDS: Band[] = ["Early years", "Grades 3 to 5", "Grades 6 to 8", "High school"];

export const LEVELS: LevelInfo[] = [
  { id: "k", name: "Kindergarten", short: "K", band: "Early years", covers: "Counting, comparing groups, and writing numbers." },
  { id: "grade1", name: "Grade 1", short: "1", band: "Early years", covers: "Adding and taking away within 10." },
  { id: "grade2", name: "Grade 2", short: "2", band: "Early years", covers: "Tens and ones, and skip counting." },
  { id: "grade3", name: "Grade 3", short: "3", band: "Grades 3 to 5", covers: "Multiplying with arrays, and first fractions." },
  { id: "grade4", name: "Grade 4", short: "4", band: "Grades 3 to 5", covers: "Equal fractions, area and perimeter." },
  { id: "grade5", name: "Grade 5", short: "5", band: "Grades 3 to 5", covers: "Decimals and volume." },
  { id: "grade6", name: "Grade 6", short: "6", band: "Grades 6 to 8", covers: "Ratios and numbers below zero.", textbook: PREALGEBRA },
  { id: "grade7", name: "Grade 7", short: "7", band: "Grades 6 to 8", covers: "Adding integers and percents.", textbook: PREALGEBRA },
  { id: "grade8", name: "Grade 8", short: "8", band: "Grades 6 to 8", covers: "Pattern rules and exponents.", textbook: PREALGEBRA },
  { id: "algebra", name: "Basic algebra (Grade 9)", short: "9", band: "High school", covers: "Solve for x and work with simple equations.", textbook: book("Elementary Algebra 2e", "elementary-algebra-2e") },
  { id: "grade10", name: "Grade 10", short: "10", band: "High school", covers: "Lines, triangles, quadratics and factoring.", textbook: book("Intermediate Algebra 2e", "intermediate-algebra-2e") },
  { id: "grade11", name: "Grade 11", short: "11", band: "High school", covers: "Functions, growth, sequences and waves.", textbook: book("Algebra and Trigonometry 2e", "algebra-and-trigonometry-2e") },
  { id: "grade12", name: "Grade 12 / Pre-calculus", short: "12", band: "High school", covers: "Polynomials, rational functions, logarithms, the unit circle and vectors.", textbook: book("Precalculus 2e", "precalculus-2e") },
  { id: "calculus", name: "Calculus", short: "Calculus", band: "High school", covers: "Limits, derivatives, rates, optimisation and area.", textbook: book("Calculus Volume 1", "calculus-volume-1") },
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
  { id: "count", level: "k", title: "Count to 10", idea: "Fill a box with apples and count them.", minutes: 3, href: "/lessons/count", ready: true },
  { id: "more-less", level: "k", title: "More or fewer", idea: "Line two groups up to see which has more.", minutes: 3, href: "/lessons/more-less", ready: true },
  { id: "write-1-5", level: "k", title: "Write 1 to 5", idea: "Trace each number with your finger, starting at the green dot.", minutes: 3, href: "/lessons/write-1-5", ready: true },
  { id: "write-6-10", level: "k", title: "Write 6 to 10", idea: "Trace 6, 7, 8, 9 and 10, then count the things each one stands for.", minutes: 3, href: "/lessons/write-6-10", ready: true },
  { id: "add-10", level: "grade1", title: "Adding within 10", idea: "Push two groups together, then make 10.", minutes: 3, href: "/lessons/add-10", ready: true },
  { id: "take-away", level: "grade1", title: "Take away", idea: "Cross some out and count what is left.", minutes: 3, href: "/lessons/take-away", ready: true },
  { id: "place-value", level: "grade2", title: "Tens and ones", idea: "Build numbers from rods of ten and single cubes.", minutes: 3, href: "/lessons/place-value", ready: true },
  { id: "skip-count", level: "grade2", title: "Skip counting", idea: "Hop by 5s and 10s along a number line.", minutes: 3, href: "/lessons/skip-count", ready: true },
  { id: "arrays", level: "grade3", title: "Multiply with arrays", idea: "Rows of chairs show a times fact.", minutes: 3, href: "/lessons/arrays", ready: true },
  { id: "fractions", level: "grade3", title: "Fractions: equal parts", idea: "Shade parts of a bar and compare halves and quarters.", minutes: 3, href: "/lessons/fractions", ready: true },
  { id: "equal-fractions", level: "grade4", title: "Equal fractions", idea: "Cut the pieces smaller: 3/4 is the same as 6/8.", minutes: 3, href: "/lessons/equal-fractions", ready: true },
  { id: "area-perimeter", level: "grade4", title: "Area and perimeter", idea: "Squares inside versus the fence around the edge.", minutes: 3, href: "/lessons/area-perimeter", ready: true },
  { id: "decimals", level: "grade5", title: "Tenths and hundredths", idea: "Shade a hundred grid to see what 0.35 means.", minutes: 3, href: "/lessons/decimals", ready: true },
  { id: "volume", level: "grade5", title: "Volume with cubes", idea: "Build a box and count the cubes layer by layer.", minutes: 3, href: "/lessons/volume", ready: true },
  { id: "ratios", level: "grade6", title: "Ratios", idea: "Scale a recipe up and keep the taste.", minutes: 3, href: "/lessons/ratios", ready: true },
  { id: "negatives", level: "grade6", title: "Below zero", idea: "Temperatures that drop past zero.", minutes: 3, href: "/lessons/negatives", ready: true },
  { id: "integers", level: "grade7", title: "Adding integers", idea: "Hop right for positive and left for negative.", minutes: 3, href: "/lessons/integers", ready: true },
  { id: "percent", level: "grade7", title: "Percent", idea: "Out of 100: shade 25% and work out a sale.", minutes: 3, href: "/lessons/percent", ready: true },
  { id: "patterns", level: "grade8", title: "Pattern rules", idea: "Turn a growing tile pattern into a rule like 2n + 1.", minutes: 3, href: "/lessons/patterns", ready: true },
  { id: "exponents", level: "grade8", title: "Exponents", idea: "Fold paper in half again and again: powers of 2.", minutes: 3, href: "/lessons/exponents", ready: true },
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
    id: "pythagoras",
    level: "grade10",
    title: "Pythagoras: a² + b² = c²",
    idea: "Squares on the two short sides add up to the square on the long side.",
    minutes: 3,
    href: "/lessons/pythagoras",
    ready: true,
  },
  {
    id: "trig-ratios",
    level: "grade10",
    title: "SOH CAH TOA",
    idea: "Tilt a triangle and watch sine, cosine and tangent change.",
    minutes: 3,
    href: "/lessons/trig-ratios",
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
    id: "factoring",
    level: "grade10",
    title: "Factoring as a rectangle",
    idea: "Turn x² + 5x + 6 into a rectangle and read off its sides.",
    minutes: 3,
    href: "/lessons/factoring",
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
    id: "sequences",
    level: "grade11",
    title: "Sequences and series",
    idea: "Spot the pattern, then add it up with a pairing trick.",
    minutes: 3,
    href: "/lessons/sequences",
    ready: true,
  },
  {
    id: "sine-waves",
    level: "grade11",
    title: "Sine waves",
    idea: "Stretch and squeeze a wave: height and how often it repeats.",
    minutes: 3,
    href: "/lessons/sine-waves",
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
    id: "rational",
    level: "grade12",
    title: "Rational functions",
    idea: "Divide by something near zero and the graph shoots off.",
    minutes: 3,
    href: "/lessons/rational",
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
    id: "vectors",
    level: "grade12",
    title: "Vectors: arrows you add",
    idea: "Walk one arrow, then another: that is vector addition.",
    minutes: 3,
    href: "/lessons/vectors",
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
    id: "optimisation",
    level: "calculus",
    title: "Optimisation: the best value",
    idea: "Find the biggest pen from a fixed fence. The top is where the slope is 0.",
    minutes: 3,
    href: "/lessons/optimisation",
    ready: true,
  },
  {
    id: "related-rates",
    level: "calculus",
    title: "Related rates",
    idea: "A ripple grows steadily, but its area grows faster and faster.",
    minutes: 3,
    href: "/lessons/related-rates",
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
