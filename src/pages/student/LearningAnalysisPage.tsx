import { useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import LineChart from '@/components/LineChart';
import { studentLearningAnalysis } from '@/mock/student';
import { Activity, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { toast } from '@/components/Toast';

export default function LearningAnalysisPage() {
  const a = studentLearningAnalysis;
  const [filter, setFilter] = useState<'全部' | '专业核心' | '专业基础' | '公共基础' | '专业拓展'>('全部');

  const visible = filter === '全部' ? a.subjects : a.subjects.filter((s) => s.name === filter);

  return (
    <PhoneShell title="学习分析" showBack>
      <Section title="学期成绩趋势" extra={<span className="text-[11.5px] text-[#94a3b8]">最近 5 学期</span>}>
        <div className="card p-4">
          <LineChart
            data={a.semesterGpa.map((s) => ({
              label: s.term.replace('2025 秋', '本学期'),
              value: s.gpa,
            }))}
            color="#3b6fd9"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[11px] text-[#94a3b8]">学期 GPA(0-4.0)</span>
            <span className="text-[11.5px] text-[#3b6fd9] font-medium">↑ 累计 +0.6</span>
          </div>
        </div>
      </Section>

      <Section title="学科分布">
        <div className="flex gap-2 overflow-x-auto scrollbar-none mb-3">
          {(['全部', '专业核心', '专业基础', '公共基础', '专业拓展'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium ${
                filter === s ? 'bg-[#3b6fd9] text-white' : 'bg-[#f3f6fb] text-[#475569]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="card p-4 space-y-3">
          {visible.map((s) => (
            <div key={s.name}>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-ink">{s.name}</span>
                <span className="text-ink font-semibold">{s.score} 分</span>
              </div>
              <div className="bar-track mt-1.5">
                <div
                  className="h-full rounded-full bg-[#3b6fd9]"
                  style={{ width: `${s.score}%` }}
                />
              </div>
            </div>
          ))}
          {visible.length === 0 && (
            <div className="text-center text-[12px] text-[#94a3b8] py-2">暂无该学科数据</div>
          )}
        </div>
      </Section>

      <Section title="课堂参与度">
        <div className="grid grid-cols-3 gap-3">
          <KpiCard
            icon={<Activity className="w-4 h-4" />}
            label="出勤率"
            value={`${a.attendance}%`}
            tone="text-[#3b6fd9]"
            bg="bg-[#eaf1ff]"
            onClick={() => toast.info('出勤率详情:本学期全勤 56 天 / 累计 58 天')}
          />
          <KpiCard
            icon={<CheckCircle2 className="w-4 h-4" />}
            label="作业完成"
            value={`${a.homework}%`}
            tone="text-[#047857]"
            bg="bg-[#d1fae5]"
            onClick={() => toast.info('作业明细:已交 68 次 / 全部 74 次')}
          />
          <KpiCard
            icon={<MessageSquare className="w-4 h-4" />}
            label="课堂互动"
            value={`${a.interaction}%`}
            tone="text-[#b45309]"
            bg="bg-[#fef3c7]"
            onClick={() => toast.info('互动明细:提问 18 / 抢答 12 / 讨论 15')}
          />
        </div>
      </Section>

      <Section title="学习建议">
        <div className="card p-4 text-[13px] text-ink leading-relaxed">
          你在 <span className="text-[#3b6fd9] font-semibold">专业核心课</span> 上表现突出,
          <span className="text-[#b45309] font-semibold">专业拓展课</span> 略弱,建议下学期选修 1-2 门跨学科课程,
          提升综合能力。
          <div className="mt-3 flex justify-end">
            <button
              onClick={() => toast.success('已生成个人学习方案')}
              className="text-[12.5px] text-[#3b6fd9] flex items-center gap-1"
            >
              生成个人学习方案 <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </Section>
    </PhoneShell>
  );
}

function KpiCard({
  icon,
  label,
  value,
  tone,
  bg,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: string;
  bg: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="card p-4 flex flex-col items-center text-center active:scale-[0.97] transition"
    >
      <div className={`w-9 h-9 rounded-xl ${bg} ${tone} flex items-center justify-center`}>
        {icon}
      </div>
      <div className="text-[18px] font-bold mt-2">{value}</div>
      <div className="text-[11px] text-[#94a3b8] mt-1">{label}</div>
    </button>
  );
}