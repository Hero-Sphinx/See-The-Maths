/** Pure helpers comparing adding the same amount (linear) with multiplying by the same amount (exponential). */

export function linearAt(start: number, step: number, n: number): number {
  return start + step * n;
}

export function expAt(start: number, factor: number, n: number): number {
  return start * factor ** n;
}

/** The first step n where the exponential is bigger than the linear one, or null within maxN steps. */
export function firstOvertake(linStart: number, linStep: number, expStart: number, factor: number, maxN = 1000): number | null {
  for (let n = 0; n <= maxN; n++) if (expAt(expStart, factor, n) > linearAt(linStart, linStep, n)) return n;
  return null;
}

/** The first step n where start·factor^n reaches at least target. */
export function stepsToReach(start: number, factor: number, target: number): number {
  let n = 0;
  while (expAt(start, factor, n) < target) n++;
  return n;
}
