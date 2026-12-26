"use client";

/*
 * Pictures for the Kindergarten to Grade 8 lessons. All aria-hidden: each lesson writes the same
 * information out as text (readouts), so nothing is shown only as a picture.
 */

import { Thing, type ThingKind } from "./Things";

const INK = "var(--ink)";
const MUTED = "#9bb8ad";
const GOLD = "var(--gold)";
const GOLD_INK = "var(--gold-ink)";
const GREEN = "var(--emerald)";
const GREEN_SOFT = "var(--emerald-soft)";
const label = { fontFamily: "var(--font-hand), sans-serif", fontWeight: 700 } as const;
const minus = (n: number) => String(n).replace("-", "−");

/**
 * Two rows of five boxes. The first `gold` hold the first kind of object, the next `green` the
 * second kind, and `crossed` of the last are crossed out (taken away). Each object carries its
 * count (1, 2, 3 …) unless `numbered` is false; crossed ones lose their number.
 */
export function TenFrame({
  gold,
  green = 0,
  crossed = 0,
  kinds = ["apple", "pear"],
  numbered = true,
}: {
  gold: number;
  green?: number;
  crossed?: number;
  kinds?: [ThingKind, ThingKind];
  numbered?: boolean;
}) {
  const s = 52;
  const kept = gold + green - crossed;
  return (
    <svg className="pic" viewBox="0 0 280 124" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const x = 10 + (i % 5) * s;
        const y = 10 + Math.floor(i / 5) * s;
        const filled = i < gold + green;
        const isCrossed = filled && i >= kept;
        return (
          <g key={i}>
            <rect x={x} y={y} width={s} height={s} fill="#fff" stroke={INK} strokeWidth={2} />
            {filled && (
              <g opacity={isCrossed ? 0.35 : 1}>
                <Thing kind={i < gold ? kinds[0] : kinds[1]} x={x + s / 2} y={y + s / 2 + 2} size={36} n={numbered && !isCrossed ? i + 1 : undefined} className="pop-in" />
              </g>
            )}
            {isCrossed && <path d={`M${x + 10} ${y + 10} L${x + s - 10} ${y + s - 10} M${x + s - 10} ${y + 10} L${x + 10} ${y + s - 10}`} stroke="var(--wrong)" strokeWidth={4} strokeLinecap="round" />}
          </g>
        );
      })}
    </svg>
  );
}

/** A row of one kind of object above a row of another, lined up so you can compare. Each row counts itself. */
export function TwoGroups({ top, bottom, kinds = ["apple", "pear"], numbered = true }: { top: number; bottom: number; kinds?: [ThingKind, ThingKind]; numbered?: boolean }) {
  const n = Math.max(top, bottom, 1);
  const gap = Math.min(44, 300 / n);
  const size = Math.min(36, gap - 4);
  return (
    <svg className="pic" viewBox="0 0 320 124" aria-hidden="true">
      {Array.from({ length: top }, (_, i) => <Thing key={`t${i}`} kind={kinds[0]} x={24 + i * gap} y={34} size={size} n={numbered ? i + 1 : undefined} className="pop-in" />)}
      {Array.from({ length: bottom }, (_, i) => <Thing key={`b${i}`} kind={kinds[1]} x={24 + i * gap} y={92} size={size} n={numbered ? i + 1 : undefined} className="pop-in" />)}
    </svg>
  );
}

/** Base-ten blocks: rods of ten (green) and single cubes (gold). */
export function BaseTen({ tens, ones }: { tens: number; ones: number }) {
  const u = 13;
  return (
    <svg className="pic" viewBox="0 0 330 150" aria-hidden="true">
      {Array.from({ length: tens }, (_, t) => (
        <g key={`t${t}`} className="pop-in">
          {Array.from({ length: 10 }, (_, k) => (
            <rect key={k} x={10 + t * (u + 6)} y={10 + k * u} width={u} height={u} fill={GREEN_SOFT} stroke={GREEN} strokeWidth={1.5} />
          ))}
        </g>
      ))}
      {Array.from({ length: ones }, (_, i) => (
        <rect key={`o${i}`} x={10 + tens * (u + 6) + 14 + (i % 3) * (u + 4)} y={10 + Math.floor(i / 3) * (u + 4)} width={u} height={u} fill={GOLD} stroke={GOLD_INK} strokeWidth={1.5} className="pop-in" />
      ))}
    </svg>
  );
}

