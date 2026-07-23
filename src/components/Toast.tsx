import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  type: ToastType;
  text: string;
}

let externalPush: ((t: Omit<ToastItem, 'id'>) => void) | null = null;

export const toast = {
  success: (text: string) => externalPush?.({ type: 'success', text }),
  error: (text: string) => externalPush?.({ type: 'error', text }),
  info: (text: string) => externalPush?.({ type: 'info', text }),
};

export default function ToastHost() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    externalPush = (t) => {
      const id = Date.now() + Math.random();
      setItems((arr) => [...arr, { ...t, id }]);
      setTimeout(() => {
        setItems((arr) => arr.filter((x) => x.id !== id));
      }, 2400);
    };
    return () => {
      externalPush = null;
    };
  }, []);

  return (
    <div className="fixed top-12 left-0 right-0 z-[100] flex flex-col items-center gap-2 pointer-events-none">
      {items.map((t) => {
        const Icon =
          t.type === 'success' ? CheckCircle2 : t.type === 'error' ? AlertCircle : Info;
        const tone =
          t.type === 'success'
            ? 'bg-[#10b981]'
            : t.type === 'error'
            ? 'bg-[#ef4444]'
            : 'bg-[#3b6fd9]';
        return (
          <div
            key={t.id}
            className={`${tone} text-white px-3.5 py-2.5 rounded-xl shadow-card flex items-center gap-2 max-w-[360px] pointer-events-auto`}
            style={{ animation: 'riseIn 0.3s ease-out' }}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <div className="text-[13px] leading-snug">{t.text}</div>
          </div>
        );
      })}
    </div>
  );
}