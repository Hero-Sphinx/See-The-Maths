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

export const TRANSFORM_CHECK: Question[] = [
  {
    id: "up",
    prompt: "Compared with y = x², the graph of y = x² + 3 is…",
    options: ["3 units higher", "3 units to the right", "3 times narrower"],
    correctIndex: 0,
    explain: "Adding 3 at the end adds 3 to every y value, so the whole U moves up 3.",
  },
  {
    id: "sideways",
    prompt: "Where is the turning point of y = (x − 2)²?",
    options: ["at x = −2", "at x = 2", "at x = 0"],
    correctIndex: 1,
    explain: "The bracket is 0 when x = 2, so the U sits at x = 2. The minus sign moves it right.",
  },
];

export const LOG_CHECK: Question[] = [
  {
    id: "value",
    prompt: "What is log₂ 16?",
    options: ["8", "4", "32"],
    correctIndex: 1,
    explain: "Double 1 four times: 2, 4, 8, 16. So log₂ 16 = 4.",
  },
  {
    id: "meaning",
    prompt: "log₃ 9 = 2 means the same as…",
    options: ["3² = 9", "9² = 3", "2³ = 9"],
    correctIndex: 0,
    explain: "A logarithm is the power: 3 to the power 2 is 9.",
  },
];

const q = (id: string, prompt: string, options: string[], correctIndex: number, explain: string): Question => ({ id, prompt, options, correctIndex, explain });

export const LIKE_TERMS_CHECK: Question[] = [
  q("simplify", "Simplify 2x + 5 + 3x.", ["5x + 5", "10x", "2x + 8"], 0, "Put the x's together (2x + 3x = 5x) and keep the 5: 5x + 5."),
  q("like", "Which two are like terms?", ["3x and 5x", "3x and 5", "x and x²"], 0, "Like terms have the same letter part. 3x and 5x are both x-terms."),
];

export const BOTH_SIDES_CHECK: Question[] = [
  q("first", "To solve 4x + 1 = x + 7, a good first move is…", ["take x from both sides", "add 4x to both sides", "take 1 from the right side only"], 0, "Taking x from both sides leaves 3x + 1 = 7, with x on one side only."),
  q("value", "If 3x = x + 8, then x is…", ["2", "4", "8"], 1, "Take x from both sides: 2x = 8, so x = 4."),
];

export const SYSTEMS_CHECK: Question[] = [
  q("meaning", "The solution of two line equations is…", ["the point where the lines cross", "the steeper line", "where each line meets the y-axis"], 0, "The crossing point is the one (x, y) that makes both equations true."),
  q("parallel", "Lines y = 2x + 1 and y = 2x − 3…", ["never meet", "meet at (0, 0)", "meet twice"], 0, "Same slope, different starting heights: they are parallel and never cross."),
];

export const QUADRATICS_CHECK: Question[] = [
  q("square", "If x = −3, what is x²?", ["−9", "9", "−6"], 1, "(−3) × (−3) = 9. Squaring a negative gives a positive."),
  q("zeros", "y = x² − 4 crosses the x-axis at…", ["x = 4 only", "x = 2 and x = −2", "x = −4"], 1, "x² − 4 = 0 when x² = 4, so x = 2 or x = −2."),
];

export const FUNCTIONS_CHECK: Question[] = [
  q("value", "f(x) = 3x − 1. What is f(2)?", ["5", "6", "1"], 0, "Put 2 in for x: 3 × 2 − 1 = 5."),
  q("not", "Which list of (input, output) pairs is NOT a function?", ["(1, 2), (2, 3), (3, 4)", "(1, 5), (2, 5), (3, 5)", "(1, 2), (1, 3), (2, 4)"], 2, "Input 1 gives two different outputs (2 and 3), so it is not a function."),
];

export const EXPONENTIAL_CHECK: Question[] = [
  q("double", "Something doubles every day, starting at 1. On day 5 it is…", ["10", "32", "25"], 1, "1, 2, 4, 8, 16, 32: five doublings make 32."),
  q("long", "Which grows faster in the long run?", ["+100 each day", "× 2 each day", "they grow the same"], 1, "Multiplying always overtakes adding in the end, however big the amount added."),
];

export const POLYNOMIALS_CHECK: Question[] = [
  q("cubic", "For y = x³, as x gets very big, y…", ["goes up", "goes down", "levels off"], 0, "Odd degree with a positive leading number: the right end goes up."),
  q("ends", "Which graph has both ends pointing up?", ["y = x⁴ − x²", "y = x³", "y = −x²"], 0, "Even degree with a positive leading number: both ends point up."),
];

