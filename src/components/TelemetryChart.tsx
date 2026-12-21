import React from 'react';
import { TelemetryPoint } from '../types/sentinel';

interface TelemetryChartProps {
  data: TelemetryPoint[];
}

export const TelemetryChart: React.FC<TelemetryChartProps> = ({ data }) => {
  const width = 680;
  const height = 220;
  const padX = 36;
  const padY = 24;

  const maxThroughput = Math.max(...data.map((d) => d.throughputMbps), 300);
  const minThroughput = 0;

  const points = data.map((d, i) => {
    const x =
      padX + (i / Math.max(data.length - 1, 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((d.throughputMbps - minThroughput) / (maxThroughput - minThroughput)) *
        (height - padY * 2);
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    height - padY
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`;

  const gridTicks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full overflow-hidden">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-56 select-none"
        role="img"
        aria-label="Network throughput telemetry chart"
      >
        <defs>
          <linearGradient id="sentinelArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A36A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#16A36A" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {gridTicks.map((ratio) => {
          const y = height - padY - ratio * (height - padY * 2);
          const label = Math.round(ratio * maxThroughput);
          return (
            <g key={ratio}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#1E332B"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <text
                x={padX - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-[#6E857B] text-[10px] font-mono"
              >
                {label}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#sentinelArea)" />
        <path
          d={linePath}
          fill="none"
          stroke="#16A36A"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((p, idx) => (
          <g key={`${p.time}-${idx}`}>
            <circle
              cx={p.x}
              cy={p.y}
              r={idx === points.length - 1 ? 4 : 2.5}
              className="fill-[#A3E6C1] stroke-[#121E19]"
              strokeWidth="1.5"
            />
            {idx % 2 === 0 && (
              <text
                x={p.x}
                y={height - 6}
                textAnchor="middle"
                className="fill-[#6E857B] text-[10px] font-mono"
              >
                {p.time}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};
