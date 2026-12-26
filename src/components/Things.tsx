/*
 * Small counting objects for the early lessons: apples, pears, cookies and so on, instead of
 * plain dots. Each is drawn in a 40 × 40 box centred on (0, 0), then placed and scaled.
 * An optional number tag (1, 2, 3 …) shows that every object is counted exactly once.
 * Purely decorative (aria-hidden by the pictures that use them): lessons say the same in words.
 */

export type ThingKind = "apple" | "pear" | "cookie" | "star" | "fish" | "ball" | "duck" | "balloon";

const INK = "var(--ink)";
const LEAF = "#3f9d6a";
const STROKE = { stroke: INK, strokeWidth: 1.6, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** The object itself, centred on (0, 0), about 40 units across. */
export function ThingShape({ kind }: { kind: ThingKind }) {
  switch (kind) {
    case "apple":
      return (
        <g>
          <path d="M0 -10 C-6 -16 -19 -14 -18 0 C-17 12 -8 19 0 15 C8 19 17 12 18 0 C19 -14 6 -16 0 -10 Z" fill="#e4574a" {...STROKE} />
          <path d="M0 -10 Q1 -15 3 -18" fill="none" {...STROKE} />
          <path d="M3 -15 C8 -20 13 -17 13 -15 C9 -12 5 -12 3 -15 Z" fill={LEAF} {...STROKE} />
          <ellipse cx={-8} cy={-4} rx={3} ry={5} fill="#fff" opacity={0.45} />
        </g>
      );
    case "pear":
      return (
        <g>
          <path d="M0 -15 C-6 -15 -7 -6 -9 -1 C-16 6 -14 18 0 18 C14 18 16 6 9 -1 C7 -6 6 -15 0 -15 Z" fill="#9ccc65" {...STROKE} />
          <path d="M0 -15 Q0 -19 2 -21" fill="none" {...STROKE} />
          <path d="M2 -18 C6 -22 10 -20 10 -18 C7 -15 4 -16 2 -18 Z" fill={LEAF} {...STROKE} />
          <ellipse cx={-5} cy={6} rx={3} ry={5} fill="#fff" opacity={0.4} />
        </g>
      );
    case "cookie":
      return (
        <g>
          <circle r={17} fill="#d9a066" {...STROKE} />
          {[[-7, -6], [5, -9], [8, 4], [-4, 7], [0, -1]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill="#6b4226" />)}
        </g>
      );
    case "star":
      return (
        <path
          d="M0 -18 L5.3 -6.5 L17.6 -5.6 L8.3 2.7 L11.1 14.6 L0 8.3 L-11.1 14.6 L-8.3 2.7 L-17.6 -5.6 L-5.3 -6.5 Z"
          fill="var(--gold)"
          {...STROKE}
        />
      );
    case "fish":
      return (
        <g>
          <path d="M-14 0 C-8 -11 8 -11 13 0 C8 11 -8 11 -14 0 Z" fill="#f29e4c" {...STROKE} />
          <path d="M11 0 L19 -8 L19 8 Z" fill="#f29e4c" {...STROKE} />
          <circle cx={-7} cy={-2} r={1.8} fill={INK} />
        </g>
      );
    case "ball":
      return (
        <g>
          <circle r={16} fill="#5b9bd5" {...STROKE} />
          <path d="M-16 0 H16 M0 -16 C8 -8 8 8 0 16 M0 -16 C-8 -8 -8 8 0 16" fill="none" stroke="#fff" strokeWidth={2} />
          <circle r={16} fill="none" {...STROKE} />
        </g>
      );
    case "duck":
      return (
        <g>
          <path d="M-16 4 C-16 15 14 16 16 4 C17 -2 10 -2 6 0 C4 -4 4 -8 0 -12 C-6 -16 -12 -10 -9 -3 C-14 -3 -16 0 -16 4 Z" fill="#f6c945" {...STROKE} />
          <path d="M-9 -10 L-17 -8 L-10 -6 Z" fill="#f29e4c" {...STROKE} />
          <circle cx={-4} cy={-9} r={1.6} fill={INK} />
        </g>
      );
    case "balloon":
      return (
        <g>
          <ellipse cx={0} cy={-4} rx={12} ry={14} fill="#e88bb0" {...STROKE} />
          <path d="M-2 10 L2 10 L0 13 Z" fill="#e88bb0" {...STROKE} />
          <path d="M0 13 C-3 16 3 18 0 21" fill="none" {...STROKE} />
          <ellipse cx={-4} cy={-9} rx={2.5} ry={4} fill="#fff" opacity={0.5} />
        </g>
      );
  }
}

/** A round number tag, drawn at (x, y). */
export function CountTag({ x, y, n, r = 8 }: { x: number; y: number; n: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke="var(--emerald-dark)" strokeWidth={1.6} />
      <text
        x={x}
        y={y + r * 0.38}
        textAnchor="middle"
        fill="var(--emerald-dark)"
        style={{ fontFamily: "var(--font-hand), sans-serif", fontWeight: 800, fontSize: r * 1.15 }}
      >
        {n}
      </text>
    </g>
  );
}

/** One object at (x, y), `size` units across, with an optional number tag at its top right. */
export function Thing({ kind, x, y, size = 40, n, className }: { kind: ThingKind; x: number; y: number; size?: number; n?: number; className?: string }) {
  const s = size / 40;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <g transform={`scale(${s})`}>
          <ThingShape kind={kind} />
        </g>
        {n !== undefined && <CountTag x={size * 0.36} y={-size * 0.36} n={n} r={Math.max(6.5, size * 0.2)} />}
      </g>
    </g>
  );
}
