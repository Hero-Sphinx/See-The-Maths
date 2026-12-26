/** Pure helpers for a·x + b = c·x + d: equations with x on both sides. */
import { formatCollected } from "./likeTerms";

export interface TwoSided {
  a: number;
  b: number;
  c: number;
  d: number;
}

export type Move2 = { kind: "subX" | "subN" | "addN" | "divide"; n: number };

const EPS = 1e-9;

export function applyMove2(e: TwoSided, m: Move2): TwoSided {
  switch (m.kind) {
    case "subX":
      return { ...e, a: e.a - m.n, c: e.c - m.n };
    case "subN":
      return { ...e, b: e.b - m.n, d: e.d - m.n };
    case "addN":
      return { ...e, b: e.b + m.n, d: e.d + m.n };
    case "divide":
      if (m.n === 0) throw new Error("Cannot divide by zero");
      return { a: e.a / m.n, b: e.b / m.n, c: e.c / m.n, d: e.d / m.n };
  }
}

/** Solved when it reads x = number. */
export function isSolved2(e: TwoSided): boolean {
  return Math.abs(e.a - 1) < EPS && Math.abs(e.b) < EPS && Math.abs(e.c) < EPS;
}

export function solution2(e: TwoSided): number {
  return (e.d - e.b) / (e.a - e.c);
}

/** "5x + 2 = 2x + 11". */
export function formatTwo(e: TwoSided): string {
  return `${formatCollected(e.a, e.b)} = ${formatCollected(e.c, e.d)}`;
}

export function moveLabel2(m: Move2): string {
  switch (m.kind) {
    case "subX":
      return `− ${m.n === 1 ? "" : m.n}x from both sides`;
    case "subN":
      return `− ${m.n} from both sides`;
    case "addN":
      return `+ ${m.n} to both sides`;
    case "divide":
      return `÷ ${m.n} on both sides`;
  }
}

/** What to try next, in words. */
export function hint2(e: TwoSided): string {
  if (Math.abs(e.a) < EPS && Math.abs(e.c) > EPS) return "All the x's ended up on the right. Press Start over and take away the smaller number of x's.";
  if (![e.a, e.b, e.c, e.d].every(Number.isInteger)) return "Fractions make this harder. Press Start over and try a different move.";
  if (Math.abs(e.c) > EPS) return "Get all the x's on one side first.";
  if (Math.abs(e.b) > EPS) return "Now clear the plain number from the x side.";
  return "Last step: divide by the number in front of x.";
}
