import { ReactNode } from 'react';

interface Item {
  label: string;
  value: number;
  delta?: number;
  suffix?: string;
  color?: string;
}

interface Props {
  items: Item[];
  rightExtra?: ReactNode;
}

export default function BarList({ items, rightExtra }: Props) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="card p-4">
      {items.map((it, i) => (
        <div key={it.label} className={i > 0 ? 'mt-3 pt-3 border-t border-[#eef1f6]' : ''}>
          <div className="flex items-center justify-between text-[12.5px]">
            <div className="text-ink">{it.label}</div>
            <div className="flex items-center gap-2">
              <span className="text-ink font-semibold">
                {it.value.toFixed(2)}
                {it.suffix ?? ''}
              </span>
              {typeof it.delta === 'number' && (
                <span
                  className={`chip ${
                    it.delta >= 0 ? 'bg-[#d1fae5] text-[#047857]' : 'bg-[#fee2e2] text-[#b91c1c]'
                  }`}
                >
                  {it.delta >= 0 ? '↑' : '↓'} +{Math.abs(it.delta).toFixed(2)}
                </span>
              )}
            </div>
          </div>
          <div className="bar-track mt-2">
            <div
              className={`h-full rounded-full ${it.color ?? 'bg-[#3b6fd9]'}`}
              style={{ width: `${(it.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
      {rightExtra && <div className="mt-4">{rightExtra}</div>}
    </div>
  );
}