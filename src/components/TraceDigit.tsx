"use client";

import { useRef, useState, type PointerEvent } from "react";
import { GLYPH_H, GLYPH_W, glyphStrokes, newTrace, strokePath, traceAt, traceProgress, traceSegment, type Point, type Trace } from "@/lib/tracing";
import { Thing, type ThingKind } from "./Things";

/*
 * A handwriting pad: trace a big dotted number with a finger, mouse or pen. The green dot shows
 * where to start and its number shows the stroke order; the part already traced turns green.
 * "Show me how" plays the number being written. "I wrote it on paper" is the no-drag way through.
 */

const TOP = 15;
const MID = 70;
const BASE = 125;

export function TraceDigit({ text, kind, onDone }: { text: string; kind: ThingKind; onDone: () => void }) {
  const strokes = glyphStrokes(text);
  const W = GLYPH_W * text.length;
  const [trace, setTraceState] = useState<Trace>(() => newTrace(text));
  // Pointer events can arrive faster than React renders, so the live trace is kept in a ref too.
  const live = useRef<Trace>(trace);
  const setTrace = (t: Trace) => {
    live.current = t;
    setTraceState(t);
  };
  const [ink, setInk] = useState<Point[][]>([]);
  const [demo, setDemo] = useState(0);
  const [onPaper, setOnPaper] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const last = useRef<Point | null>(null);
  const reported = useRef(false);

  const finish = (t: Trace) => {
    if (t.done && !reported.current) {
      reported.current = true;
      onDone();
    }
  };

  const toGlyph = (e: PointerEvent<SVGSVGElement>): Point | null => {
    const el = svg.current;
    const m = el?.getScreenCTM();
    if (!el || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const down = (e: PointerEvent<SVGSVGElement>) => {
    const p = toGlyph(e);
    if (!p || live.current.done) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    last.current = p;
    setInk((s) => [...s.slice(-12), [p]]);
    const t = traceAt(live.current, p);
    setTrace(t);
    finish(t);
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const a = last.current;
    const p = toGlyph(e);
    if (!a || !p || live.current.done) return;
    last.current = p;
    setInk((s) => (s.length ? [...s.slice(0, -1), [...s[s.length - 1], p].slice(-400)] : [[p]]));
    const t = traceSegment(live.current, a, p);
    setTrace(t);
    finish(t);
  };
  const up = () => {
    last.current = null;
  };

  const clear = () => {
    setTrace(newTrace(text));
    setInk([]);
    reported.current = false;
  };
  const paper = () => {
    setOnPaper(true);
    if (!reported.current) {
      reported.current = true;
      onDone();
    }
  };

  const pct = Math.round(traceProgress(trace) * 100);
  const done = trace.done || onPaper;
  const startStroke = trace.done ? null : trace.checkpoints[trace.current];
  const n = Number(text);

  return (
    <div className="trace">
      <svg
        ref={svg}
        className="trace-pad"
        viewBox={`-6 0 ${W + 12} ${GLYPH_H}`}
        style={{ maxWidth: `${Math.min(2, text.length) * 190}px` }}
        role="img"
        aria-label={`Trace the number ${text} with your finger. ${done ? "Done." : `${pct}% traced.`}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {/* Handwriting lines: top, dashed middle, baseline. */}
        <line x1={-6} x2={W + 6} y1={TOP} y2={TOP} className="trace-line" />
        <line x1={-6} x2={W + 6} y1={MID} y2={MID} className="trace-line mid" />
        <line x1={-6} x2={W + 6} y1={BASE} y2={BASE} className="trace-line base" />

        {/* The dotted number to follow. */}
        {strokes.map((s, i) => <path key={`g${i}`} d={strokePath(s)} className="trace-guide" />)}

        {/* What has been traced so far, in order. */}
        {trace.checkpoints.map((cps, i) =>
          trace.reached[i] > 1 ? <path key={`r${i}`} d={strokePath(cps.slice(0, trace.reached[i]))} className="trace-done" /> : null,
        )}

        {/* The learner's own line. */}
        {ink.map((line, i) => (line.length > 1 ? <path key={`i${i}`} d={strokePath(line)} className="trace-ink" /> : null))}

        {/* "Show me how": each stroke draws itself in turn. */}
        {demo > 0 &&
          strokes.map((s, i) => (
            <path key={`d${demo}-${i}`} d={strokePath(s)} pathLength={1} className="trace-demo" style={{ animationDelay: `${i * 1.3}s` }} />
          ))}

        {/* Where to start the next stroke, with its number in the stroke order. */}
        {startStroke && (
          <g className="trace-start">
            <circle cx={startStroke[0].x} cy={startStroke[0].y} r={7.5} />
            <text x={startStroke[0].x} y={startStroke[0].y + 3.6} textAnchor="middle">{trace.current + 1}</text>
          </g>
        )}
      </svg>

      <p className="readout" aria-live="polite">
        {done ? <>You wrote <strong>{text}</strong>!</> : <>Start at the green dot <strong>{trace.current + 1}</strong>. Traced: <strong>{pct}%</strong></>}
      </p>

      {done && Number.isFinite(n) && n > 0 && (
        <svg className="pic small trace-things" viewBox={`0 0 ${Math.min(n, 5) * 46 + 10} ${Math.ceil(n / 5) * 46 + 6}`} aria-hidden="true">
          {Array.from({ length: n }, (_, i) => (
            <Thing key={i} kind={kind} x={28 + (i % 5) * 46} y={26 + Math.floor(i / 5) * 46} size={36} n={i + 1} className="pop-in" />
          ))}
        </svg>
      )}

      <div className="choice-row">
        <button type="button" className="secondary" onClick={() => setDemo((d) => d + 1)}>Show me how</button>
        <button type="button" className="secondary" onClick={clear}>Clear</button>
        {!done && <button type="button" className="secondary" onClick={paper}>I wrote it on paper</button>}
      </div>
    </div>
  );
}
