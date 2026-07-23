import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface EntryItem {
  icon: string;
  label: string;
  to: string;
  badge?: number;
  badgeTone?: 'red' | 'amber' | 'green';
}

interface Props {
  items: EntryItem[];
}

const ICON_MAP = Icons as unknown as Record<string, LucideIcon>;

const toneClass: Record<NonNullable<EntryItem['badgeTone']>, string> = {
  red: 'bg-danger',
  amber: 'bg-warning',
  green: 'bg-success',
};

export default function EntryGrid({ items }: Props) {
  return (
    <div className="grid-4">
      {items.map((it) => {
        const Icon = ICON_MAP[it.icon] ?? Icons.Circle;
        return (
          <Link to={it.to} key={it.label} className="entry-card relative">
            <div className="w-9 h-9 rounded-xl bg-[#eaf1ff] text-[#3b6fd9] flex items-center justify-center">
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </div>
            <div className="text-[12px] text-ink">{it.label}</div>
            {it.badge && it.badge > 0 && (
              <div
                className={`absolute top-1.5 right-2 min-w-[16px] h-[16px] px-1 rounded-full text-white text-[10px] font-semibold flex items-center justify-center ${toneClass[it.badgeTone ?? 'red']}`}
              >
                {it.badge}
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}