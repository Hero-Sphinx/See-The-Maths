"use client";

import { Coordinates, Line, Mafs, MovablePoint, Plot, Point } from "mafs";
import "mafs/core.css";
import type { Fn } from "@/lib/calculus";
import { clamp, tangentAt } from "@/lib/calculus";

export const X_MIN = -2;
export const X_MAX = 2;

interface Props {
  f: Fn;
  x: number;
  onX: (x: number) => void;
  /** Distance to the second point of the secant line. Omit to hide the secant. */
  h?: number;
  showTangent?: boolean;
  height?: number;
}

export function CurveGraph({ f, x, onX, h, showTangent, height = 320 }: Props) {
  const p: [number, number] = [x, f(x)];
  const tangent = tangentAt(f, x);
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-2.6, 2.6], y: [-1, 4.6] }} preserveAspectRatio={false} height={height} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        <Plot.OfX y={f} color="var(--ink)" weight={3} />
        {h !== undefined && (
          <>
            <Line.ThroughPoints point1={p} point2={[x + h, f(x + h)]} color="var(--gold)" weight={3} />
            <Point x={x + h} y={f(x + h)} color="var(--gold)" />
          </>
        )}
        {showTangent && <Line.PointSlope point={p} slope={tangent.slope} color="var(--tangent)" weight={3} />}
        <MovablePoint
          point={p}
          color="var(--emerald)"
          constrain={([px]) => {
            const cx = clamp(px, X_MIN, X_MAX);
            return [cx, f(cx)];
          }}
          onMove={([px]) => onX(clamp(px, X_MIN, X_MAX))}
        />
      </Mafs>
    </div>
  );
}
