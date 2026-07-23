import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
  title?: string;
  showBack?: boolean;
}

export default function TopBar({ title, showBack }: Props) {
  const navigate = useNavigate();
  return (
    <div className="safe-top px-5 pb-2 pt-2 flex items-center justify-between bg-bg/80 backdrop-blur sticky top-0 z-20">
      <div className="flex items-center gap-2">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-white shadow-soft flex items-center justify-center active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 text-ink" />
          </button>
        )}
        {title && <div className="text-[16px] font-semibold text-ink">{title}</div>}
      </div>
      <div className="text-[12px] text-muted">信职成长数据 · v0.1</div>
    </div>
  );
}