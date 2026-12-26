"use client";

import type { CSSProperties, ReactNode } from "react";
import { createContext, useContext } from "react";

/** Seconds between the three beats of an intro drawing. */
export const BEAT = 1.7;

/** The beat currently shown (−1 before anything, 2 when finished). Parts with beat ≤ this are drawn. */
export const BeatContext = createContext(2);

const delay = (extra: number) => ({ "--delay": `${extra}s` }) as CSSProperties;

/** One part of a drawing that appears at `beat`, `extra` seconds into that beat. */
function Part({ beat, extra = 0, children }: { beat: number; extra?: number; children: ReactNode }) {
  const now = useContext(BeatContext);
  return <g className={now >= beat ? "part on" : "part"} style={delay(extra)}>{children}</g>;
}

type Tone = "ink" | "muted" | "gold" | "emerald" | "wrong";
type Fill = "ink" | "gold" | "gold-ink" | "emerald" | "wrong";

/** A pen stroke that draws itself. */
const Ink = ({ d, beat, extra = 0, tone = "ink", dashed = false }: { d: string; beat: number; extra?: number; tone?: Tone; dashed?: boolean }) => (
  <Part beat={beat} extra={extra}>
    <path d={d} pathLength={1} className={`ink t-${tone}${dashed ? " dashed" : ""}`} />
  </Part>
);
const Dot = ({ x, y, beat, extra = 0, tone = "emerald", r = 7 }: { x: number; y: number; beat: number; extra?: number; tone?: Fill; r?: number }) => (
  <Part beat={beat} extra={extra}>
    <circle cx={x} cy={y} r={r} className={`pop f-${tone}`} />
  </Part>
);
const Words = ({ x, y, beat, extra = 0, children, tone = "ink", size = 18 }: { x: number; y: number; beat: number; extra?: number; children: ReactNode; tone?: Fill; size?: number }) => (
  <Part beat={beat} extra={extra}>
    <text x={x} y={y} className={`pop hand f-${tone}`} style={{ fontSize: size }} textAnchor="middle">{children}</text>
  </Part>
);
/** A gold "x" tile, like the ones in the algebra lessons. */
const XBox = ({ x, y, beat, extra = 0, size = 18 }: { x: number; y: number; beat: number; extra?: number; size?: number }) => (
  <Part beat={beat} extra={extra}>
    <g className="pop">
      <rect x={x - size / 2} y={y - size / 2} width={size} height={size} rx={4} className="f-gold" />
      <text x={x} y={y + size * 0.28} textAnchor="middle" className="hand f-ink" style={{ fontSize: size * 0.72 }}>x</text>
    </g>
  </Part>
);
const ring = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

const AXES = (
  <>
    <Ink d="M20 140 H300" beat={0} tone="muted" />
    <Ink d="M60 170 V10" beat={0} extra={0.2} tone="muted" />
  </>
);

/* The area intro's curve: a quadratic Bézier from (40,160) via (200,160) to (290,20). Height at a given x. */
const curveY = (x: number) => {
  const t = (320 - Math.sqrt(320 * 320 - 280 * (x - 40))) / 140;
  return 160 * (1 - t) ** 2 + 320 * t * (1 - t) + 20 * t * t;
};
const strips = (n: number) => Array.from({ length: n }, (_, k) => ({ x: 40 + (250 / n) * k, w: 250 / n, h: 160 - curveY(40 + (250 / n) * k) }));

export interface Intro {
  title: string;
  /** Where a learner meets this outside school: one plain line. */
  hook: string;
  /** Exactly three short lines, one per beat of the drawing. */
  beats: [string, string, string];
  /** What the finished drawing shows, for screen readers. */
  alt: string;
  /** SVG content in a 320 × 180 box, built from the parts above. */
  picture: ReactNode;
}

const nb = (s: string) => s.replace(/ = /g, "\u00a0=\u00a0");

