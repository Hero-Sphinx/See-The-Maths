"use client";

import { Coordinates, Line, Mafs, Plot, Point } from "mafs";
import "mafs/core.css";
import { lineAt } from "@/lib/lines";

interface Props {
  m: number;
  b: number;
  /** A dashed gold line to match. */
  target?: { m: number; b: number };
  /** Draw the "1 step right, m steps up" triangle from the y-intercept. */
  showRise?: boolean;
}

/** The learner's line y = mx + b, its y-intercept, and optionally a target line. Picture only. */
export function LineGraph({ m, b, target, showRise }: Props) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-5, 5], y: [-5, 5] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        {target && (
          <Plot.OfX y={(x) => lineAt(target.m, target.b, x)} color="var(--gold)" weight={4} style="dashed" />
        )}
        <Plot.OfX y={(x) => lineAt(m, b, x)} color="var(--ink)" weight={3} />
        {showRise && (
          <>
            <Line.Segment point1={[0, b]} point2={[1, b]} color="var(--gold-ink)" weight={3} />
            <Line.Segment point1={[1, b]} point2={[1, b + m]} color="var(--gold-ink)" weight={3} />
          </>
        )}
        <Point x={0} y={b} color="var(--emerald)" />
      </Mafs>
    </div>
  );
}