/** A number line from min to max, with hops between the numbers in `path` and a dot on the last one. */
export function NumberLine({ min, max, path, labelEvery = 1 }: { min: number; max: number; path: number[]; labelEvery?: number }) {
  const W = 330;
  const pad = 18;
  const xOf = (v: number) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const y = 96;
  const ticks = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const end = path[path.length - 1];
  return (
    <svg className="pic" viewBox={`0 0 ${W} 130`} aria-hidden="true">
      <line x1={pad - 8} y1={y} x2={W - pad + 8} y2={y} stroke={INK} strokeWidth={2.5} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={xOf(t)} y1={y - (t % labelEvery === 0 ? 8 : 4)} x2={xOf(t)} y2={y + (t % labelEvery === 0 ? 8 : 4)} stroke={t === 0 ? INK : MUTED} strokeWidth={t === 0 ? 3 : 2} />
          {t % labelEvery === 0 && <text x={xOf(t)} y={y + 26} textAnchor="middle" fill={INK} style={{ ...label, fontSize: 13 }}>{minus(t)}</text>}
        </g>
      ))}
      {path.slice(1).map((v, i) => {
        const a = xOf(path[i]);
        const b = xOf(v);
        const h = Math.min(60, 18 + Math.abs(b - a) * 0.35);
        return <path key={i} d={`M${a} ${y - 6} Q${(a + b) / 2} ${y - 6 - h} ${b} ${y - 6}`} fill="none" stroke={v >= path[i] ? GREEN : GOLD_INK} strokeWidth={2.5} className="pop-in" />;
      })}
      {end !== undefined && <circle cx={xOf(end)} cy={y} r={8} fill={GOLD} stroke={INK} strokeWidth={2} />}
    </svg>
  );
}

/** rows × cols dots in a grid: an array. */
export function ArrayGrid({ rows, cols }: { rows: number; cols: number }) {
  const s = 34;
  return (
    <svg className="pic" viewBox={`0 0 ${Math.max(220, cols * s + 20)} ${rows * s + 20}`} aria-hidden="true">
      {Array.from({ length: rows * cols }, (_, k) => (
        <circle key={k} cx={10 + s / 2 + (k % cols) * s} cy={10 + s / 2 + Math.floor(k / cols) * s} r={12} fill={Math.floor(k / cols) % 2 ? GREEN : GOLD} />
      ))}
    </svg>
  );
}

/** One bar cut into `parts` equal pieces with the first `shaded` filled. */
export function FractionBar({ parts, shaded, color = "gold" }: { parts: number; shaded: number; color?: "gold" | "green" }) {
  const W = 300;
  const w = W / parts;
  return (
    <svg className="pic" viewBox={`0 0 ${W + 20} 64`} aria-hidden="true">
      {Array.from({ length: parts }, (_, i) => (
        <rect key={`${parts}-${i}`} x={10 + i * w} y={10} width={w} height={44} fill={i < shaded ? (color === "gold" ? GOLD : GREEN) : "#fff"} stroke={INK} strokeWidth={2} />
      ))}
    </svg>
  );
}

/** A w × h rectangle of unit squares, with its outline (the perimeter) drawn thick. */
export function RectGrid({ w, h }: { w: number; h: number }) {
  const s = 30;
  return (
    <svg className="pic" viewBox={`0 0 ${Math.max(260, w * s + 20)} ${h * s + 20}`} aria-hidden="true">
      {Array.from({ length: w * h }, (_, k) => (
        <rect key={k} x={10 + (k % w) * s} y={10 + Math.floor(k / w) * s} width={s} height={s} fill={GREEN_SOFT} stroke={GREEN} strokeWidth={1} />
      ))}
      <rect x={10} y={10} width={w * s} height={h * s} fill="none" stroke={GOLD_INK} strokeWidth={4} />
    </svg>
  );
}

