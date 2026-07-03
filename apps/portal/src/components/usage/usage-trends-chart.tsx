"use client";

import type { UsageTrendPoint } from "@/lib/domains/usage";
import { cn } from "@/lib/utils";

type UsageTrendsChartProps = {
  data: UsageTrendPoint[];
  className?: string;
};

export function UsageTrendsChart({ data, className }: UsageTrendsChartProps) {
  if (data.length === 0) {
    return (
      <div className={cn("panel-inset flex h-36 items-center justify-center border-dashed", className)}>
        <p className="text-[12px] text-dim">No trend data for this period</p>
      </div>
    );
  }

  const width = 640;
  const height = 144;
  const padding = { top: 12, right: 8, bottom: 24, left: 8 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const maxCost = Math.max(...data.map((d) => d.cost), 1);
  const points = data.map((d, i) => {
    const x = padding.left + (i / Math.max(data.length - 1, 1)) * innerW;
    const y = padding.top + innerH - (d.cost / maxCost) * innerH;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1]?.x ?? 0} ${padding.top + innerH} L ${points[0]?.x ?? 0} ${padding.top + innerH} Z`;

  return (
    <div className={cn("space-y-2", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-36 w-full text-primary"
        role="img"
        aria-label="Usage cost trend chart"
      >
        <defs>
          <linearGradient id="usageTrendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#usageTrendFill)" />
        <path d={linePath} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        {points.map((p) => (
          <circle key={p.label} cx={p.x} cy={p.y} r="3" fill="currentColor" />
        ))}
        {points.map((p) => (
          <text
            key={`label-${p.label}`}
            x={p.x}
            y={height - 4}
            textAnchor="middle"
            className="fill-dim text-[10px]"
          >
            {p.label}
          </text>
        ))}
      </svg>
      <div className="flex justify-between text-[11px] text-dim">
        <span>Low ${Math.min(...data.map((d) => d.cost)).toFixed(1)}</span>
        <span>Peak ${maxCost.toFixed(1)}</span>
      </div>
    </div>
  );
}
