import type { CSSProperties, ReactNode } from "react";

/** Seconds between the three beats of an intro drawing. */
export const BEAT = 1.6;

/** Style for a picture part or line that should appear at beat `i` (0, 1 or 2), plus an optional extra delay. */
export const at = (i: number, extra = 0) => ({ "--at": `${i * BEAT + extra}s` }) as CSSProperties;

export interface Intro {
  title: string;
  /** Exactly three short lines, one per beat of the drawing. */
  beats: [string, string, string];
  /** What the finished drawing shows, for screen readers. */
  alt: string;
  /** SVG content in a 320 × 180 box. Use `ink` (draws on) and `pop` (appears) with `style={at(beat)}`. */
  picture: ReactNode;
}

/* Small helpers so every picture uses the same pen. */
const Ink = ({ d, beat, extra = 0, tone = "ink", dashed = false }: { d: string; beat: number; extra?: number; tone?: string; dashed?: boolean }) => (
  <path d={d} pathLength={1} className={`ink t-${tone}${dashed ? " dashed" : ""}`} style={at(beat, extra)} />
);
const Dot = ({ x, y, beat, extra = 0, tone = "emerald", r = 7 }: { x: number; y: number; beat: number; extra?: number; tone?: string; r?: number }) => (
  <circle cx={x} cy={y} r={r} className={`pop f-${tone}`} style={at(beat, extra)} />
);
const Words = ({ x, y, beat, extra = 0, children, tone = "ink", size = 18 }: { x: number; y: number; beat: number; extra?: number; children: ReactNode; tone?: string; size?: number }) => (
  <text x={x} y={y} className={`pop hand f-${tone}`} style={{ ...at(beat, extra), fontSize: size }} textAnchor="middle">{children}</text>
);

const AXES = (
  <>
    <Ink d="M20 140 H300" beat={0} tone="muted" />
    <Ink d="M60 170 V10" beat={0} extra={0.2} tone="muted" />
  </>
);

