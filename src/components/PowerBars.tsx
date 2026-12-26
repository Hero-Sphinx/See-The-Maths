/** One bar per step of repeated multiplying (1, 2, 4, 8, …), scaled to the tallest. Picture only. */
export function PowerBars({ values, highlight }: { values: number[]; highlight?: number }) {
  const W = 340;
  const H = 170;
  const slots = Math.max(values.length, 5);
  const gap = W / slots;
  const tallest = Math.max(...values, 1);
  return (
    <svg className="bars" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <line x1={0} y1={H - 22} x2={W} y2={H - 22} className="bars-base" />
      {values.map((v, i) => {
        const h = Math.max(4, (v / tallest) * (H - 52));
        const x = i * gap + gap * 0.18;
        return (
          <g key={i} className="bar">
            <rect x={x} y={H - 22 - h} width={gap * 0.64} height={h} rx={4} className={i === highlight ? "bar-now" : "bar-fill"} />
            <text x={x + gap * 0.32} y={H - 5} textAnchor="middle" className="bar-label">{v}</text>
          </g>
        );
      })}
    </svg>
  );
}
