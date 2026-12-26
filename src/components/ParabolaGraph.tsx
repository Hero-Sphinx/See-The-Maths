"use client";

import { Coordinates, Mafs, Plot, Point } from "mafs";
import "mafs/core.css";
import type { Parabola } from "@/lib/transform";
import { parabolaAt } from "@/lib/transform";

interface Props {
  p: Parabola;
  /** A dashed gold U to match. */
  target?: Parabola;
  /** Show the plain y = x² in grey, to compare against. */
  showBase?: boolean;
}

/** The learner's parabola, its turning point, and optionally y = x² and a target. Picture only. */
export function ParabolaGraph({ p, target, showBase }: Props) {
  return (
    <div className="graph" aria-hidden="true">
      <Mafs viewBox={{ x: [-5, 5], y: [-4, 6] }} preserveAspectRatio={false} height={300} pan={false} zoom={false}>
        <Coordinates.Cartesian subdivisions={false} />
        {showBase && <Plot.OfX y={(x) => x * x} color="#9bb8ad" weight={3} style="dashed" />}
        {target && <Plot.OfX y={(x) => parabolaAt(target, x)} color="var(--gold)" weight={4} style="dashed" />}
        <Plot.OfX y={(x) => parabolaAt(p, x)} color="var(--ink)" weight={3} />
        <Point x={p.h} y={p.k} color="var(--emerald)" />
      </Mafs>
    </div>
  );
}
