import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  height?: 'half' | 'auto' | 'full';
}

export default function Sheet({ open, onClose, title, children, height = 'half' }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const heightCls =
    height === 'full' ? 'h-[92%]' : height === 'half' ? 'h-[78%]' : 'h-auto max-h-[80%]';

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={`relative bg-white w-full max-w-[420px] ${heightCls} rounded-t-3xl flex flex-col overflow-hidden`}
        style={{ animation: 'riseIn 0.25s ease-out' }}
      >
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-[#eef1f6]">
          <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#f3f6fb] text-[#475569] flex items-center justify-center active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-none">{children}</div>
      </div>
    </div>
  );
}