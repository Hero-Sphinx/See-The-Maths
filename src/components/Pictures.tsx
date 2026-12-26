"use client";

/*
 * Pictures for the newer lessons. All of them are aria-hidden: every lesson also writes out
 * the same information as text (readouts), so nothing is shown only as a picture.
 */
import { Circle, Coordinates, Line, Mafs, Plot, Point, Polygon } from "mafs";
import "mafs/core.css";
import type { CSSProperties } from "react";
import type { Rect } from "@/lib/area";
import type { Term } from "@/lib/likeTerms";

const move = (x: number, y: number): CSSProperties => ({ transform: `translate(${x}px, ${y}px)` });

/** Gold x boxes and green 1 dots. When `grouped`, the x's slide together and the 1's slide together. */
export function TermTiles({ terms, grouped }: { terms: Term[]; grouped: boolean }) {
  const pieces = terms.flatMap((t, ti) => Array.from({ length: t.coef }, (_, k) => ({ key: `${ti}-${k}`, x: t.x, term: ti })));
  const order = grouped ? [...pieces.filter((p) => p.x), ...pieces.filter((p) => !p.x)] : pieces;
  let cursor = 14;
  let prev: (typeof pieces)[number] | null = null;
  const at = new Map<string, number>();
  for (const p of order) {
    if (prev && (grouped ? prev.x !== p.x : prev.term !== p.term)) cursor += grouped ? 30 : 16;
    at.set(p.key, cursor);
    cursor += 26;
    prev = p;
  }
  return (
    <svg className="tiles" viewBox="0 0 360 70" aria-hidden="true">
      {pieces.map((p) => (
        <g key={p.key} className="tile" style={move(at.get(p.key) ?? 0, 35)}>
          {p.x ? (
            <>
              <rect x={-10} y={-10} width={21} height={21} rx={4} className="tile-x" />
              <text x={0.5} y={5} textAnchor="middle" className="tile-text">x</text>
            </>
          ) : (
            <circle r={9} className="tile-1" />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Two or more straight lines, an optional dashed guide at x, and dots where the guide meets each line. */
export function LinesGraph({ lines, guideX, meet }: {
  lines: { m: number; b: number; color: string; dashed?: boolean }[];
  guideX?: number;
  meet?: { x: number; y: number } | null;
}) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-5, 5], y: [-5, 5] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        {lines.map((l, i) => (
          <Plot.OfX key={i} y={(x) => l.m * x + l.b} color={l.color} weight={3} style={l.dashed ? "dashed" : "solid"} />
        ))}
        {guideX !== undefined && (
          <>
            <Line.Segment point1={[guideX, -5]} point2={[guideX, 5]} color="#9bb8ad" style="dashed" weight={2} />
            {lines.map((l, i) => <Point key={i} x={guideX} y={l.m * guideX + l.b} color={l.color} />)}
          </>
        )}
        {meet && <Point x={meet.x} y={meet.y} color="var(--gold)" />}
      </Mafs>
    </div>
  );
}

/** A parabola y = f(x), the points the learner has visited, and the current point. */
export function QuadGraph({ f, x, visited = [], showCurve, y = [-2, 10] }: {
  f: (x: number) => number; x: number; visited?: number[]; showCurve: boolean; y?: [number, number];
}) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-4, 4], y }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        {showCurve && <Plot.OfX y={f} color="var(--ink)" weight={3} />}
        {visited.map((v) => <Point key={v} x={v} y={f(v)} color="var(--gold-ink)" />)}
        <Point x={x} y={f(x)} color="var(--emerald)" />
      </Mafs>
    </div>
  );
}

/** A function machine: a number goes in on the left, the rule acts, one number comes out on the right. */
export function Machine({ rule, input, output }: { rule: string; input: number | null; output: number | null }) {
  const fmt = (n: number | null) => (n === null ? "?" : String(n).replace("-", "−"));
  return (
    <svg className="machine" viewBox="0 0 340 130" aria-hidden="true">
      <circle cx={42} cy={65} r={28} className="machine-in" />
      <text x={42} y={73} textAnchor="middle" className="machine-num" key={`i${input}`}>{fmt(input)}</text>
      <path d="M74 65 H104" className="machine-arrow" />
      <rect x={108} y={25} width={124} height={80} rx={14} className="machine-box" />
      <text x={170} y={60} textAnchor="middle" className="machine-label">rule</text>
      <text x={170} y={84} textAnchor="middle" className="machine-rule">{rule}</text>
      <path d="M236 65 H266" className="machine-arrow" />
      <circle cx={298} cy={65} r={28} className="machine-out" />
      <text x={298} y={73} textAnchor="middle" className="machine-num pop-in" key={`o${output}`}>{fmt(output)}</text>
    </svg>
  );
}

