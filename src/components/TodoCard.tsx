import { Clock, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';

export interface TodoItem {
  id: string;
  title: string;
  meta: string;
  status: 'todo' | 'audit' | 'pass' | 'reject';
  to?: string;
}

const map: Record<
  TodoItem['status'],
  { tone: string; bg: string; border: string; icon: any; text: string }
> = {
  todo: {
    tone: 'text-[#b45309]',
    bg: 'bg-[#fef3c7]',
    border: 'border-[#fde68a]',
    icon: Clock,
    text: '待填报',
  },
  audit: {
    tone: 'text-[#2563eb]',
    bg: 'bg-[#dbeafe]',
    border: 'border-[#bfdbfe]',
    icon: Loader2,
    text: '审核中',
  },
  pass: {
    tone: 'text-[#047857]',
    bg: 'bg-[#d1fae5]',
    border: 'border-[#a7f3d0]',
    icon: CheckCircle2,
    text: '已通过',
  },
  reject: {
    tone: 'text-[#b91c1c]',
    bg: 'bg-[#fee2e2]',
    border: 'border-[#fecaca]',
    icon: AlertCircle,
    text: '驳回',
  },
};

interface Props {
  items: TodoItem[];
  onTap?: (item: TodoItem) => void;
}

export default function TodoCard({ items, onTap }: Props) {
  return (
    <div className="space-y-3">
      {items.map((it) => {
        const m = map[it.status];
        const Icon = m.icon;
        const content = (
          <>
            <div className={`w-9 h-9 rounded-lg ${m.bg} ${m.tone} flex items-center justify-center shrink-0`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] text-ink font-medium">{it.title}</div>
              <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{it.meta}</div>
            </div>
            <div className={`chip ${m.bg} ${m.tone}`}>{m.text}</div>
          </>
        );
        if (onTap) {
          return (
            <button
              key={it.id}
              onClick={() => onTap(it)}
              className="w-full card p-3.5 flex items-start gap-3 text-left active:scale-[0.99] transition"
            >
              {content}
            </button>
          );
        }
        return (
          <div key={it.id} className="card p-3.5 flex items-start gap-3">
            {content}
          </div>
        );
      })}
    </div>
  );
}