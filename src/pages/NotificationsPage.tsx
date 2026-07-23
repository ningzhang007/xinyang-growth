import { useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import { Bell, CheckCheck } from 'lucide-react';
import { toast } from '@/components/Toast';

interface Notice {
  id: string;
  title: string;
  meta: string;
  type: '考核' | '审核' | '系统' | '奖励';
  read: boolean;
  time: string;
}

const initial: Notice[] = [
  {
    id: 'n1',
    title: '2025-2026 秋综合素质考核',
    meta: '含 5 项指标 · 截止 11-30',
    type: '考核',
    read: false,
    time: '5 分钟前',
  },
  {
    id: 'n2',
    title: '志愿服务"已驳回,请修改后重提',
    meta: '辅导员反馈:缺活动佐证照片',
    type: '审核',
    read: false,
    time: '2 小时前',
  },
  {
    id: 'n3',
    title: '阿里设计中心挂职 +15 分',
    meta: '人事处终审通过,已计入本学期业绩',
    type: '奖励',
    read: true,
    time: '昨天 18:20',
  },
  {
    id: 'n4',
    title: '系统将于本周日 02:00-04:00 维护',
    meta: '维护期间填报入口短暂不可用,请提前安排',
    type: '系统',
    read: true,
    time: '2 天前',
  },
];

const typeStyle = {
  考核: 'bg-[#fef3c7] text-[#b45309]',
  审核: 'bg-[#fee2e2] text-[#b91c1c]',
  系统: 'bg-[#eaf1ff] text-[#3b6fd9]',
  奖励: 'bg-[#d1fae5] text-[#047857]',
};

export default function NotificationsPage() {
  const [list, setList] = useState(initial);
  const unread = list.filter((n) => !n.read).length;

  const markAll = () => {
    setList((arr) => arr.map((n) => ({ ...n, read: true })));
    toast.success('已全部标记为已读');
  };

  const tap = (id: string) => {
    setList((arr) => arr.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <PhoneShell title="消息通知" showBack>
      <div className="px-4 mt-2 flex items-center justify-between">
        <div className="text-[11.5px] text-[#94a3b8]">共 {list.length} 条 · {unread} 条未读</div>
        <button
          onClick={markAll}
          disabled={unread === 0}
          className="text-[12px] text-[#3b6fd9] flex items-center gap-1 disabled:opacity-40"
        >
          <CheckCheck className="w-3.5 h-3.5" /> 全部已读
        </button>
      </div>

      <Section title="通知列表">
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          {list.length === 0 && (
            <div className="px-4 py-10 text-center text-[#94a3b8] text-[12px]">暂无通知</div>
          )}
          {list.map((n) => (
            <button
              key={n.id}
              onClick={() => tap(n.id)}
              className="w-full flex items-start gap-3 px-4 py-3.5 text-left active:bg-[#f5f7fb]"
            >
              <div className={`w-9 h-9 rounded-lg ${typeStyle[n.type]} flex items-center justify-center shrink-0`}>
                <Bell className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-[13.5px] ${n.read ? 'text-[#475569]' : 'text-ink font-medium'}`}>
                    {n.title}
                  </span>
                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] shrink-0" />}
                </div>
                <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{n.meta}</div>
                <div className="text-[11px] text-[#94a3b8] mt-1">{n.time} · {n.type}</div>
              </div>
            </button>
          ))}
        </div>
      </Section>
    </PhoneShell>
  );
}