/** A 10 × 10 grid with the first `filled` squares shaded, column by column (so whole columns are tenths). */
export function HundredGrid({ filled }: { filled: number }) {
  const s = 20;
  return (
    <svg className="pic small" viewBox="0 0 220 220" aria-hidden="true">
      {Array.from({ length: 100 }, (_, k) => {
        const col = Math.floor(k / 10);
        const row = k % 10;
        return <rect key={k} x={10 + col * s} y={10 + row * s} width={s} height={s} fill={k < filled ? (col < Math.floor(filled / 10) ? GREEN : GOLD) : "#fff"} stroke={MUTED} strokeWidth={1} />;
      })}
      <rect x={10} y={10} width={200} height={200} fill="none" stroke={INK} strokeWidth={2} />
    </svg>
  );
}

/** A box of l × w × h unit cubes, drawn back to front. */
export function CubeBox({ l, w, h }: { l: number; w: number; h: number }) {
  const s = 28;
  const dx = s * 0.5;
  const dy = s * 0.5;
  const ox = 30;
  const oy = 30 + h * s + w * dy;
  const cubes: { x: number; y: number; z: number }[] = [];
  for (let y = w - 1; y >= 0; y--) for (let z = 0; z < h; z++) for (let x = 0; x < l; x++) cubes.push({ x, y, z });
  return (
    <svg className="pic" viewBox={`0 0 ${ox + l * s + w * dx + 20} ${oy + 10}`} aria-hidden="true">
      {cubes.map(({ x, y, z }) => {
        const px = ox + x * s + y * dx;
        const py = oy - z * s - y * dy;
        return (
          <g key={`${x}-${y}-${z}`}>
            <path d={`M${px} ${py - s} l${dx} ${-dy} h${s} l${-dx} ${dy} Z`} fill="#fff3cf" stroke={GOLD_INK} strokeWidth={1.2} />
            <path d={`M${px + s} ${py} v${-s} l${dx} ${-dy} v${s} Z`} fill="#e9c46a" stroke={GOLD_INK} strokeWidth={1.2} />
            <rect x={px} y={py - s} width={s} height={s} fill={GOLD} stroke={GOLD_INK} strokeWidth={1.2} />
          </g>
        );
      })}
    </svg>
  );
}

/** `batches` copies of a recipe: a gold cups then b green cups per row. */
export function RatioRows({ a, b, batches }: { a: number; b: number; batches: number }) {
  const s = 26;
  return (
    <svg className="pic" viewBox={`0 0 330 ${batches * (s + 8) + 16}`} aria-hidden="true">
      {Array.from({ length: batches }, (_, r) => (
        <g key={r} className="pop-in">
          {Array.from({ length: a }, (_, i) => <rect key={`a${i}`} x={10 + i * (s + 4)} y={8 + r * (s + 8)} width={s} height={s} rx={6} fill={GOLD} />)}
          {Array.from({ length: b }, (_, i) => <rect key={`b${i}`} x={30 + (a + i) * (s + 4)} y={8 + r * (s + 8)} width={s} height={s} rx={6} fill={GREEN} />)}
        </g>
      ))}
    </svg>
  );
}

/** Figures 1 to `count` of the pattern 2n + 1: a gold centre tile with n green tiles on each side. */
export function TilePattern({ count }: { count: number }) {
  const s = 20;
  return (
    <svg className="pic" viewBox={`0 0 330 ${count * 44 + 10}`} aria-hidden="true">
      {Array.from({ length: count }, (_, f) => {
        const n = f + 1;
        const total = 2 * n + 1;
        const startX = 165 - (total * s) / 2;
        return (
          <g key={f}>
            <text x={8} y={24 + f * 44} fill={INK} style={{ ...label, fontSize: 13 }}>Fig {n}</text>
            {Array.from({ length: total }, (_, i) => (
              <rect key={i} x={startX + i * s} y={10 + f * 44} width={s - 2} height={s - 2} rx={3} fill={i === n ? GOLD : GREEN} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