export const UNIT_CIRCLE_CHECK: Question[] = [
  q("sin", "On the unit circle, sin θ is the point's…", ["height (y)", "distance across (x)", "angle"], 0, "The point is (cos θ, sin θ), so sin θ is its height."),
  q("cos0", "cos 0° equals…", ["0", "1", "−1"], 1, "At 0° the point is (1, 0), so cos 0° = 1."),
];

export const CHAIN_CHECK: Question[] = [
  q("gears", "Gear A turns B 2 times as fast, and B turns C 5 times as fast. C turns ___ as fast as A.", ["7 times", "10 times", "2.5 times"], 1, "Rates multiply: 2 × 5 = 10."),
  q("apply", "Using the chain rule, the slope of y = (2x)² at x = 1 is…", ["4", "8", "2"], 1, "Outside: 2·(2x) = 4 at x = 1. Inside: 2. Multiply: 4 × 2 = 8."),
];

export const AREA_CHECK: Question[] = [
  q("thin", "Using more, thinner rectangles makes the estimate…", ["closer to the true area", "always bigger", "always zero"], 0, "Thinner rectangles leave smaller gaps, so the total gets closer to the true area."),
  q("flat", "The area under y = 2 from x = 0 to x = 3 is…", ["5", "6", "3"], 1, "It is a rectangle 3 wide and 2 tall: 3 × 2 = 6."),
];

export const PYTHAGORAS_CHECK: Question[] = [
  q("long", "A right triangle has short sides 6 and 8. The long side is…", ["14", "10", "48"], 1, "6² + 8² = 36 + 64 = 100, and √100 = 10."),
  q("which", "In a² + b² = c², the side c is…", ["the shortest side", "any side", "the longest side, across from the right angle"], 2, "c is the hypotenuse: the long side opposite the square corner."),
];

export const TRIG_RATIOS_CHECK: Question[] = [
  q("soh", "sin of an angle is…", ["opposite ÷ hypotenuse", "adjacent ÷ hypotenuse", "opposite ÷ adjacent"], 0, "SOH: Sine = Opposite over Hypotenuse."),
  q("tan45", "At 45°, the opposite and adjacent sides are equal, so tan 45° is…", ["0", "45", "1"], 2, "tan = opposite ÷ adjacent, and a number divided by itself is 1."),
];

export const FACTORING_CHECK: Question[] = [
  q("pair", "To factor x² + 5x + 6, find two numbers that…", ["add to 6 and multiply to 5", "add to 5 and multiply to 6", "multiply to 30"], 1, "(x + p)(x + q) expands to x² + (p + q)x + pq."),
  q("result", "x² + 6x + 8 factors as…", ["(x + 1)(x + 8)", "(x + 2)(x + 4)", "(x + 3)(x + 3)"], 1, "2 + 4 = 6 and 2 × 4 = 8."),
];

export const SEQUENCES_CHECK: Question[] = [
  q("next", "What comes next: 5, 8, 11, 14, …", ["17", "16", "28"], 0, "It adds 3 each time: 14 + 3 = 17."),
  q("sum", "1 + 2 + 3 + … + 10 equals…", ["50", "100", "55"], 2, "Pair them up: 1 + 10, 2 + 9, … make five pairs of 11, so 5 × 11 = 55."),
];

export const SINE_WAVES_CHECK: Question[] = [
  q("amp", "y = 3 sin x goes as high as…", ["1", "3", "6"], 1, "sin x goes from −1 to 1, so 3 sin x goes from −3 to 3."),
  q("period", "y = sin 2x repeats every…", ["360°", "180°", "720°"], 1, "The 2 squeezes the wave: one full wave takes 360° ÷ 2 = 180°."),
];

export const RATIONAL_CHECK: Question[] = [
  q("near", "As x gets closer to 0, y = 1/x (for x > 0)…", ["gets close to 0", "stays at 1", "gets huge"], 2, "1 ÷ 0.01 = 100 and 1 ÷ 0.001 = 1000: it shoots up."),
  q("wall", "y = 1/(x − 3) has a wall (asymptote) at…", ["x = 3", "x = −3", "x = 0"], 0, "You cannot divide by zero, and x − 3 = 0 when x = 3."),
];

export const VECTORS_CHECK: Question[] = [
  q("add", "(2, 1) + (1, 3) equals…", ["(2, 3)", "(1, −2)", "(3, 4)"], 2, "Add across, then up: 2 + 1 = 3 and 1 + 3 = 4."),
  q("length", "The length of the vector (3, 4) is…", ["7", "5", "12"], 1, "Pythagoras: √(3² + 4²) = √25 = 5."),
];

