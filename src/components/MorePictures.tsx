"use client";

/*
 * Pictures for the Grade 10–12 and calculus extension lessons. All aria-hidden: each lesson
 * writes the same information out as text, so nothing is shown only as a picture.
 */
import { Coordinates, Line, Mafs, Plot, Point, Vector } from "mafs";
import "mafs/core.css";
import type { Vec } from "@/lib/vectors";

const INK = "var(--ink)";
const MUTED = "var(--muted)";
const GOLD = "var(--gold)";
const GOLD_INK = "var(--gold-ink)";
const GREEN = "var(--emerald)";
const LINE = "var(--line)";

const label = { fontFamily: "var(--font-hand), sans-serif", fontWeight: 700 } as const;

/** A right triangle with legs a (across) and b (up), with the squares on each leg drawn lightly. */
export function RightTriangle({ a, b, c }: { a: number; b: number; c: string }) {
  const u = 16;
  const ox = 30 + b * u; // leave room for the square on b, drawn to the left
  const oy = 200;
  const ax = ox + a * u;
  const ty = oy - b * u;
  return (
    <svg className="pic" viewBox="0 0 330 330" aria-hidden="true">
      <rect x={ox} y={oy} width={a * u} height={a * u} fill="var(--gold-soft)" stroke={GOLD} strokeWidth={2} className="soft-move" />
      <rect x={ox - b * u} y={ty} width={b * u} height={b * u} fill="var(--emerald-soft)" stroke={GREEN} strokeWidth={2} className="soft-move" />
      <path d={`M${ox} ${oy} H${ax} L${ox} ${ty} Z`} fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${ox} ${oy - 12} h12 v12`} fill="none" stroke={MUTED} strokeWidth={2} />
      <text x={ox + (a * u) / 2} y={oy + (a * u) / 2 + 6} textAnchor="middle" fill={GOLD_INK} style={label}>a² = {a * a}</text>
      <text x={ox - (b * u) / 2} y={ty + (b * u) / 2 + 6} textAnchor="middle" fill="var(--emerald-dark)" style={label}>b² = {b * b}</text>
      <text x={(ox + ax) / 2 + 14} y={(oy + ty) / 2 - 8} fill={INK} style={{ ...label, fontSize: 20 }}>c = {c}</text>
    </svg>
  );
}

/** A right triangle with a fixed hypotenuse and an angle at the bottom left. Sides are labelled SOH CAH TOA style. */
export function TrigTriangle({ deg }: { deg: number }) {
  const hyp = 220;
  const r = (deg * Math.PI) / 180;
  const ox = 30;
  const oy = 190;
  const ax = ox + hyp * Math.cos(r);
  const ty = oy - hyp * Math.sin(r);
  // Label sits just above the middle of the long side, turned to follow it.
  const hx = (ox + ax) / 2 - 12 * Math.sin(r);
  const hy = (oy + ty) / 2 - 12 * Math.cos(r);
  return (
    <svg className="pic" viewBox="0 0 330 210" aria-hidden="true">
      <path d={`M${ox} ${oy} H${ax} V${ty} Z`} fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${ax - 12} ${oy} v-12 h12`} fill="none" stroke={MUTED} strokeWidth={2} />
      <path d={`M${ox + 34} ${oy} A34 34 0 0 0 ${ox + 34 * Math.cos(r)} ${oy - 34 * Math.sin(r)}`} fill="none" stroke={GOLD} strokeWidth={4} />
      <line x1={ax} y1={oy} x2={ax} y2={ty} stroke={GOLD} strokeWidth={5} />
      <line x1={ox} y1={oy} x2={ax} y2={oy} stroke={GREEN} strokeWidth={5} />
      <text x={ox + 44} y={oy - 8} fill={GOLD_INK} style={label}>{deg}°</text>
      <text x={Math.min(ax + 8, 250)} y={(oy + ty) / 2} fill={GOLD_INK} style={label}>opposite</text>
      <text x={(ox + ax) / 2} y={oy + 18} textAnchor="middle" fill="var(--emerald-dark)" style={label}>adjacent</text>
      <text x={hx} y={hy} textAnchor="middle" fill={INK} style={label} transform={`rotate(${-deg} ${hx} ${hy})`}>hypotenuse</text>
    </svg>
  );
}

