import type { Equation } from "@/lib/algebra";
import { formatLeft, formatNumber } from "@/lib/algebra";
import { formatCollected } from "@/lib/likeTerms";
import type { TwoSided } from "@/lib/twoSided";

interface Props {
  eq: Equation;
  /** Degrees; positive tips the left pan down. */
  tilt?: number;
}

const W = 380;
const H = 200;
const PIVOT = { x: W / 2, y: 70 };
const ARM = 120;

/** Draw small things only when they are whole and few, otherwise the picture would lie. */
const drawable = (n: number, max: number) => Number.isInteger(n) && n >= 0 && n <= max;

function Pan({ cx, top, xs, units, label }: { cx: number; top: number; xs: number; units: number; label: string }) {
  const cy = top + 70;
  const showPieces = drawable(xs, 4) && drawable(units, 12) && xs + units <= 12;
  const pieces: React.ReactNode[] = [];
  if (showPieces) {
    const place = (i: number) => ({ px: cx - 52 + (i % 6) * 21, py: cy - 22 - Math.floor(i / 6) * 21 });
    for (let k = 0; k < xs; k++) {
      const { px, py } = place(k);
      pieces.push(
        <g key={`x${k}`}>
          <rect x={px - 9} y={py - 9} width={19} height={19} rx={4} fill="var(--gold)" stroke="var(--gold-ink)" strokeWidth={1.5} />
          <text x={px + 0.5} y={py + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="var(--ink)">x</text>
        </g>,
      );
    }
    for (let k = 0; k < units; k++) {
      const { px, py } = place(xs + k);
      pieces.push(<circle key={`u${k}`} cx={px} cy={py} r={8} fill="var(--emerald)" stroke="var(--emerald-dark)" strokeWidth={1.5} />);
    }
  }
  return (
    <g>
      <line x1={cx} y1={top} x2={cx} y2={cy - 6} stroke="var(--muted)" strokeWidth={2} />
      <path d={`M ${cx - 62} ${cy} Q ${cx} ${cy + 18} ${cx + 62} ${cy}`} fill="var(--emerald-soft)" stroke="var(--emerald-dark)" strokeWidth={3} />
      {showPieces ? pieces : (
        <text x={cx} y={cy - 14} textAnchor="middle" fontSize={20} fontWeight={800} fill="var(--ink)">{label}</text>
      )}
    </g>
  );
}

interface Side {
  xs: number;
  units: number;
  label: string;
}

/** The scale itself, for any two sides. Picture only. */
function Scale({ left: l, right: r, tilt = 0 }: { left: Side; right: Side; tilt?: number }) {
  const rad = (tilt * Math.PI) / 180;
  const dx = Math.cos(rad) * ARM;
  const dy = Math.sin(rad) * ARM;
  const left = { x: PIVOT.x - dx, y: PIVOT.y + dy };
  const right = { x: PIVOT.x + dx, y: PIVOT.y - dy };
  return (
    <div className="balance" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} role="presentation">
        <polygon points={`${PIVOT.x},${PIVOT.y} ${PIVOT.x - 26},${H - 8} ${PIVOT.x + 26},${H - 8}`} fill="var(--line)" stroke="var(--muted)" strokeWidth={2} />
        <g>
          <line x1={left.x} y1={left.y} x2={right.x} y2={right.y} stroke="var(--ink)" strokeWidth={5} strokeLinecap="round" />
          <Pan cx={left.x} top={left.y} xs={l.xs} units={l.units} label={l.label} />
          <Pan cx={right.x} top={right.y} xs={r.xs} units={r.units} label={r.label} />
        </g>
        <circle cx={PIVOT.x} cy={PIVOT.y} r={6} fill="var(--ink)" />
      </svg>
      <p className="balance-key">
        <span className="key-x">x</span> = one x &nbsp; <span className="key-1" /> = one 1
      </p>
    </div>
  );
}

/**
 * A balance scale for a·x + b = c. Gold boxes are x's, green dots are 1's.
 * It is a picture only: the equation is always also written out in text next to it.
 */
export function Balance({ eq, tilt = 0 }: Props) {
  return (
    <Scale
      tilt={tilt}
      left={{ xs: eq.a, units: eq.b, label: formatLeft(eq) }}
      right={{ xs: 0, units: eq.c, label: formatNumber(eq.c) }}
    />
  );
}

/** A balance scale with x's allowed on both sides: a·x + b = c·x + d. */
export function BalanceBoth({ e }: { e: TwoSided }) {
  return (
    <Scale
      left={{ xs: e.a, units: e.b, label: formatCollected(e.a, e.b) }}
      right={{ xs: e.c, units: e.d, label: formatCollected(e.c, e.d) }}
    />
  );
}