/** Day by day, a green bar for "add the same" and a gold bar for "multiply by the same". */
export function RaceBars({ adds, doubles }: { adds: number[]; doubles: number[] }) {
  const W = 340;
  const H = 170;
  const slots = 11;
  const gap = W / slots;
  const tallest = Math.max(...adds, ...doubles, 1);
  const hOf = (v: number) => Math.max(3, (v / tallest) * (H - 40));
  return (
    <svg className="bars" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <line x1={0} y1={H - 22} x2={W} y2={H - 22} className="bars-base" />
      {adds.map((a, i) => (
        <g key={i} className="bar">
          <rect x={i * gap + 3} y={H - 22 - hOf(a)} width={gap / 2 - 4} height={hOf(a)} rx={3} className="bar-now" />
          <rect x={i * gap + gap / 2} y={H - 22 - hOf(doubles[i])} width={gap / 2 - 4} height={hOf(doubles[i])} rx={3} className="bar-fill" />
          <text x={i * gap + gap / 2} y={H - 6} textAnchor="middle" className="bar-label">{i}</text>
        </g>
      ))}
    </svg>
  );
}

/** Any function on a small window, for polynomial shapes. */
export function ShapeGraph({ f }: { f: (x: number) => number }) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-3, 3], y: [-4, 4] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        <Plot.OfX y={f} color="var(--ink)" weight={3} />
      </Mafs>
    </div>
  );
}

/** The unit circle with the point at an angle: green across (cos), gold up (sin). */
export function CircleGraph({ x, y }: { x: number; y: number }) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-1.4, 1.4], y: [-1.4, 1.4] }} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} xAxis={{ lines: 0.5 }} yAxis={{ lines: 0.5 }} />
        <Circle center={[0, 0]} radius={1} color="var(--ink)" fillOpacity={0} weight={2} />
        <Line.Segment point1={[0, 0]} point2={[x, y]} color="var(--ink)" weight={2} />
        <Line.Segment point1={[0, 0]} point2={[x, 0]} color="var(--emerald)" weight={5} />
        <Line.Segment point1={[x, 0]} point2={[x, y]} color="var(--gold)" weight={5} />
        <Point x={x} y={y} color="var(--emerald-dark)" />
      </Mafs>
    </div>
  );
}

/** Three meshed gears; sizes follow the ratios, so the small ones really do spin faster. */
export function Gears({ turns }: { turns: [number, number, number] }) {
  const gears = [
    { cx: 80, r: 60, dir: 1 },
    { cx: 160, r: 20, dir: -1 },
    { cx: 190, r: 10, dir: 1 },
  ];
  return (
    <svg className="gears" viewBox="0 0 260 150" aria-hidden="true">
      {gears.map((g, i) => (
        <g key={i} className="gear" style={{ transform: `rotate(${g.dir * turns[i] * 360}deg)`, transformOrigin: `${g.cx}px 75px` }}>
          <circle cx={g.cx} cy={75} r={g.r} className={`gear-body g${i}`} />
          <circle cx={g.cx} cy={75} r={g.r} className="gear-teeth" style={{ strokeDasharray: `${(Math.PI * 2 * g.r) / (g.r * 0.6)} ${(Math.PI * 2 * g.r) / (g.r * 0.6)}` }} />
          <line x1={g.cx} y1={75} x2={g.cx} y2={75 - g.r + 3} className="gear-spoke" />
        </g>
      ))}
      {["A", "B", "C"].map((n, i) => (
        <text key={n} x={gears[i].cx} y={148} textAnchor="middle" className="gear-name">{n}</text>
      ))}
    </svg>
  );
}

/** A curve with rectangles under it. */
export function AreaGraph({ f, rects }: { f: (x: number) => number; rects: Rect[] }) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-0.3, 2.4], y: [-0.5, 4.5] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} xAxis={{ lines: 0.5 }} />
        {rects.map((r) => (
          <Polygon key={r.x} points={[[r.x, 0], [r.x + r.w, 0], [r.x + r.w, r.h], [r.x, r.h]]} color="var(--emerald)" fillOpacity={0.25} weight={1.5} />
        ))}
        <Plot.OfX y={f} color="var(--ink)" weight={3} />
      </Mafs>
    </div>
  );
}