/** (x + p)(x + q) as a rectangle: an x² square, p and q strips of x, and p × q unit squares. */
export function AreaModel({ p, q }: { p: number; q: number }) {
  const X = 120;
  const u = 18;
  const W = X + p * u;
  const H = X + q * u;
  const x0 = 40;
  const y0 = 30;
  return (
    <svg className="pic" viewBox={`0 0 ${Math.max(300, x0 + W + 20)} ${y0 + H + 16}`} aria-hidden="true">
      <rect x={x0} y={y0} width={X} height={X} fill="var(--gold-soft)" stroke={GOLD} strokeWidth={2} />
      <text x={x0 + X / 2} y={y0 + X / 2 + 8} textAnchor="middle" fill={GOLD_INK} style={{ ...label, fontSize: 22 }}>x²</text>
      {Array.from({ length: p }, (_, i) => (
        <rect key={`p${i}`} x={x0 + X + i * u} y={y0} width={u} height={X} fill="var(--emerald-soft)" stroke={GREEN} strokeWidth={1.5} />
      ))}
      {Array.from({ length: q }, (_, i) => (
        <rect key={`q${i}`} x={x0} y={y0 + X + i * u} width={X} height={u} fill="var(--emerald-soft)" stroke={GREEN} strokeWidth={1.5} />
      ))}
      {Array.from({ length: p * q }, (_, k) => (
        <rect key={`u${k}`} x={x0 + X + (k % p) * u} y={y0 + X + Math.floor(k / p) * u} width={u} height={u} fill="#fff" stroke={INK} strokeWidth={1.5} />
      ))}
      <text x={x0 + W / 2} y={y0 - 10} textAnchor="middle" fill={INK} style={label}>x + {p}</text>
      <text x={x0 - 10} y={y0 + H / 2} textAnchor="middle" fill={INK} style={label} transform={`rotate(-90 ${x0 - 10} ${y0 + H / 2})`}>x + {q}</text>
    </svg>
  );
}

/** Bars for the terms of a sequence, with an optional ghost target behind them. */
export function SeqBars({ terms, target }: { terms: number[]; target?: number[] }) {
  const W = 330;
  const H = 170;
  const tallest = Math.max(...terms, ...(target ?? []), 1);
  const slot = W / terms.length;
  const hOf = (v: number) => Math.max(3, (v / tallest) * (H - 46));
  return (
    <svg className="pic" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <line x1={0} y1={H - 22} x2={W} y2={H - 22} stroke={LINE} strokeWidth={2} />
      {terms.map((t, i) => (
        <g key={i}>
          {target && <rect x={i * slot + 6} y={H - 22 - hOf(target[i])} width={slot - 12} height={hOf(target[i])} rx={4} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="5 4" />}
          <rect x={i * slot + 10} y={H - 22 - hOf(t)} width={slot - 20} height={hOf(t)} rx={4} fill={GREEN} className="soft-move" />
          <text x={i * slot + slot / 2} y={H - 26 - hOf(Math.max(t, target?.[i] ?? 0))} textAnchor="middle" fill={INK} style={label}>{t}</text>
        </g>
      ))}
    </svg>
  );
}

/** y = a · sin(k · x) over one turn (0° to 360°). */
export function WaveGraph({ a, k }: { a: number; k: number }) {
  const TAU = 2 * Math.PI;
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [0, TAU], y: [-3.5, 3.5] }} preserveAspectRatio={false} height={260} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} xAxis={{ lines: Math.PI / 2, labels: (x) => `${Math.round((x * 180) / Math.PI)}°` }} />
        <Plot.OfX y={(x) => a * Math.sin(k * x)} color={INK} weight={3} />
        <Line.Segment point1={[0, a]} point2={[TAU, a]} color={GOLD} style="dashed" weight={2} />
      </Mafs>
    </div>
  );
}

