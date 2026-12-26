/** Pure helpers for one-step and two-step equations of the form a·x + b = c. */

export interface Equation {
  a: number;
  b: number;
  c: number;
}

export type MoveKind = "add" | "subtract" | "multiply" | "divide";
export interface Move {
  kind: MoveKind;
  n: number;
}

const EPS = 1e-9;
const near = (p: number, q: number) => Math.abs(p - q) < EPS;
const MINUS = "−";

/** Do the same thing to both sides. Dividing or multiplying by 0 is not a fair move. */
export function applyMove(eq: Equation, move: Move): Equation {
  const { a, b, c } = eq;
  const n = move.n;
  switch (move.kind) {
    case "add":
      return { a, b: b + n, c: c + n };
    case "subtract":
      return { a, b: b - n, c: c - n };
    case "multiply":
      if (n === 0) throw new Error("Multiplying both sides by 0 loses the equation");
      return { a: a * n, b: b * n, c: c * n };
    case "divide":
      if (n === 0) throw new Error("You can't divide by 0");
      return { a: a / n, b: b / n, c: c / n };
  }
}

/** Solved means the left side is just x. */
export function isSolved(eq: Equation): boolean {
  return near(eq.a, 1) && near(eq.b, 0);
}

/** The x that makes the equation true. */
export function solutionOf(eq: Equation): number {
  if (near(eq.a, 0)) throw new Error("No x left in the equation");
  return (eq.c - eq.b) / eq.a;
}

/** Value of the left side a·x + b for a given x. */
export function leftValue(eq: Equation, x: number): number {
  return eq.a * x + eq.b;
}

/** Does this x make both sides equal? */
export function checks(eq: Equation, x: number): boolean {
  return near(leftValue(eq, x), eq.c);
}

/** Whole numbers stay whole; anything else gets 2 decimal places. Uses a real minus sign. */
export function formatNumber(n: number): string {
  const r = Math.round(n * 100) / 100;
  const text = Number.isInteger(r) ? String(Math.abs(r)) : Math.abs(r).toFixed(2).replace(/0$/, "");
  return r < 0 ? `${MINUS}${text}` : text;
}

export function formatLeft(eq: Equation): string {
  const { a, b } = eq;
  let left = "";
  if (!near(a, 0)) {
    if (near(a, 1)) left = "x";
    else if (near(a, -1)) left = `${MINUS}x`;
    else left = `${formatNumber(a)}x`;
  }
  if (near(b, 0)) return left || "0";
  if (!left) return formatNumber(b);
  return b > 0 ? `${left} + ${formatNumber(b)}` : `${left} ${MINUS} ${formatNumber(-b)}`;
}

export function formatEquation(eq: Equation): string {
  return `${formatLeft(eq)} = ${formatNumber(eq.c)}`;
}

/** Button text for a move, e.g. "− 3 from both sides". */
export function moveLabel(move: Move): string {
  const n = formatNumber(move.n);
  switch (move.kind) {
    case "add":
      return `+ ${n} to both sides`;
    case "subtract":
      return `${MINUS} ${n} from both sides`;
    case "multiply":
      return `× ${n} on both sides`;
    case "divide":
      return `÷ ${n} on both sides`;
  }
}

/** The usual next move: clear the plain number first, then the number in front of x. */
export function suggestMove(eq: Equation): Move | null {
  if (!near(eq.b, 0)) return eq.b > 0 ? { kind: "subtract", n: eq.b } : { kind: "add", n: -eq.b };
  if (!near(eq.a, 1) && !near(eq.a, 0)) return { kind: "divide", n: eq.a };
  return null;
}

/**
 * How far the balance tips, in degrees, when the two sides are not equal for the true x.
 * Positive tips the left side down. Capped so the picture stays readable.
 */
export function tiltDegrees(leftTotal: number, rightTotal: number): number {
  const diff = leftTotal - rightTotal;
  if (near(diff, 0)) return 0;
  return Math.sign(diff) * Math.min(12, 4 + Math.abs(diff) * 2);
}
