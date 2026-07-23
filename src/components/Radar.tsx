interface Props {
  data: { label: string; score: number }[];
  size?: number;
  ring?: number;
  color?: string;
}

export default function Radar({
  data,
  size = 260,
  ring = 5,
  color = '#3b6fd9',
}: Props) {
  const cx = size / 2;
  const cy = size / 2 + 8;
  const radius = size / 2 - 38;
  const count = data.length;
  const angle = (i: number) => (Math.PI * 2 * i) / count - Math.PI / 2;
  const point = (i: number, r: number) => ({
    x: cx + r * Math.cos(angle(i)),
    y: cy + r * Math.sin(angle(i)),
  });

  const polygon = data
    .map((d, i) => {
      const r = (d.score / 100) * radius;
      const p = point(i, r);
      return `${p.x},${p.y}`;
    })
    .join(' ');

  // 给 fill 加 0.18 透明度
  const fillWithAlpha = `${color}2e`;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block mx-auto">
      {[...Array(ring)].map((_, k) => {
        const r = ((k + 1) / ring) * radius;
        const pts = [...Array(count)]
          .map((_, i) => {
            const p = point(i, r);
            return `${p.x},${p.y}`;
          })
          .join(' ');
        return (
          <polygon
            key={k}
            points={pts}
            fill="none"
            stroke="#E6ECF6"
            strokeWidth={1}
            strokeDasharray="2 3"
          />
        );
      })}
      {[...Array(count)].map((_, i) => {
        const p = point(i, radius);
        return (
          <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#E6ECF6" strokeWidth={1} />
        );
      })}
      <polygon
        points={polygon}
        fill={fillWithAlpha}
        stroke={color}
        strokeWidth={2}
      />
      {data.map((d, i) => {
        const r = (d.score / 100) * radius;
        const p = point(i, r);
        return <circle key={d.label} cx={p.x} cy={p.y} r={3} fill={color} />;
      })}
      {data.map((d, i) => {
        const lp = point(i, radius + 22);
        return (
          <text
            key={`l-${d.label}`}
            x={lp.x}
            y={lp.y}
            textAnchor="middle"
            fontSize={12}
            fill="#0F172A"
            className="font-medium"
          >
            {d.label}
            <tspan x={lp.x} dy={14} fill={color} fontWeight={700} fontSize={13}>
              {d.score}
            </tspan>
          </text>
        );
      })}
    </svg>
  );
}