export const OPTIMISATION_CHECK: Question[] = [
  q("best", "With 20 m of fence, the rectangle with the most space is…", ["1 m by 9 m", "5 m by 5 m", "2 m by 8 m"], 1, "5 × 5 = 25 m², more than 9 or 16. A square wins."),
  q("slope", "At the very top of the area graph, its slope is…", ["0", "positive", "negative"], 0, "At a peak the graph is flat for a moment, so the derivative is 0."),
];

export const RELATED_RATES_CHECK: Question[] = [
  q("square", "A square's side grows 1 cm each second. When the side is 10 cm, the area grows about…", ["10 cm² per second", "100 cm² per second", "20 cm² per second"], 2, "dA/dt = 2s × ds/dt = 2 × 10 × 1 = 20."),
  q("ripple", "A ripple's radius grows at a steady speed. Its area grows…", ["at the same steady speed", "faster and faster", "slower and slower"], 1, "Each new ring is longer than the last, so more area is added every second."),
];

/* ---------- Kindergarten to Grade 8 ---------- */

export const COUNT_CHECK: Question[] = [
  q("count", "Count: ● ● ● ● ●. How many dots?", ["4", "5", "6"], 1, "Touch each dot once as you count: 1, 2, 3, 4, 5."),
  q("next", "What number comes after 7?", ["6", "9", "8"], 2, "Count on: 6, 7, 8."),
];

export const WRITE_1_5_CHECK: Question[] = [
  q("stars", "How many stars? ★ ★ ★", ["3", "2", "5"], 0, "Touch each star once: 1, 2, 3."),
  q("start", "Where do you start writing the number 1?", ["at the bottom", "at the top", "in the middle"], 1, "Numbers start at the top: 1 goes from the top straight down."),
];

export const WRITE_6_10_CHECK: Question[] = [
  q("ten", "Which two digits make the number 10?", ["0 and 0", "1 and 1", "1 and 0"], 2, "10 is a 1 and then a 0."),
  q("ducks", "How many ducks? 🦆 🦆 🦆 🦆 🦆 🦆 🦆", ["6", "7", "8"], 1, "Count each duck once: 5 and 2 more is 7."),
];

export const MORE_LESS_CHECK: Question[] = [
  q("more", "Which has more: 3 apples or 6 apples?", ["6 apples", "3 apples", "the same"], 0, "Line them up: 6 has 3 left over with no partner."),
  q("same", "4 cats and 4 dogs. Which group has more?", ["the cats", "the dogs", "neither, they are the same"], 2, "Every cat has a dog partner, so they are the same."),
];

export const ADD_10_CHECK: Question[] = [
  q("sum", "2 + 5 =", ["6", "7", "8"], 1, "Start at 5 and count on 2: 6, 7."),
  q("ten", "6 + ? = 10", ["4", "3", "5"], 0, "A ten frame has 10 boxes. 6 are full, so 4 are empty."),
];

export const TAKE_AWAY_CHECK: Question[] = [
  q("left", "7 − 2 =", ["4", "5", "9"], 1, "Start with 7 and take away 2: 6, 5."),
  q("story", "You have 6 grapes and eat 6. How many are left?", ["6", "1", "0"], 2, "Taking away all of them leaves nothing: 0."),
];

export const PLACE_VALUE_CHECK: Question[] = [
  q("tens", "In 47, the 4 means…", ["4 ones", "4 tens", "40 tens"], 1, "47 is 4 tens (40) and 7 ones."),
  q("make", "3 tens and 6 ones is…", ["36", "63", "9"], 0, "3 tens = 30, plus 6 ones = 36."),
];

export const SKIP_COUNT_CHECK: Question[] = [
  q("fives", "Count by 5s: 5, 10, 15, __", ["16", "25", "20"], 2, "Each hop adds 5: 15 + 5 = 20."),
  q("twos", "Count by 2s: 2, 4, 6, __", ["8", "7", "10"], 0, "Each hop adds 2: 6 + 2 = 8."),
];

export const ARRAYS_CHECK: Question[] = [
  q("fact", "3 rows of 5 chairs is…", ["8 chairs", "15 chairs", "35 chairs"], 1, "3 × 5 = 15. Count by 5s three times: 5, 10, 15."),
  q("turn", "4 × 6 is the same as…", ["6 × 4", "4 + 6", "46"], 0, "Turn the array on its side: the rows become columns, the total stays 24."),
];

