import { ArrowUpRight, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatusBar from './StatusBar';

interface Props {
  avatar: string;
  name: string;
  desc: string;
  score: number;
  delta: number;
  rankText: string;
  bgClass: string;
}

export default function GrowthHeader({
  avatar,
  name,
  desc,
  score,
  delta,
  rankText,
  bgClass,
}: Props) {
  const navigate = useNavigate();
  return (
    <div className={`${bgClass} text-white relative`}>
      <StatusBar />
      <div className="px-5 pt-1 pb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/25 flex items-center justify-center text-xl">
              <span aria-hidden>{avatar}</span>
            </div>
            <div>
              <div className="text-[16px] font-semibold leading-tight">{name}</div>
              <div className="text-[11.5px] text-white/85 mt-0.5">{desc}</div>
            </div>
          </div>
          <button
            onClick={() => navigate('/notifications')}
            aria-label="通知"
            className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center relative active:scale-95"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#ef4444] pulse-dot" />
          </button>
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <div className="text-[12px] text-white/85">本学期成长指数</div>
            <div className="flex items-end gap-2 mt-1">
              <div className="text-[40px] font-bold leading-none tracking-tight">{score}</div>
              <div className="text-[13px] pb-1.5 text-white/90">分</div>
            </div>
          </div>
          <div className="text-right pb-1">
            <div className="chip bg-white/20 text-white">
              <ArrowUpRight className="w-3 h-3" /> 较上学年 +{delta}
            </div>
            <div className="text-[11px] text-white/85 mt-1.5">{rankText}</div>
          </div>
        </div>
      </div>
    </div>
  );
}