/** y = 1 / (x − h): two branches and a dashed wall at x = h, plus an optional point. */
export function RationalGraph({ h, point }: { h: number; point?: [number, number] }) {
  const f = (x: number) => 1 / (x - h);
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-5, 5], y: [-5, 5] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        <Line.Segment point1={[h, -6]} point2={[h, 6]} color="var(--wrong)" style="dashed" weight={2} />
        <Plot.OfX y={f} domain={[-6, h - 0.02]} color={INK} weight={3} />
        <Plot.OfX y={f} domain={[h + 0.02, 6]} color={INK} weight={3} />
        {point && point[1] < 6 && <Point x={point[0]} y={point[1]} color={GREEN} />}
      </Mafs>
    </div>
  );
}

/** u from the origin, v from u's tip, and a dashed gold target. */
export function VectorGraph({ u, v, target }: { u: Vec; v: Vec; target: Vec }) {
  const tip: Vec = [u[0] + v[0], u[1] + v[1]];
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-3, 6], y: [-2, 6] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        <Vector tip={target} color={GOLD} style="dashed" weight={3} />
        <Vector tip={u} color={INK} weight={3} />
        {(v[0] !== 0 || v[1] !== 0) && <Vector tail={u} tip={tip} color={GREEN} weight={3} />}
      </Mafs>
    </div>
  );
}

/** The fenced pen seen from above, and the area-vs-width curve with the current width marked. */
export function PenPicture({ w, perimeter }: { w: number; perimeter: number }) {
  const len = perimeter / 2 - w;
  const u = 26;
  const f = (x: number) => x * (perimeter / 2 - x);
  const labelY = w * u < 34 ? 75 + (w * u) / 2 + 22 : 81;
  return (
    <>
      <svg className="pic" viewBox="0 0 330 150" aria-hidden="true">
        <rect x={165 - (len * u) / 2} y={75 - (w * u) / 2} width={len * u} height={w * u} fill="var(--emerald-soft)" stroke={GOLD_INK} strokeWidth={4} strokeDasharray="10 5" className="soft-move" />
        <text x={165} y={labelY} textAnchor="middle" fill="var(--emerald-dark)" style={{ ...label, fontSize: 18 }}>{w * len} m²</text>
      </svg>
      <div className="graph" aria-hidden="true">
        <Mafs viewBox={{ x: [0, perimeter / 2], y: [0, f(perimeter / 4) + 4] }} preserveAspectRatio={false} height={200} pan={false} zoom={false}>
          <Coordinates.Cartesian subdivisions={false} yAxis={{ lines: 5 }} />
          <Plot.OfX y={f} domain={[0, perimeter / 2]} color={INK} weight={3} />
          <Point x={w} y={f(w)} color={GREEN} />
        </Mafs>
      </div>
    </>
  );
}

/** A ripple: rings out to radius r, with the newest ring in gold. */
export function Ripple({ r }: { r: number }) {
  const u = 14;
  return (
    <svg className="pic" viewBox="0 0 330 200" aria-hidden="true">
      {r > 0 && <circle cx={165} cy={100} r={r * u} fill={GOLD} opacity={0.55} />}
      {r > 1 && <circle cx={165} cy={100} r={(r - 1) * u} fill="var(--emerald-soft)" stroke={GREEN} strokeWidth={2} />}
      {Array.from({ length: Math.max(0, r - 1) }, (_, i) => (
        <circle key={i} cx={165} cy={100} r={(i + 1) * u} fill="none" stroke={GREEN} strokeWidth={1.5} />
      ))}
      <circle cx={165} cy={100} r={3} fill={INK} />
    </svg>
  );
}