export const FRACTIONS_CHECK: Question[] = [
  q("name", "A pizza cut into 4 equal slices. You eat 1. You ate…", ["1/3", "4/1", "1/4"], 2, "1 slice out of 4 equal slices is one quarter: 1/4."),
  q("bigger", "Which is bigger: 1/2 or 1/3?", ["1/3", "1/2", "the same"], 1, "Cut into fewer pieces, each piece is bigger. Halves beat thirds."),
];

export const EQUAL_FRACTIONS_CHECK: Question[] = [
  q("equal", "1/2 is the same as…", ["2/4", "1/4", "2/3"], 0, "Cut each half in two: 1 of 2 parts becomes 2 of 4 parts."),
  q("simplify", "6/8 is the same as…", ["2/3", "3/4", "6/4"], 1, "Join pairs of eighths: 6 eighths make 3 quarters."),
];

export const AREA_PERIMETER_CHECK: Question[] = [
  q("area", "A rectangle 4 long and 3 wide has an area of…", ["7", "14", "12"], 2, "Area counts the squares inside: 4 × 3 = 12."),
  q("perim", "The perimeter of a 5 by 2 rectangle is…", ["10", "14", "7"], 1, "Walk around the edge: 5 + 2 + 5 + 2 = 14."),
];

export const DECIMALS_CHECK: Question[] = [
  q("read", "0.3 means…", ["3 tenths", "3 hundredths", "3 ones"], 0, "The first place after the point is tenths."),
  q("bigger", "Which is bigger: 0.5 or 0.45?", ["0.45", "0.5", "the same"], 1, "0.5 is 50 hundredths, more than 45 hundredths."),
];

export const VOLUME_CHECK: Question[] = [
  q("box", "A box 3 long, 2 wide and 2 high holds how many cubes?", ["7", "12", "10"], 1, "One layer is 3 × 2 = 6 cubes. Two layers: 12."),
  q("units", "Volume measures…", ["how much space is inside", "the length of the edges", "the area of the bottom"], 0, "Volume counts the cubes that fill the space inside."),
];

export const RATIOS_CHECK: Question[] = [
  q("scale", "2 cups of rice for 3 people. For 6 people you need…", ["5 cups", "4 cups", "6 cups"], 1, "6 people is 2 times as many, so double the rice: 4 cups."),
  q("same", "Which ratio is the same as 1 : 3?", ["2 : 6", "2 : 4", "3 : 1"], 0, "Multiply both parts by 2: 1 : 3 becomes 2 : 6."),
];

export const NEGATIVES_CHECK: Question[] = [
  q("drop", "It is 2° and gets 5° colder. Now it is…", ["−3°", "3°", "7°"], 0, "Drop 2 to reach 0, then 3 more below zero: −3°."),
  q("colder", "Which is colder: −8° or −1°?", ["−1°", "the same", "−8°"], 2, "−8 is further below zero, so it is colder."),
];

export const INTEGERS_CHECK: Question[] = [
  q("sum", "−4 + 6 =", ["−10", "2", "10"], 1, "Start at −4 and hop 6 to the right: you land on 2."),
  q("neg", "3 + (−5) =", ["−2", "8", "2"], 0, "Adding a negative moves left: from 3, five hops left is −2."),
];

export const PERCENT_CHECK: Question[] = [
  q("half", "50% of 40 is…", ["40", "50", "20"], 2, "50% is half. Half of 40 is 20."),
  q("grid", "If 30 of 100 squares are shaded, that is…", ["30%", "3%", "70%"], 0, "Per cent means out of 100: 30 out of 100 is 30%."),
];

export const PATTERNS_CHECK: Question[] = [
  q("rule", "A pattern goes 4, 7, 10, 13. The rule is…", ["n + 3", "3n + 1", "4n"], 1, "It adds 3 each time, so 3n. Figure 1 is 4, so add 1: 3n + 1."),
  q("term", "The rule is 2n + 1. Figure 10 has…", ["21 tiles", "12 tiles", "20 tiles"], 0, "2 × 10 + 1 = 21."),
];

export const EXPONENTS_CHECK: Question[] = [
  q("value", "2⁴ =", ["8", "16", "6"], 1, "2 × 2 × 2 × 2 = 16."),
  q("mean", "5³ means…", ["5 × 3", "5 + 5 + 5", "5 × 5 × 5"], 2, "The small 3 says how many 5s to multiply together."),
];
