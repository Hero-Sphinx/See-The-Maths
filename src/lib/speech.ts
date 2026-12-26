/**
 * Turn on-screen maths into words a speech voice reads correctly:
 * "x² − 4 = 0" → "x squared minus 4 equals 0".
 */
const WORDS: [RegExp, string][] = [
  [/²/g, " squared"],
  [/³/g, " cubed"],
  [/⁴/g, " to the power 4"],
  [/√/g, "square root of "],
  [/−/g, " minus "],
  [/×/g, " times "],
  [/÷/g, " divided by "],
  [/≈/g, " is about "],
  [/≤/g, " is at most "],
  [/=/g, " equals "],
  [/\+/g, " plus "],
  [/θ/g, "theta"],
  [/°/g, " degrees"],
  [/→|←/g, " "],
  [/\u00a0/g, " "],
];

export function toSpeech(text: string): string {
  let out = text;
  for (const [re, word] of WORDS) out = out.replace(re, word);
  return out.replace(/\s+/g, " ").trim();
}
