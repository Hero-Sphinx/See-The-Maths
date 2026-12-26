/** Pure helpers for the chain rule pictured as gears: rates multiply. */

/** Turns of each gear when the first turns `turnsA` times; ratios[i] = how many times faster gear i+1 turns than gear i. */
export function gearTurns(turnsA: number, ratios: number[]): number[] {
  const out = [turnsA];
  for (const r of ratios) out.push(out[out.length - 1] * r);
  return out;
}

/** The chain rule: the outside rate times the inside rate. */
export function chainRate(outer: number, inner: number): number {
  return outer * inner;
}