export const INTROS = {
  balance: {
    title: "An equation is a balance",
    hook: "Working out how many hours of work pay for something you want.",
    beats: ["Both sides of x + 2 = 5 weigh the same.", "Take 2 off both sides and it stays level.", nb("Now x is alone: x = 3.")],
    alt: "A balance scale. Left pan: one gold x box and two green dots. Right pan: five green dots. Two dots are crossed off each side, leaving x = 3.",
    picture: (
      <>
        <Ink d="M160 165 V62 M130 165 H190" beat={0} tone="muted" />
        <Ink d="M40 60 H280" beat={0} extra={0.3} />
        <Ink d="M60 60 L22 110 M60 60 L98 110 M260 60 L222 110 M260 60 L298 110" beat={0} extra={0.5} tone="muted" />
        <Ink d="M18 110 Q60 132 102 110 M218 110 Q260 132 302 110" beat={0} extra={0.7} />
        <XBox x={38} y={98} beat={0} extra={0.9} size={20} />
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

  "like-terms": {
    title: "Like terms go together",
    hook: "Adding up a shopping list: apples with apples, pears with pears.",
    beats: ["2x + 3 + x + 1 is a jumble of x's and 1's.", "Slide the x's together and the 1's together.", nb("Count each pile: 3x + 4.")],
    alt: "A mixed row of gold x tiles and green dots, an arrow down, then the same tiles sorted into three x's and four dots, labelled 3x + 4.",
    picture: (
      <>
        {[40, 64].map((x, i) => <XBox key={x} x={x} y={45} beat={0} extra={0.1 * i} />)}
        {[100, 122, 144].map((x, i) => <Dot key={x} x={x} y={45} beat={0} extra={0.25 + 0.1 * i} />)}
        <XBox x={180} y={45} beat={0} extra={0.6} />
        <Dot x={216} y={45} beat={0} extra={0.7} />
        <Ink d="M160 66 V96 M151 88 L160 98 L169 88" beat={1} tone="muted" />
        {[60, 84, 108].map((x, i) => <XBox key={x} x={x} y={120} beat={1} extra={0.4 + 0.1 * i} />)}
        {[170, 192, 214, 236].map((x, i) => <Dot key={x} x={x} y={120} beat={1} extra={0.7 + 0.1 * i} />)}
        <Words x={84} y={162} beat={2} size={22} tone="emerald">3x</Words>
        <Words x={145} y={162} beat={2} extra={0.2} size={22}>+</Words>
        <Words x={203} y={162} beat={2} extra={0.3} size={22} tone="emerald">4</Words>
      </>
    ),
  },

  "both-sides": {
    title: "Get the x's on one side",
    hook: "Comparing two phone plans to find when they cost the same.",
    beats: ["3x + 2 = x + 8: x's on both pans.", "Take one x off both pans. Still level.", nb("Now 2x + 2 = 8: easy to finish.")],
    alt: "A balance scale with three x tiles and two dots on the left, one x tile and eight dots on the right. One x tile is crossed off each side.",
    picture: (
      <>
        <Ink d="M160 165 V62 M130 165 H190" beat={0} tone="muted" />
        <Ink d="M30 60 H290" beat={0} extra={0.2} />
        <Ink d="M60 60 L14 110 M60 60 L106 110 M260 60 L214 110 M260 60 L306 110" beat={0} extra={0.4} tone="muted" />
        <Ink d="M10 110 Q60 132 110 110 M210 110 Q260 132 310 110" beat={0} extra={0.6} />
        {[24, 43, 62].map((x, i) => <XBox key={x} x={x} y={98} beat={0} extra={0.8 + 0.05 * i} size={16} />)}
        {[81, 99].map((x, i) => <Dot key={x} x={x} y={98} beat={0} extra={1 + 0.05 * i} r={7} />)}
        <XBox x={222} y={98} beat={0} extra={0.9} size={16} />
        {[240, 258, 276, 294].map((x, i) => <Dot key={x} x={x} y={98} beat={0} extra={1 + 0.05 * i} r={7} />)}
        {[231, 249, 267, 285].map((x, i) => <Dot key={x} x={x} y={81} beat={0} extra={1.2 + 0.05 * i} r={7} />)}
        <Ink d="M14 108 L34 88" beat={1} tone="wrong" />
        <Ink d="M212 108 L232 88" beat={1} extra={0.2} tone="wrong" />
        <Words x={60} y={44} beat={1} extra={0.4} tone="wrong">−x</Words>
        <Words x={260} y={44} beat={1} extra={0.5} tone="wrong">−x</Words>
        <Words x={160} y={30} beat={2} size={20} tone="emerald">2x + 2 = 8</Words>
      </>
    ),
  },

  lines: {
    title: "A line has two numbers",
    hook: "Phone plans: a fixed monthly fee plus a cost for each gigabyte.",
    beats: ["y = mx + b always draws a straight line.", "b is where it crosses the y-axis.", "m is how much it climbs for each step right."],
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

  systems: {
    title: "Two lines, one meeting point",
    hook: "Finding the break-even point, where money in finally matches money out.",
    beats: ["Each line is every point that fits its own equation.", "Where they cross, one point fits both.", "That point is the solution."],
    alt: "Two lines crossing on axes. A gold dot marks the crossing at (2, 3), with dashed lines down to each axis.",
    picture: (
      <>
        {AXES}
        <Ink d="M20 160 L180 0" beat={0} extra={0.4} />
        <Ink d="M40 20 L200 180" beat={0} extra={0.8} tone="emerald" />
        <Dot x={100} y={80} beat={1} tone="gold" r={8} />
        <Ink d={ring(100, 80, 14)} beat={1} extra={0.2} tone="gold" />
        <Ink d="M100 80 V140 M100 80 H60" beat={2} tone="gold" dashed />
        <Words x={146} y={76} beat={2} extra={0.4} tone="gold-ink" size={18}>(2, 3)</Words>
      </>
    ),
  },

  quadratics: {
    title: "Squaring makes a U",
    hook: "The path of a thrown ball or a jump in a game.",
    beats: ["Square some numbers: (−2)² = 4, (−1)² = 1, 0² = 0…", "Plot them, and the dots make a U.", "The lowest point is the vertex."],
    alt: "Seven gold dots on a U shape for y = x², joined by a curve, with the lowest point at the origin labelled vertex.",
    picture: (
      <>
        <Ink d="M20 150 H300" beat={0} tone="muted" />
        <Ink d="M160 170 V5" beat={0} extra={0.1} tone="muted" />
        {[-3, -2, -1, 0, 1, 2, 3].map((x, i) => <Dot key={x} x={160 + 30 * x} y={150 - 15 * x * x} beat={0} extra={0.3 + 0.12 * i} tone="gold" r={5} />)}
        <Ink d="M70 15 Q160 285 250 15" beat={1} />
        <Ink d={ring(160, 150, 11)} beat={2} tone="emerald" />
        <Words x={160} y={174} beat={2} extra={0.3} tone="emerald" size={15}>vertex</Words>
      </>
    ),
  },

  functions: {
    title: "A function is a rule machine",
    hook: "A vending machine: each button gives you exactly one snack.",
    beats: ["Put a number in: 3.", "The rule works on it: × 2, then + 1.", "Exactly one answer comes out: 7."],
    alt: "A machine box with the rule times 2 then plus 1. The number 3 goes in on the left and 7 comes out on the right.",
    picture: (
      <>
        <Ink d="M110 50 H210 V130 H110 Z" beat={0} />
        <Words x={50} y={100} beat={0} extra={0.5} size={30} tone="emerald">3</Words>
        <Ink d="M72 90 H104 M96 83 L104 90 L96 97" beat={0} extra={0.7} />
        <Words x={160} y={84} beat={1} size={13} tone="ink">rule</Words>
        <Words x={160} y={106} beat={1} extra={0.2} size={18} tone="gold-ink">× 2, + 1</Words>
        <Ink d="M216 90 H248 M240 83 L248 90 L240 97" beat={2} />
        <Words x={276} y={100} beat={2} extra={0.4} size={30} tone="emerald">7</Words>
      </>
    ),
  },

  transformations: {
    title: "Graphs can slide and stretch",
    hook: "Moving and resizing shapes in games and design apps.",
    beats: ["y = x² makes a U shape.", "Add numbers and the whole U slides.", "Multiply and it gets narrower or wider."],
    alt: "A grey U-shaped graph, an arrow showing a dark copy slid right and up, and a narrower gold U at the new place.",
    picture: (
      <>
        <Ink d="M50 10 Q110 290 170 10" beat={0} tone="muted" />
        <Ink d="M114 148 L204 104 M196 100 L206 103 L199 111" beat={1} tone="emerald" />
        <Ink d="M150 -30 Q210 230 270 -30" beat={1} extra={0.5} />
        <Ink d="M185 0 Q210 200 235 0" beat={2} tone="gold" />
      </>
    ),
  },

  exponential: {
    title: "Doubling beats adding",
    hook: "Savings that earn interest, and how a post spreads online.",
    beats: ["Adding the same each day grows in a straight line.", "Doubling starts tiny, then bends sharply upward.", "In the end, doubling always wins."],
    alt: "A green straight line rising steadily and a gold curve that starts lower, bends upward and passes it.",
    picture: (
      <>
        <Ink d="M40 165 H300" beat={0} tone="muted" />
        <Ink d="M40 170 V10" beat={0} extra={0.1} tone="muted" />
        <Ink d="M40 120 L300 60" beat={0} extra={0.3} tone="emerald" />
        <Ink d="M40 160 C200 160 262 120 300 10" beat={1} tone="gold" />
        <Dot x={272} y={67} beat={2} tone="gold-ink" r={6} />
        <Words x={226} y={40} beat={2} extra={0.3} tone="gold-ink" size={15}>doubling wins</Words>
      </>
    ),
  },

  logarithms: {
    title: "Logarithms count the steps",
    hook: "The Richter scale for earthquakes and decibels for sound.",
    beats: [nb("Start at 1 and double three times: 2³ = 8."), "A logarithm asks it backwards: how many doublings make 8?", nb("Three. So log₂ 8 = 3.")],
    alt: "Four gold bars growing 1, 2, 4, 8. Three green arcs count the doublings between them, and the answer log₂ 8 = 3.",
    picture: (
      <>
        <Ink d="M20 160 H230" beat={0} tone="muted" />
        {[1, 2, 4, 8].map((v, i) => (
          <g key={v}>
            <Part beat={0} extra={0.3 + i * 0.25}>
              <rect x={30 + i * 50} y={160 - v * 14} width={30} height={v * 14} rx={4} className="pop grow f-gold" />
            </Part>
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

  polynomials: {
    title: "The ends tell the story",
    hook: "Roller-coaster track shapes and the curves in design software.",
    beats: ["x²: both ends point up.", "x³: the ends point opposite ways.", "The biggest power decides where the ends go."],
    alt: "Left: a U shape labelled x squared with both ends up. Right: an S-shaped curve labelled x cubed, one end down and one up. Gold arrows mark the ends.",
    picture: (
      <>
        <Ink d="M35 20 Q85 240 135 20" beat={0} />
        <Words x={85} y={172} beat={0} extra={0.6} size={16}>x²</Words>
        <Ink d="M180 160 C220 20 250 170 290 20" beat={1} />
        <Words x={235} y={172} beat={1} extra={0.6} size={16}>x³</Words>
        <Ink d="M27 32 L35 18 L45 28 M125 28 L135 18 L143 32" beat={2} tone="gold" />
        <Ink d="M172 150 L180 164 L190 154 M282 32 L290 18 L298 30" beat={2} extra={0.3} tone="gold" />
      </>
    ),
  },

  "unit-circle": {
    title: "Angles become points",
    hook: "Anything that goes round: wheels, tides, sound waves.",
    beats: ["Walk around a circle of radius 1.", "At an angle, go across: that is cos.", "Then go up: that is sin. The point is (cos, sin)."],
    alt: "A circle with a radius drawn at an angle. A green segment along the x-axis shows cos and a gold vertical segment shows sin.",
    picture: (
      <>
        <Ink d="M70 95 H250 M160 175 V15" beat={0} tone="muted" />
        <Ink d={ring(160, 95, 70)} beat={0} extra={0.2} />
        <Ink d="M160 95 L213.6 50" beat={0} extra={0.8} />
        <Dot x={213.6} y={50} beat={0} extra={1.1} tone="emerald" r={6} />
        <Ink d="M160 95 H213.6" beat={1} tone="emerald" />
        <Words x={187} y={114} beat={1} extra={0.4} tone="emerald" size={15}>cos</Words>
        <Ink d="M213.6 95 V50" beat={2} tone="gold" />
        <Words x={240} y={78} beat={2} extra={0.4} tone="gold-ink" size={15}>sin</Words>
      </>
    ),
  },

  limits: {
    title: "A limit is where a graph is heading",
    hook: "A speedometer: your speed at one exact instant.",
    beats: ["This graph has a hole: one missing point.", "Walk toward the hole from both sides.", "The height you are heading for is the limit."],
    alt: "A rising line with an open circle at one point. Green dots approach the hole from the left and right, and a gold dashed line marks its height on the y-axis.",
    picture: (
      <>
        {AXES}
        <Ink d="M20 150 L300 30" beat={0} extra={0.5} />
        <Part beat={0} extra={1.1}><circle cx={180} cy={81.4} r={7} className="pop hole" /></Part>
        <Dot x={110} y={111.4} beat={1} r={5} />
        <Dot x={250} y={51.4} beat={1} extra={0.15} r={5} />
        <Dot x={150} y={94.3} beat={1} extra={0.4} r={5} />
        <Dot x={210} y={68.6} beat={1} extra={0.55} r={5} />
        <Ink d="M60 81.4 H172" beat={2} tone="gold" dashed />
        <Words x={100} y={72} beat={2} extra={0.5} tone="gold-ink" size={16}>limit</Words>
      </>
    ),
  },

  "derivative-slope": {
    title: "The derivative is a slope",
    hook: "How fast something is changing right now, like a car's speed.",
    beats: ["A curve keeps changing how steep it is.", "Zoom in on one point and it looks straight.", "The slope of that straight bit is the derivative."],
    alt: "A U-shaped curve. One point is circled like a magnifying glass, and a gold tangent line touches the curve there.",
    picture: (
      <>
        <Ink d="M30 30 Q160 250 290 30" beat={0} />
        <Dot x={225} y={112.5} beat={1} r={6} />
        <Ink d={ring(225, 112.5, 30)} beat={1} extra={0.2} tone="muted" />
        <Ink d="M165 163.3 L285 61.7" beat={2} tone="gold" />
        <Words x={290} y={92} beat={2} extra={0.5} tone="gold-ink" size={16}>slope</Words>
      </>
    ),
  },

  "chain-rule": {
    title: "Rates in a chain multiply",
    hook: "Bike gears: how fast you pedal sets how fast the wheel spins.",
    beats: ["Gear A turns gear B 3 times as fast.", "Gear B turns gear C 2 times as fast.", nb("So C turns 3 × 2 = 6 times as fast as A.")],
    alt: "Three touching gears getting smaller. Labels show times 3 between the first two, times 2 between the last two, and times 6 overall.",
    picture: (
      <>
        <Ink d={ring(80, 95, 56)} beat={0} />
        <Ink d={ring(156, 95, 20)} beat={0} extra={0.4} />
        <Words x={80} y={101} beat={0} extra={0.6} size={18}>A</Words>
        <Words x={156} y={101} beat={0} extra={0.7} size={14}>B</Words>
        <Words x={128} y={46} beat={0} extra={0.9} tone="gold-ink" size={18}>× 3</Words>
        <Ink d={ring(186, 95, 10)} beat={1} />
        <Words x={198} y={70} beat={1} extra={0.3} tone="gold-ink" size={18}>× 2</Words>
        <Words x={186} y={124} beat={1} extra={0.3} size={12}>C</Words>
        <Words x={262} y={104} beat={2} size={30} tone="emerald">× 6</Words>
      </>
    ),
  },

  area: {
    title: "Area by rectangles",
    hook: "Distance travelled from a speed graph, or paint for a curved wall.",
    beats: ["How much space is under this curve?", "Fill it with rectangles and add them up.", "Thinner rectangles get closer to the exact area."],
    alt: "A rising curve over the x-axis. Four wide gold rectangles fill the space under it with gaps, then eight thinner green rectangles fill it more closely.",
    picture: (
      <>
        <Ink d="M30 160 H300" beat={0} tone="muted" />
        <Ink d="M40 170 V10" beat={0} extra={0.1} tone="muted" />
        <Ink d="M40 160 Q200 160 290 20" beat={0} extra={0.3} />
        {strips(4).map((r, i) => (
          <Part key={r.x} beat={1} extra={0.15 * i}>
            <rect x={r.x} y={160 - r.h} width={r.w} height={r.h} className="pop grow f-gold strip" />
          </Part>
        ))}
        {strips(8).map((r, i) => (
          <Part key={r.x} beat={2} extra={0.08 * i}>
            <rect x={r.x} y={160 - r.h} width={r.w} height={r.h} className="pop grow f-emerald strip" />
          </Part>
        ))}
      </>
    ),
  },
} satisfies Record<string, Intro>;

export type IntroId = keyof typeof INTROS;
