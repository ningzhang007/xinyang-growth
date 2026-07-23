export interface LinePoint {
  label: string;
  value: number;
}

interface Props {
  data: LinePoint[];
  height?: number;
  color?: string;
}

export default function LineChart({ data, height = 140, color = '#1F6FEB' }: Props) {
  const w = 320;
  const h = height;
  const padding = { l: 28, r: 14, t: 14, b: 22 };
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = Math.max(max - min, 1);
  const stepX = (w - padding.l - padding.r) / Math.max(data.length - 1, 1);
  const points = data.map((d, i) => {
    const x = padding.l + i * stepX;
    const y = h - padding.b - ((d.value - min) / range) * (h - padding.t - padding.b);
    return { x, y, ...d };
  });
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const area = `${path} L ${points[points.length - 1].x} ${h - padding.b} L ${points[0].x} ${h - padding.b} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      <defs>
        <linearGradient id="lc-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => {
        const y = padding.t + ((h - padding.t - padding.b) / 3) * i;
        return <line key={i} x1={padding.l} y1={y} x2={w - padding.r} y2={y} stroke="#EEF1F6" strokeWidth={1} />;
      })}
      <path d={area} fill="url(#lc-grad)" />
      <path d={path} fill="none" stroke={color} strokeWidth={2.2} />
      {points.map((p) => (
        <circle key={p.label} cx={p.x} cy={p.y} r={3.2} fill="#fff" stroke={color} strokeWidth={2} />
      ))}
      {points.map((p) => (
        <text
          key={`l-${p.label}`}
          x={p.x}
          y={h - 6}
          textAnchor="middle"
          fontSize={10}
          fill="#64748B"
        >
          {p.label}
        </text>
      ))}
    </svg>
  );
}