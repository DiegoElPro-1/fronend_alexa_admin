export default function LineChart({ data, color = "#2d7a4f", label = "kg" }) {
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = max - min || 1;
  const w = 400;
  const h = 120;
  const pad = { top: 10, right: 10, bottom: 24, left: 28 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  const points = data.map((d, i) => ({
    x: pad.left + (i / (data.length - 1)) * chartW,
    y: pad.top + chartH - ((d.value - min) / range) * chartH,
    d,
  }));

  const pathD =
    "M " +
    points.map((p) => `${p.x},${p.y}`).join(" L ");

  const areaD =
    pathD +
    ` L ${points[points.length - 1].x},${pad.top + chartH} L ${points[0].x},${pad.top + chartH} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: "100%", height: "auto", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((f, i) => (
        <line
          key={i}
          x1={pad.left}
          x2={pad.left + chartW}
          y1={pad.top + chartH * (1 - f)}
          y2={pad.top + chartH * (1 - f)}
          stroke="var(--gray-200)"
          strokeWidth="1"
        />
      ))}
      {/* Area */}
      <path d={areaD} fill="url(#lineGrad)" />
      {/* Line */}
      <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {/* Dots */}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="4"
          fill="white"
          stroke={color}
          strokeWidth="2"
        />
      ))}
      {/* X Labels */}
      {points.map((p, i) => (
        <text
          key={i}
          x={p.x}
          y={h - 4}
          textAnchor="middle"
          fontSize="9"
          fill="var(--gray-400)"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {p.d.label}
        </text>
      ))}
    </svg>
  );
}