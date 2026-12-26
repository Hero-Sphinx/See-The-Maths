"use client";

import type { CSSProperties, ReactNode } from "react";
import { createContext, useContext } from "react";
import { DIGITS, strokePath } from "@/lib/tracing";
import { Thing, type ThingKind } from "./Things";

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


/* Shapes shared by the K–8 intros. */
const gridPath = (x: number, y: number, cols: number, rows: number, s: number) =>
  `M${x} ${y} H${x + cols * s} V${y + rows * s} H${x} Z` +
  Array.from({ length: cols - 1 }, (_, i) => ` M${x + (i + 1) * s} ${y} V${y + rows * s}`).join("") +
  Array.from({ length: rows - 1 }, (_, i) => ` M${x} ${y + (i + 1) * s} H${x + cols * s}`).join("");
const Box = ({ x, y, w, h, beat, extra = 0, fill = "gold" }: { x: number; y: number; w: number; h: number; beat: number; extra?: number; fill?: Fill }) => (
  <Part beat={beat} extra={extra}>
    <rect x={x} y={y} width={w} height={h} className={`pop f-${fill} strip`} />
  </Part>
);
/** A counting object (apple, cookie …) that pops in, with an optional number tag. */
const Obj = ({ x, y, beat, extra = 0, kind, size = 32, n }: { x: number; y: number; beat: number; extra?: number; kind: ThingKind; size?: number; n?: number }) => (
  <Part beat={beat} extra={extra}>
    <Thing kind={kind} x={x} y={y} size={size} n={n} className="pop" />
  </Part>
);
/** A digit's strokes as one path, placed at (x, y) and scaled from the 100 × 140 writing box. */
const digitPath = (d: string, x: number, y: number, k: number) =>
  DIGITS[d].map((stroke) => strokePath(stroke.map((p) => ({ x: x + p.x * k, y: y + p.y * k })))).join(" ");
