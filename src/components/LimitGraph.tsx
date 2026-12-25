"use client";

import { Coordinates, Line, Mafs, MovablePoint, Plot, Point } from "mafs";
import "mafs/core.css";
import type { Fn } from "@/lib/calculus";
import { clamp } from "@/lib/calculus";

export const LIMIT_X_MIN = 0;
export const LIMIT_X_MAX = 2;

/** Open circle: the curve comes right up to this point but has no value there. */
function Hole({ x, y }: { x: number; y: number }) {
  // Mafs sets style.fill from `color`, so the white fill and the ring must go in `style` to win.
  return (
    <Point
      x={x}
      y={y}
      color="var(--ink)"
      svgCircleProps={{ r: 7, style: { fill: "#ffffff", stroke: "var(--ink)", strokeWidth: 3 } }}
    />
  );
}

interface Props {
  /** "hole": the line y = x + 1 with a hole at (1, 2). "jump": a step up at x = 1. */
  kind: "hole" | "jump";
  f: Fn;
  /** Where the learner is. Omit to hide the moving point. */
  x?: number;
  onX?: (x: number) => void;
}

export function LimitGraph({ kind, f, x, onX }: Props) {
  const y = x === undefined ? NaN : f(x);
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-0.4, 2.4], y: [-0.4, 4.4] }} preserveAspectRatio={false} height={320} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        {kind === "hole" ? (
          <>
            <Plot.OfX y={(t) => t + 1} color="var(--ink)" weight={3} />
            <Hole x={1} y={2} />
          </>
        ) : (
          <>
            <Plot.OfX y={(t) => t + 1} domain={[-0.4, 1]} color="var(--ink)" weight={3} />
            <Plot.OfX y={(t) => t + 2} domain={[1, 2.4]} color="var(--ink)" weight={3} />
            <Hole x={1} y={2} />
            <Point x={1} y={3} color="var(--ink)" />
          </>
        )}
        {x !== undefined && Number.isFinite(y) && (
          <>
            <Line.Segment point1={[x, 0]} point2={[x, y]} color="var(--gold)" style="dashed" weight={2} />
            <Point x={x} y={y} color="var(--gold)" />
          </>
        )}
        {x !== undefined && onX && (
          <MovablePoint
            point={[x, 0]}
            color="var(--emerald)"
            constrain={([px]) => [clamp(px, LIMIT_X_MIN, LIMIT_X_MAX), 0]}
            onMove={([px]) => onX(clamp(px, LIMIT_X_MIN, LIMIT_X_MAX))}
          />
        )}
      </Mafs>
    </div>
  );
}
