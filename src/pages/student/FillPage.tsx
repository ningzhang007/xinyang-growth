import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneShell from '@/components/PhoneShell';
import { Search, X } from 'lucide-react';

interface Batch {
  id: string;
  title: string;
  meta: string;
  progress: string;
  status: 'todo' | 'audit' | 'pass' | 'reject';
}

const batches: Batch[] = [
  {
    id: 'b1',
    title: '2025-2026 秋综合素质考核',
    meta: '含 5 项指标 · 截止 11-30',
    progress: '进度 1/5 已提交',
    status: 'todo',
  },
  {
    id: 'b2',
    title: '2024-2025 第二学期 学业预警复议',
    meta: '含 1 项指标 · 截止 12-15',
    progress: '进度 0/1',
    status: 'todo',
  },
  {
    id: 'b3',
    title: '2024-2025 第二学期 综合素质考核',
    meta: '5 项 · 已提交 5 项',
    progress: '进度 5/5 已提交',
    status: 'audit',
  },
  {
    id: 'b4',
    title: '2024-2025 第一学期 综合素质考核',
    meta: '5 项 · 全部通过',
    progress: '已完成 · +24.5 分',
    status: 'pass',
  },
  {
    id: 'b5',
    title: '2024 暑期社会实践',
    meta: '"志愿服务"被驳回,辅导员反馈:缺活动佐证照片',
    progress: '已驳回 1 项',
    status: 'reject',
  },
];

const statusMap = {
  todo: { label: '待填报', cls: 'bg-[#fef3c7] text-[#b45309]' },
  reject: { label: '驳回', cls: 'bg-[#fee2e2] text-[#b91c1c]' },
  audit: { label: '审核中', cls: 'bg-[#dbeafe] text-[#2563eb]' },
  pass: { label: '已通过', cls: 'bg-[#d1fae5] text-[#047857]' },
} as const;

export default function StudentFillPage() {
  const [tab, setTab] = useState<'all' | Batch['status']>('all');
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    let arr = tab === 'all' ? batches : batches.filter((b) => b.status === tab);
    if (keyword.trim()) {
      arr = arr.filter(
        (b) =>
          b.title.includes(keyword.trim()) || b.meta.includes(keyword.trim())
      );
    }
    return arr;
  }, [tab, keyword]);

  const open = (b: Batch) => {
    navigate(`/student/learning/form?title=${encodeURIComponent(b.title)}`);
  };

  return (
    <PhoneShell title="考核填报" showBack>
      <div className="px-4 mt-2">
        <div className="card p-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#94a3b8]" />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索考核批次 / 指标"
            className="flex-1 bg-transparent outline-none text-[13px] text-ink placeholder:text-[#94a3b8]"
          />
          {keyword && (
            <button onClick={() => setKeyword('')} aria-label="清空">
              <X className="w-4 h-4 text-[#94a3b8]" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 mt-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {(['all', 'todo', 'audit', 'pass', 'reject'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium transition ${
                tab === t ? 'bg-[#3b6fd9] text-white' : 'bg-[#f3f6fb] text-[#475569]'
              }`}
            >
              {t === 'all' ? '全部' : statusMap[t].label}
              <span className="ml-1 opacity-70">
                {t === 'all' ? batches.length : batches.filter((b) => b.status === t).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4 pb-2 space-y-3">
        {filtered.map((b) => {
          const m = statusMap[b.status];
          return (
            <div
              key={b.id}
              onClick={() => open(b)}
              className="card p-4 cursor-pointer active:scale-[0.99] transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold text-ink">{b.title}</div>
                  <div className="text-[11.5px] text-[#94a3b8] mt-1">{b.meta}</div>
                </div>
                <span className={`chip ${m.cls}`}>{m.label}</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="text-[11.5px] text-[#475569]">{b.progress}</div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    open(b);
                  }}
                  className="btn small primary"
                >
                  {b.status === 'pass' ? '查看' : b.status === 'reject' ? '重新填报' : '立即填报'}
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center text-[12px] text-[#94a3b8] py-8">
            暂无匹配的考核批次
          </div>
        )}
      </div>
    </PhoneShell>
  );
}