const hopArc = (a: number, b: number, y: number, h = 22) => `M${a} ${y} Q${(a + b) / 2} ${y - h} ${b} ${y}`;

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
  pythagoras: {
    title: "Squares on the sides",
    hook: "Checking a corner is square, or how long a TV screen is across.",
    beats: ["A right triangle with short sides 3 and 4.", "Square each short side: 9 and 16.", nb("Together 25 = 5², so the long side is 5.")],
    alt: "A right triangle with sides 3 and 4. A gold square of 9 sits on one side and a green square of 16 on the other. The long side is labelled c = 5.",
    picture: (
      <>
        <Ink d="M130 110 H190 L130 30 Z" beat={0} />
        <Ink d="M130 98 h12 v12" beat={0} extra={0.4} tone="muted" />
        <Words x={160} y={104} beat={0} extra={0.6} size={14}>3</Words>
        <Words x={140} y={74} beat={0} extra={0.7} size={14}>4</Words>
        <Part beat={1}><rect x={130} y={110} width={60} height={60} className="pop f-gold strip" /></Part>
        <Words x={160} y={146} beat={1} extra={0.2} size={20}>9</Words>
        <Part beat={1} extra={0.4}><rect x={50} y={30} width={80} height={80} className="pop f-emerald strip" /></Part>
        <Words x={90} y={77} beat={1} extra={0.6} size={20}>16</Words>
        <Ink d="M190 110 L130 30" beat={2} tone="emerald" />
        <Words x={252} y={64} beat={2} extra={0.2} size={18}>9 + 16 = 25</Words>
        <Words x={252} y={96} beat={2} extra={0.5} size={24} tone="emerald">c = 5</Words>
      </>
    ),
  },

  "trig-ratios": {
    title: "Angles set the sides",
    hook: "Wheelchair ramps, roof slopes and how high a kite flies.",
    beats: ["A right triangle with an angle θ at the corner.", "Name the sides: opposite θ, next to θ, and the long one.", "SOH CAH TOA: each ratio is two sides divided."],
    alt: "A right triangle with angle theta at the bottom left. The side across from theta is gold and labelled opposite; the bottom side is green and labelled adjacent; the long side is labelled hypotenuse. SOH CAH TOA is written above.",
    picture: (
      <>
        <Ink d="M40 150 H240 V40 Z" beat={0} />
        <Ink d="M80 150 A40 40 0 0 0 75 131" beat={0} extra={0.4} tone="gold" />
        <Words x={96} y={143} beat={0} extra={0.6} size={16} tone="gold-ink">θ</Words>
        <Ink d="M240 150 V40" beat={1} tone="gold" />
        <Words x={280} y={100} beat={1} extra={0.3} size={15} tone="gold-ink">opposite</Words>
        <Ink d="M40 150 H240" beat={1} extra={0.5} tone="emerald" />
        <Words x={140} y={172} beat={1} extra={0.8} size={15} tone="emerald">adjacent</Words>
        <Words x={112} y={82} beat={1} extra={1} size={15}>hypotenuse</Words>
        <Words x={110} y={30} beat={2} size={20} tone="emerald">SOH CAH TOA</Words>
      </>
    ),
  },

  factoring: {
    title: "Factoring finds the rectangle",
    hook: "Splitting a garden into beds, or undoing a multiplication.",
    beats: ["An x² square, the start of x² + 5x + 6.", "Add 2 strips one way and 3 the other: 5x.", nb("Fill the corner with 6 squares: (x + 2)(x + 3).")],
    alt: "A gold square labelled x squared, two green strips to its right, three green strips below, and six small squares in the corner. The sides are labelled x + 2 and x + 3.",
    picture: (
      <>
        <Part beat={0}><rect x={60} y={30} width={90} height={90} className="pop f-gold strip" /></Part>
        <Words x={105} y={82} beat={0} extra={0.3} size={22}>x²</Words>
        {[150, 170].map((x, i) => <Part key={x} beat={1} extra={0.15 * i}><rect x={x} y={30} width={20} height={90} className="pop f-emerald strip" /></Part>)}
        {[120, 140, 160].map((y, i) => <Part key={y} beat={1} extra={0.4 + 0.15 * i}><rect x={60} y={y} width={90} height={20} className="pop f-emerald strip" /></Part>)}
        {[0, 1, 2, 3, 4, 5].map((k) => <Part key={k} beat={2} extra={0.08 * k}><rect x={150 + (k % 2) * 20} y={120 + Math.floor(k / 2) * 20} width={20} height={20} className="pop f-gold strip" /></Part>)}
        <Words x={125} y={22} beat={2} extra={0.6} size={15}>x + 2</Words>
        <Words x={256} y={100} beat={2} extra={0.8} size={17} tone="emerald">(x + 2)(x + 3)</Words>
      </>
    ),
  },

  sequences: {
    title: "Patterns that add up",
    hook: "Saving the same amount each week, or seats in a stadium's rows.",
    beats: ["3, 7, 11, 15: each bar is taller than the last.", "The gap is always +4.", "So the next one is 19, no guessing needed."],
    alt: "Four green bars of heights 3, 7, 11 and 15, with +4 written between them, and a dashed gold fifth bar labelled 19.",
    picture: (
      <>
        <Ink d="M30 160 H300" beat={0} tone="muted" />
        {[3, 7, 11, 15].map((v, i) => (
          <Part key={v} beat={0} extra={0.2 + 0.2 * i}>
            <rect x={50 + 50 * i} y={160 - v * 8} width={30} height={v * 8} className="pop grow f-emerald strip" />
          </Part>
        ))}
        {[0, 1, 2].map((i) => <Words key={i} x={90 + 50 * i} y={150 - (3 + 4 * i) * 8 - 18} beat={1} extra={0.25 * i} size={15} tone="gold-ink">+4</Words>)}
        <Ink d="M250 160 V8 H280 V160" beat={2} tone="gold" dashed />
        <Words x={265} y={92} beat={2} extra={0.5} size={20} tone="emerald">19</Words>
      </>
    ),
  },

  "sine-waves": {
    title: "Waves go round and round",
    hook: "Sound, light, tides and the alternating current in your walls.",
    beats: ["sin x: a wave that rises, falls and repeats.", "A bigger number in front makes it taller.", "A bigger number inside makes it repeat sooner."],
    alt: "A dark wave crossing a middle line, a taller dashed gold wave over it, and a squeezed green wave that repeats twice as often.",
    picture: (
      <>
        <Ink d="M20 90 H300" beat={0} tone="muted" />
        <Ink d="M30 90 Q62.5 30 95 90 T160 90 T225 90 T290 90" beat={0} extra={0.3} />
        <Ink d="M30 90 Q62.5 -10 95 90 T160 90 T225 90 T290 90" beat={1} tone="gold" dashed />
        <Words x={62} y={24} beat={1} extra={0.5} size={15} tone="gold-ink">taller</Words>
        <Ink d="M30 90 Q46.25 45 62.5 90 T95 90 T127.5 90 T160 90 T192.5 90 T225 90 T257.5 90 T290 90" beat={2} tone="emerald" />
        <Words x={240} y={168} beat={2} extra={0.5} size={15} tone="emerald">repeats sooner</Words>
      </>
    ),
  },

  rational: {
    title: "Dividing by almost nothing",
    hook: "Sharing a pizza among fewer and fewer people, or how lenses focus.",
    beats: [nb("y = 1 ÷ x: divide 1 by x."), "Near x = 0 the answer shoots off.", "x = 0 is a wall the graph never touches."],
    alt: "Axes with two curved branches: one in the top right and one in the bottom left, both bending toward a dashed red vertical wall at x = 0.",
    picture: (
      <>
        <Ink d="M20 90 H300" beat={0} tone="muted" />
        <Ink d="M160 175 V5" beat={0} extra={0.2} tone="muted" />
        <Ink d="M168 8 Q172 84 300 86" beat={1} />
        <Ink d="M152 172 Q148 96 20 94" beat={1} extra={0.4} />
        <Ink d="M160 5 V175" beat={2} tone="wrong" dashed />
        <Words x={232} y={36} beat={2} extra={0.4} size={15} tone="wrong">never touches</Words>
      </>
    ),
  },

  vectors: {
    title: "Arrows you can add",
    hook: "A plane flying in a crosswind, or forces pulling on a bridge.",
    beats: ["A vector is a walk: some across, some up.", "Walk a second arrow from the first one's tip.", "The shortcut from start to end is their sum."],
    alt: "A dark arrow from the origin, a green arrow starting at its tip, and a dashed gold arrow from the start straight to the end, labelled u + v.",
    picture: (
      <>
        <Ink d="M20 150 H300 M60 175 V10" beat={0} tone="muted" />
        <Ink d="M60 150 L190 115 M176 112 L190 115 L179 125" beat={0} extra={0.3} />
        <Words x={130} y={150} beat={0} extra={0.7} size={16}>u</Words>
        <Ink d="M190 115 L140 30 M139 45 L140 30 L152 39" beat={1} tone="emerald" />
        <Words x={182} y={66} beat={1} extra={0.4} size={16} tone="emerald">v</Words>
        <Ink d="M60 150 L140 30" beat={2} tone="gold" dashed />
        <Words x={80} y={80} beat={2} extra={0.4} size={18} tone="gold-ink">u + v</Words>
      </>
    ),
  },

  optimisation: {
    title: "The best is where it's flat",
    hook: "Least material for a box, shortest route, most profit.",
    beats: ["20 m of fence: a long thin pen holds 9 m².", "The same fence as a square holds 25 m².", "On the area graph the best point is flat: slope 0."],
    alt: "A long thin dashed rectangle labelled 9 square metres, a square labelled 25, and a hill-shaped curve with a flat gold line at its top labelled slope 0.",
    picture: (
      <>
        <Ink d="M20 20 H182 V38 H20 Z" beat={0} tone="gold" dashed />
        <Words x={214} y={35} beat={0} extra={0.4} size={16}>9 m²</Words>
        <Ink d="M40 70 H130 V160 H40 Z" beat={1} tone="gold" dashed />
        <Words x={85} y={122} beat={1} extra={0.4} size={20} tone="emerald">25 m²</Words>
        <Ink d="M190 170 Q250 50 310 170" beat={2} />
        <Ink d="M222 110 H278" beat={2} extra={0.5} tone="gold" />
        <Dot x={250} y={110} beat={2} extra={0.6} />
        <Words x={250} y={96} beat={2} extra={0.8} size={15} tone="gold-ink">slope 0</Words>
      </>
    ),
  },

  "related-rates": {
    title: "Linked amounts, linked speeds",
    hook: "A balloon filling up, or a spill spreading across the floor.",
    beats: ["A ripple's radius grows the same each second.", "But each new ring is longer than the one before.", "So its area grows faster and faster."],
    alt: "Concentric green rings around a dot, with the outermost ring drawn in thick gold.",
    picture: (
      <>
        <Dot x={160} y={90} beat={0} tone="ink" r={4} />
        <Ink d={ring(160, 90, 15)} beat={0} extra={0.3} tone="emerald" />
        <Ink d={ring(160, 90, 30)} beat={1} tone="emerald" />
        <Ink d={ring(160, 90, 45)} beat={1} extra={0.4} tone="emerald" />
        <Ink d={ring(160, 90, 60)} beat={2} tone="gold" />
        <Ink d={ring(160, 90, 75)} beat={2} extra={0.4} tone="gold" />
      </>
    ),
  },
  count: {
    title: "Count each one once",
    hook: "Counting snacks, steps, or friends at a party.",
    beats: ["A box with 10 spaces: 5 on top, 5 below.", "Put in apples: 1, 2, 3, 4, 5 fills the top row.", "6, 7: the last number says how many. 7 apples."],
    alt: "A ten frame. Five apples numbered 1 to 5 fill the top row and apples 6 and 7 sit in the bottom row, with 7 written beside it.",
    picture: (
      <>
        <Ink d={gridPath(60, 40, 5, 2, 40)} beat={0} />
        {[0, 1, 2, 3, 4].map((i) => <Obj key={i} x={80 + i * 40} y={61} beat={1} extra={0.2 * i} kind="apple" size={30} n={i + 1} />)}
        {[0, 1].map((i) => <Obj key={i} x={80 + i * 40} y={101} beat={2} extra={0.25 * i} kind="apple" size={30} n={i + 6} />)}
        <Words x={290} y={92} beat={2} extra={0.7} size={30} tone="emerald">7</Words>
      </>
    ),
  },

  "more-less": {
    title: "Line them up to compare",
    hook: "Is there a cookie for everyone?",
    beats: ["5 apples in a row.", "3 pears under them, lined up.", "2 apples have no partner: more apples."],
    alt: "A row of five apples above three pears. Dashed lines pair them up and the two extra apples are labelled 2 more.",
    picture: (
      <>
        {[0, 1, 2, 3, 4].map((i) => <Obj key={i} x={60 + i * 48} y={52} beat={0} extra={0.15 * i} kind="apple" size={34} n={i + 1} />)}
        {[0, 1, 2].map((i) => <Obj key={i} x={60 + i * 48} y={128} beat={1} extra={0.15 * i} kind="pear" size={34} n={i + 1} />)}
        {[0, 1, 2].map((i) => <Ink key={i} d={`M${60 + i * 48} 72 V108`} beat={2} extra={0.1 * i} tone="muted" dashed />)}
        <Words x={228} y={130} beat={2} extra={0.6} size={18} tone="gold-ink">2 more</Words>
      </>
    ),
  },

  "write-1-5": {
    title: "Numbers start at the top",
    hook: "Writing your age on a birthday card.",
    beats: ["Put your finger on the green dot at the top.", "Follow the dots straight down: that is a 1.", "1 star. A number tells you how many."],
    alt: "Handwriting lines with a dotted number 1. A green start dot sits at the top, the 1 is drawn in, and one star with the tag 1 sits beside it.",
    picture: (
      <>
        <Ink d="M30 30 H180 M30 124.5 H180" beat={0} tone="muted" />
        <Ink d="M30 77 H180" beat={0} extra={0.2} tone="muted" dashed />
        <Dot x={30 + 34 * 0.86} y={17 + 38 * 0.86} beat={0} extra={0.5} r={7} />
        <Ink d={digitPath("1", 30, 17, 0.86)} beat={1} />
        <Obj x={250} y={92} beat={2} kind="star" size={56} n={1} />
      </>
    ),
  },

  "write-6-10": {
    title: "10 is a 1 and a 0",
    hook: "Holding up all your fingers: that is 10.",
    beats: ["Write a 1 first.", "Then a 0 right next to it.", "10 things: two rows of 5."],
    alt: "Handwriting lines with the number 10 written in: a 1 then a 0. Beside it, ten balls in two rows of five.",
    picture: (
      <>
        <Ink d="M10 30 H164 M10 124.5 H164" beat={0} tone="muted" />
        <Ink d={digitPath("1", 10, 17, 0.86)} beat={0} extra={0.3} />
        <Ink d={digitPath("0", 76, 17, 0.86)} beat={1} />
        {Array.from({ length: 10 }, (_, i) => <Obj key={i} x={180 + (i % 5) * 29} y={i < 5 ? 70 : 108} beat={2} extra={0.06 * i} kind="ball" size={27} />)}
      </>
    ),
  },

  "add-10": {
    title: "Adding puts groups together",
    hook: "3 marbles in one hand and 4 in the other.",
    beats: ["3 apples and 4 pears.", "Push the two groups together.", nb("Count them all: 3 + 4 = 7.")],
    alt: "Three apples on the left and four pears on the right, with arrows pointing together and 3 + 4 = 7 below.",
    picture: (
      <>
        {[[40, 60], [72, 60], [56, 94]].map(([x, y], i) => <Obj key={i} x={x} y={y} beat={0} extra={0.15 * i} kind="apple" size={30} n={i + 1} />)}
        {[[240, 60], [272, 60], [240, 94], [272, 94]].map(([x, y], i) => <Obj key={i} x={x} y={y} beat={0} extra={0.5 + 0.15 * i} kind="pear" size={30} n={i + 1} />)}
        <Ink d="M100 76 H140 M132 68 L142 76 L132 84" beat={1} tone="muted" />
        <Ink d="M215 76 H175 M183 68 L173 76 L183 84" beat={1} extra={0.2} tone="muted" />
        <Words x={158} y={150} beat={2} size={28} tone="emerald">3 + 4 = 7</Words>
      </>
    ),
  },

  "take-away": {
    title: "Take away, then count what is left",
    hook: "Eating 3 of your 9 cookies.",
    beats: ["9 cookies.", "Eat 3 of them.", nb("6 are left: 9 − 3 = 6.")],
    alt: "Nine cookies in two rows. The last three are crossed out in red, and 9 − 3 = 6 is written below.",
    picture: (
      <>
        {Array.from({ length: 9 }, (_, i) => <Obj key={i} x={60 + (i % 5) * 50} y={i < 5 ? 45 : 95} beat={0} extra={0.08 * i} kind="cookie" size={34} />)}
        {[6, 7, 8].map((i, k) => <Ink key={i} d={`M${60 + (i % 5) * 50 - 14} 81 L${60 + (i % 5) * 50 + 14} 109 M${60 + (i % 5) * 50 + 14} 81 L${60 + (i % 5) * 50 - 14} 109`} beat={1} extra={0.25 * k} tone="wrong" />)}
        <Words x={160} y={160} beat={2} size={28} tone="emerald">9 − 3 = 6</Words>
      </>
    ),
  },

  "place-value": {
    title: "Tens and ones",
    hook: "Bundles of 10 pencils, or 10-dollar bills and loonies.",
    beats: ["A green rod is a ten: 10 cubes stuck together.", "Gold cubes are ones.", nb("3 tens and 4 ones make 34.")],
    alt: "Three tall green rods of ten and four gold single cubes, labelled 34.",
    picture: (
      <>
        {[0, 1, 2].map((i) => <Box key={i} x={50 + i * 28} y={30} w={18} h={120} beat={0} extra={0.25 * i} fill="emerald" />)}
        {[0, 1, 2, 3].map((i) => <Box key={i} x={150 + (i % 2) * 24} y={102 + Math.floor(i / 2) * 24} w={18} h={18} beat={1} extra={0.2 * i} />)}
        <Words x={260} y={90} beat={2} size={38} tone="emerald">34</Words>
        <Words x={260} y={124} beat={2} extra={0.4} size={16}>30 + 4</Words>
      </>
    ),
  },

  "skip-count": {
    title: "Hop by the same amount",
    hook: "Counting nickels, or pairs of socks.",
    beats: ["A number line from 0 to 30.", "Hop 5 at a time: 5, 10, 15.", "Keep hopping: 20, 25, 30."],
    alt: "A number line from 0 to 30 with six green hops of 5.",
    picture: (
      <>
        <Ink d="M20 130 H300" beat={0} />
        {[0, 5, 10, 15, 20, 25, 30].map((v, i) => <Ink key={v} d={`M${30 + v * 8.5} 122 V138`} beat={0} extra={0.05 * i} tone="muted" />)}
        {[0, 10, 20, 30].map((v) => <Words key={v} x={30 + v * 8.5} y={160} beat={0} extra={0.4} size={14}>{v}</Words>)}
        {[0, 5, 10].map((v, i) => <Ink key={v} d={hopArc(30 + v * 8.5, 30 + (v + 5) * 8.5, 120, 34)} beat={1} extra={0.3 * i} tone="emerald" />)}
        {[15, 20, 25].map((v, i) => <Ink key={v} d={hopArc(30 + v * 8.5, 30 + (v + 5) * 8.5, 120, 34)} beat={2} extra={0.3 * i} tone="emerald" />)}
        <Words x={160} y={50} beat={2} extra={1} size={18} tone="emerald">5, 10, 15, 20, 25, 30</Words>
      </>
    ),
  },

  arrays: {
    title: "Rows times columns",
    hook: "Egg cartons, chocolate bars, seats in a cinema.",
    beats: ["One row of 4 chairs.", "Make 3 rows the same.", nb("3 rows of 4: 3 × 4 = 12.")],
    alt: "Three rows of four dots each, gold, green and gold, with 3 × 4 = 12 beside them.",
    picture: (
      <>
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <Dot key={`${r}${c}`} x={50 + c * 40} y={50 + r * 40} beat={r === 0 ? 0 : 1} extra={0.1 * c + (r === 2 ? 0.5 : 0)} tone={r === 1 ? "emerald" : "gold"} r={13} />))}
        <Words x={260} y={100} beat={2} size={24} tone="emerald">3 × 4 = 12</Words>
      </>
    ),
  },

  fractions: {
    title: "Equal parts of a whole",
    hook: "Sharing a pizza or a chocolate bar fairly.",
    beats: ["A bar cut into 4 equal parts.", "Shade 3 of them.", "3 shaded out of 4 parts is 3/4."],
    alt: "A bar cut into four equal parts, three of them shaded gold, labelled 3/4.",
    picture: (
      <>
        <Ink d={gridPath(40, 60, 4, 1, 60)} beat={0} />
        {[0, 1, 2].map((i) => <Box key={i} x={40 + i * 60} y={60} w={60} h={60} beat={1} extra={0.25 * i} />)}
        <Words x={160} y={160} beat={2} size={30} tone="emerald">3/4</Words>
      </>
    ),
  },

  "equal-fractions": {
    title: "Same amount, smaller pieces",
    hook: "Cutting a cake into more slices doesn't change how much cake there is.",
    beats: ["3/4 of a bar is shaded.", "Cut every quarter in half: now there are 8 parts.", nb("The shading is the same: 3/4 = 6/8.")],
    alt: "Two bars of the same length. The top has three of four parts shaded; the bottom has six of eight parts shaded, the same amount. 3/4 = 6/8 is written below.",
    picture: (
      <>
        <Ink d={gridPath(40, 30, 4, 1, 60)} beat={0} />
        {[0, 1, 2].map((i) => <Box key={i} x={40 + i * 60} y={30} w={60} h={40} beat={0} extra={0.4 + 0.15 * i} />)}
        <Ink d={gridPath(40, 95, 8, 1, 30)} beat={1} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} x={40 + i * 30} y={95} w={30} h={40} beat={2} extra={0.1 * i} fill="emerald" />)}
        <Words x={160} y={168} beat={2} extra={0.8} size={20} tone="emerald">3/4 = 6/8</Words>
      </>
    ),
  },

  "area-perimeter": {
    title: "Inside and around",
    hook: "Carpet for a floor, or fence for a garden.",
    beats: ["A rectangle 4 long and 3 wide.", "Area counts the squares inside: 12.", "Perimeter walks around the edge: 14."],
    alt: "A 4 by 3 grid of green squares labelled 12 inside, outlined in thick gold labelled 14 around.",
    picture: (
      <>
        <Ink d={gridPath(60, 30, 4, 3, 36)} beat={0} />
        {Array.from({ length: 12 }, (_, k) => <Box key={k} x={60 + (k % 4) * 36} y={30 + Math.floor(k / 4) * 36} w={36} h={36} beat={1} extra={0.06 * k} fill="emerald" />)}
        <Words x={250} y={80} beat={1} extra={0.9} size={18} tone="emerald">12 inside</Words>
        <Ink d="M60 30 H204 V138 H60 Z" beat={2} tone="gold" />
        <Words x={250} y={120} beat={2} extra={0.6} size={18} tone="gold-ink">14 around</Words>
      </>
    ),
  },

  decimals: {
    title: "Tenths and hundredths",
    hook: "Money: $0.35 is 3 dimes and 5 pennies.",
    beats: ["The whole grid is 1, cut into 100 squares.", "Each column is one tenth: shade 3.", "Each square is one hundredth: 5 more make 0.35."],
    alt: "A ten by ten grid. Three columns are shaded green and five more squares gold, labelled 0.35.",
    picture: (
      <>
        <Ink d={gridPath(40, 20, 10, 10, 14)} beat={0} tone="muted" />
        {[0, 1, 2].map((c) => <Box key={c} x={40 + c * 14} y={20} w={14} h={140} beat={1} extra={0.25 * c} fill="emerald" />)}
        {[0, 1, 2, 3, 4].map((k) => <Box key={k} x={82} y={20 + k * 14} w={14} h={14} beat={2} extra={0.12 * k} />)}
        <Words x={250} y={96} beat={2} extra={0.8} size={30} tone="emerald">0.35</Words>
      </>
    ),
  },

  volume: {
    title: "Layers of cubes",
    hook: "How many boxes fit in a moving truck.",
    beats: ["One layer: 3 cubes long, 2 wide = 6 cubes.", "Stack more layers on top.", "4 layers of 6 = 24 cubes."],
    alt: "Four stacked gold slabs, each one layer of six cubes, labelled 6 × 4 = 24.",
    picture: (
      <>
        {[0, 1, 2, 3].map((z) => (
          <Part key={z} beat={z === 0 ? 0 : 1} extra={z === 0 ? 0 : 0.3 * z}>
            <g className="pop">
              <path d={`M60 ${150 - z * 28} h120 l40 -20 h-120 Z`} className="f-gold" opacity={0.6} />
              <rect x={60} y={150 - z * 28} width={120} height={28} className="f-gold" stroke="var(--gold-ink)" strokeWidth={1.5} />
              <path d={`M180 ${150 - z * 28} l40 -20 v28 l-40 20 Z`} className="f-gold-ink" opacity={0.5} />
            </g>
          </Part>
        ))}
        <Words x={275} y={100} beat={2} size={20} tone="emerald">6 × 4 = 24</Words>
      </>
    ),
  },

  ratios: {
    title: "Keep the mix the same",
    hook: "Recipes, paint colours, and map scales.",
    beats: ["One batch: 2 cups flour, 3 cups milk.", "Make 3 batches the same way.", "2 : 3 becomes 6 : 9. Same taste."],
    alt: "Three rows, each with two gold squares and three green squares, labelled 6 : 9.",
    picture: (
      <>
        {[0, 1, 2].map((r) => (
          <g key={r}>
            {[0, 1].map((i) => <Box key={`a${i}`} x={40 + i * 32} y={30 + r * 44} w={26} h={26} beat={r === 0 ? 0 : 1} extra={0.1 * i + 0.4 * r} />)}
            {[0, 1, 2].map((i) => <Box key={`b${i}`} x={120 + i * 32} y={30 + r * 44} w={26} h={26} beat={r === 0 ? 0 : 1} extra={0.2 + 0.1 * i + 0.4 * r} fill="emerald" />)}
          </g>
        ))}
        <Words x={270} y={95} beat={2} size={26} tone="emerald">6 : 9</Words>
      </>
    ),
  },

  negatives: {
    title: "Numbers below zero",
    hook: "Winter temperatures, and owing money.",
    beats: ["A number line with 0 in the middle.", "It is 3°. Drop 5 degrees, moving left.", nb("You pass 0 and land on −2.")],
    alt: "A number line from −5 to 5. A gold arc goes from 3 leftwards past 0 to −2.",
    picture: (
      <>
        <Ink d="M15 120 H305" beat={0} />
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v, i) => <Ink key={v} d={`M${160 + v * 27} ${v === 0 ? 108 : 113} V${v === 0 ? 132 : 127}`} beat={0} extra={0.04 * i} tone={v === 0 ? "ink" : "muted"} />)}
        {[-4, -2, 0, 2, 4].map((v) => <Words key={v} x={160 + v * 27} y={150} beat={0} extra={0.5} size={14}>{String(v).replace("-", "−")}</Words>)}
        <Dot x={241} y={120} beat={1} tone="gold" />
        <Ink d={hopArc(241, 106, 112, 60)} beat={1} extra={0.3} tone="gold" />
        <Dot x={106} y={120} beat={2} tone="gold" />
        <Words x={106} y={60} beat={2} extra={0.3} size={22} tone="emerald">−2</Words>
      </>
    ),
  },

  integers: {
    title: "Hop right, hop left",
    hook: "Gaining and losing points in a game.",
    beats: ["Start at −3 on the number line.", "Adding 5 means 5 hops to the right.", nb("You land on 2: −3 + 5 = 2.")],
    alt: "A number line. A green dot at −3 with five small green hops to the right ending at 2.",
    picture: (
      <>
        <Ink d="M15 120 H305" beat={0} />
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v, i) => <Ink key={v} d={`M${160 + v * 27} ${v === 0 ? 108 : 113} V${v === 0 ? 132 : 127}`} beat={0} extra={0.04 * i} tone={v === 0 ? "ink" : "muted"} />)}
        {[-4, -2, 0, 2, 4].map((v) => <Words key={v} x={160 + v * 27} y={150} beat={0} extra={0.5} size={14}>{String(v).replace("-", "−")}</Words>)}
        <Dot x={79} y={120} beat={0} extra={0.7} />
        {[0, 1, 2, 3, 4].map((k) => <Ink key={k} d={hopArc(79 + k * 27, 106 + k * 27, 112, 20)} beat={1} extra={0.2 * k} tone="emerald" />)}
        <Dot x={214} y={120} beat={2} tone="gold" />
        <Words x={160} y={50} beat={2} extra={0.3} size={22} tone="emerald">−3 + 5 = 2</Words>
      </>
    ),
  },

  percent: {
    title: "Per cent means out of 100",
    hook: "Sales, phone battery, and test scores.",
    beats: ["A grid of 100 squares.", "Shade 25 of them.", "25 out of 100 is 25%: a quarter."],
    alt: "A ten by ten grid with 25 squares shaded green, labelled 25% = 1/4.",
    picture: (
      <>
        <Ink d={gridPath(40, 20, 10, 10, 14)} beat={0} tone="muted" />
        {[0, 1].map((c) => <Box key={c} x={40 + c * 14} y={20} w={14} h={140} beat={1} extra={0.3 * c} fill="emerald" />)}
        <Box x={68} y={20} w={14} h={70} beat={1} extra={0.7} fill="emerald" />
        <Words x={250} y={90} beat={2} size={32} tone="emerald">25%</Words>
        <Words x={250} y={122} beat={2} extra={0.4} size={18}>= 1/4</Words>
      </>
    ),
  },

  patterns: {
    title: "A pattern has a rule",
    hook: "Tables and chairs at a party, or matchstick puzzles.",
    beats: ["Figure 1 has 3 tiles.", "Each figure adds 2: 5, then 7.", nb("Rule: tiles = 2n + 1.")],
    alt: "Three rows of tiles: 3, 5 and 7 tiles, each with a gold centre tile. The rule 2n + 1 is written beside them.",
    picture: (
      <>
        {[1, 2, 3].map((n) => (
          <g key={n}>
            {Array.from({ length: 2 * n + 1 }, (_, i) => (
              <Box key={i} x={110 - n * 20 + i * 20} y={20 + (n - 1) * 50} w={18} h={18} beat={n === 1 ? 0 : 1} extra={n === 3 ? 0.6 + 0.05 * i : 0.05 * i} fill={i === n ? "gold" : "emerald"} />
            ))}
          </g>
        ))}
        <Words x={262} y={92} beat={2} size={26} tone="emerald">2n + 1</Words>
      </>
    ),
  },

  exponents: {
    title: "Multiply again and again",
    hook: "Folding paper, doubling followers, computer memory.",
    beats: ["One sheet of paper.", "Fold it in half: 2 layers. Again: 4. Again: 8.", nb("2 × 2 × 2 = 2³ = 8.")],
    alt: "Bars getting taller: 1, 2, 4 and 8, labelled 2 cubed = 8.",
    picture: (
      <>
        <Ink d="M30 160 H300" beat={0} tone="muted" />
        <Box x={40} y={150} w={30} h={10} beat={0} extra={0.3} />
        {[2, 4, 8].map((v, i) => <Box key={v} x={90 + i * 50} y={160 - v * 15} w={30} h={v * 15} beat={1} extra={0.4 * i} fill="emerald" />)}
        <Words x={262} y={70} beat={2} size={24} tone="emerald">2³ = 8</Words>
      </>
    ),
  },
} satisfies Record<string, Intro>;

export type IntroId = keyof typeof INTROS;