export const INTROS = {
  balance: {
    title: "An equation is a balance",
    beats: [
      "Both sides of x + 2 = 5 weigh the same.",
      "Take 2 off both sides and it stays level.",
      "Now x is alone: x = 3.",
    ],
    alt: "A balance scale. Left pan: one gold x box and two green dots. Right pan: five green dots. Two dots are crossed off each side, leaving x = 3.",
    picture: (
      <>
        <Ink d="M160 165 V62 M130 165 H190" beat={0} tone="muted" />
        <Ink d="M40 60 H280" beat={0} extra={0.3} />
        <Ink d="M60 60 L22 110 M60 60 L98 110 M260 60 L222 110 M260 60 L298 110" beat={0} extra={0.5} tone="muted" />
        <Ink d="M18 110 Q60 132 102 110 M218 110 Q260 132 302 110" beat={0} extra={0.7} />
        <rect x={28} y={88} width={20} height={20} rx={4} className="pop f-gold" style={at(0, 0.9)} />
        <Words x={38} y={103} beat={0} extra={0.9} size={14}>x</Words>
        <Dot x={62} y={98} beat={0} extra={1} />
        <Dot x={80} y={98} beat={0} extra={1.05} />
        {[230, 248, 266, 284].map((x, i) => <Dot key={x} x={x} y={98} beat={0} extra={1 + i * 0.05} />)}
        <Dot x={257} y={82} beat={0} extra={1.2} />
        <Ink d="M54 108 L88 88" beat={1} tone="wrong" />
        <Ink d="M222 108 L256 88" beat={1} extra={0.2} tone="wrong" />
        <Words x={71} y={44} beat={1} extra={0.4} tone="wrong">−2</Words>
        <Words x={249} y={44} beat={1} extra={0.5} tone="wrong">−2</Words>
        <Words x={160} y={36} beat={2} size={24} tone="emerald">x = 3</Words>
      </>
    ),
  },

  lines: {
    title: "A line has two numbers",
    beats: [
      "y = mx + b always draws a straight line.",
      "b is where it crosses the y-axis.",
      "m is how much it climbs for each step right.",
    ],
    alt: "Axes with a gently rising line. A green dot marks where it crosses the y-axis at 1, and a gold step shows 4 right and 1 up.",
    picture: (
      <>
        {AXES}
        <Ink d="M20 130 L300 60" beat={0} extra={0.5} />
        <Dot x={60} y={120} beat={1} />
        <Words x={30} y={112} beat={1} extra={0.2} tone="emerald">b</Words>
        <Ink d="M60 120 H140 V100" beat={2} tone="gold" />
        <Words x={100} y={162} beat={2} extra={0.6} tone="gold-ink" size={15}>4 right, 1 up</Words>
      </>
    ),
  },

  limits: {
    title: "A limit is where a graph is heading",
    beats: [
      "This graph has a hole: one missing point.",
      "Walk toward the hole from both sides.",
      "The height you are heading for is the limit.",
    ],
    alt: "A rising line with an open circle at one point. Green dots approach the hole from the left and right, and a gold dashed line marks its height on the y-axis.",
    picture: (
      <>
        {AXES}
        <Ink d="M20 150 L300 30" beat={0} extra={0.5} />
        <circle cx={180} cy={81.4} r={7} className="pop hole" style={at(0, 1.1)} />
        <Dot x={110} y={111.4} beat={1} r={5} />
        <Dot x={150} y={94.3} beat={1} extra={0.3} r={5} />
        <Dot x={250} y={51.4} beat={1} extra={0.15} r={5} />
        <Dot x={210} y={68.6} beat={1} extra={0.45} r={5} />
        <Ink d="M60 81.4 H172" beat={2} tone="gold" dashed />
        <Words x={100} y={72} beat={2} extra={0.5} tone="gold-ink" size={16}>limit</Words>
      </>
    ),
  },

  "derivative-slope": {
    title: "The derivative is a slope",
    beats: [
      "A curve keeps changing how steep it is.",
      "Zoom in on one point and it looks straight.",
      "The slope of that straight bit is the derivative.",
    ],
    alt: "A U-shaped curve. One point is circled like a magnifying glass, and a gold tangent line touches the curve there.",
    picture: (
      <>
        <Ink d="M30 30 Q160 250 290 30" beat={0} />
        <Dot x={225} y={112.5} beat={1} r={6} />
        <circle cx={225} cy={112.5} r={30} pathLength={1} className="ink t-muted" style={at(1, 0.2)} />
        <Ink d="M165 163.3 L285 61.7" beat={2} tone="gold" />
        <Words x={290} y={92} beat={2} extra={0.5} tone="gold-ink" size={16}>slope</Words>
      </>
    ),
  },

  transformations: {
    title: "Graphs can slide and stretch",
    beats: [
      "y = x² makes a U shape.",
      "Add numbers and the whole U slides.",
      "Multiply and it gets narrower or wider.",
    ],
    alt: "A grey U-shaped graph, an arrow showing a green copy slid right and up, and a narrower gold U at the new place.",
    picture: (
      <>
        <Ink d="M50 10 Q110 290 170 10" beat={0} tone="muted" />
        <Ink d="M114 148 L204 104" beat={1} tone="emerald" />
        <path d="M196 100 L206 103 L199 111" className="ink t-emerald" pathLength={1} style={at(1, 0.4)} />
        <Ink d="M150 -30 Q210 230 270 -30" beat={1} extra={0.5} />
        <Ink d="M185 0 Q210 200 235 0" beat={2} tone="gold" />
      </>
    ),
  },

  logarithms: {
    title: "Logarithms count the steps",
    beats: [
      "Start at 1 and double three times: 2³ = 8.",
      "A logarithm asks it backwards: how many doublings make 8?",
      "Three. So log₂ 8 = 3.",
    ],
    alt: "Four gold bars growing 1, 2, 4, 8. Three green arcs count the doublings between them, and the answer log₂ 8 = 3.",
    picture: (
      <>
        <Ink d="M20 160 H230" beat={0} tone="muted" />
        {[1, 2, 4, 8].map((v, i) => (
          <g key={v}>
            <rect x={30 + i * 50} y={160 - v * 14} width={30} height={v * 14} rx={4} className="pop f-gold" style={at(0, 0.3 + i * 0.25)} />
            <Words x={45 + i * 50} y={176} beat={0} extra={0.3 + i * 0.25} size={14}>{v}</Words>
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Ink d={`M${47 + i * 50} 40 Q${70 + i * 50} 16 ${93 + i * 50} 40`} beat={1} extra={0.3 * i} tone="emerald" />
            <Words x={70 + i * 50} y={20} beat={1} extra={0.3 * i + 0.2} size={14} tone="emerald">{i + 1}</Words>
          </g>
        ))}
        <Words x={268} y={100} beat={2} size={20} tone="emerald">log₂ 8 = 3</Words>
      </>
    ),
  },
} satisfies Record<string, Intro>;

export type IntroId = keyof typeof INTROS;
