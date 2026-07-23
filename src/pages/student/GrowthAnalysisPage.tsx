import { useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import BarList from '@/components/BarList';
import {
  studentGrowthWeak,
  studentGrowthDetail,
  studentRecommendations,
} from '@/mock/student';
import { ArrowRight, BookOpen, Plus, ChevronDown, FileText } from 'lucide-react';
import { toast } from '@/components/Toast';
import { useNavigate } from 'react-router-dom';

export default function GrowthAnalysisPage() {
  const navigate = useNavigate();
  const [openDetail, setOpenDetail] = useState<number | null>(0);
  const [tab, setTab] = useState<'weak' | 'strong'>('weak');

  const filtered = tab === 'weak'
    ? studentGrowthWeak.filter((i) => i.value < 0.5)
    : studentGrowthWeak.filter((i) => i.value >= 0.5);

  return (
    <PhoneShell title="成长分析" showBack>
      <Section title="知识结构">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {(['weak', 'strong'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium ${
                tab === t ? 'bg-[#3b6fd9] text-white' : 'bg-[#f3f6fb] text-[#475569]'
              }`}
            >
              {t === 'weak' ? '待加强' : '已具备'}
              <span className="ml-1 opacity-70">{filtered.length}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title={`${tab === 'weak' ? '弱项' : '强项'}分布`}>
        {filtered.length > 0 ? (
          <BarList
            items={filtered.map((it) => ({
              label: it.label,
              value: it.value,
              delta: it.delta,
              color:
                tab === 'weak'
                  ? it.value < 0.2
                    ? 'bg-[#ef4444]'
                    : 'bg-[#f59e0b]'
                  : 'bg-[#10b981]',
            }))}
            rightExtra={
              <button
                onClick={() => toast.info('已生成完整报告(预览)')}
                className="w-full text-center text-[12.5px] text-[#3b6fd9] flex items-center justify-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" /> 查看完整报告
              </button>
            }
          />
        ) : (
          <div className="card p-6 text-center text-[12.5px] text-[#94a3b8]">
            该分类暂无数据
          </div>
        )}
      </Section>

      <Section title="薄弱项分析">
        <div className="space-y-2.5">
          {studentGrowthDetail.map((d, i) => {
            const isOpen = openDetail === i;
            return (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setOpenDetail(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left"
                >
                  <span className="text-[13.5px] text-ink font-medium">{d.title}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#94a3b8] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#eef1f6]">
                    <div className="text-[12.5px] text-[#475569] leading-relaxed">
                      {d.body}
                    </div>
                    <button
                      onClick={() => toast.success('已加入我的学习计划')}
                      className="mt-3 text-[12px] text-[#3b6fd9] flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> 加入学习计划
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="就业与发展 · 个性化学习清单">
        <div className="text-[12px] text-[#94a3b8] mb-3">
          基于你的画像和就业方向,推荐以下课程:
        </div>
        <div className="space-y-2.5">
          {studentRecommendations.map((r, i) => (
            <div
              key={i}
              className="card p-4 flex items-center gap-3 active:scale-[0.99] transition"
              onClick={() => navigate('/student/learning-analysis')}
            >
              <div className="w-11 h-11 rounded-xl bg-[#eaf1ff] text-[#3b6fd9] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-[13.5px] font-medium text-ink">🚗 {r.title}</div>
                <div className="text-[11.5px] text-[#94a3b8] mt-0.5">
                  {r.tag} · 对应岗位: {r.job}
                </div>
                <div className="bar-track mt-2">
                  <div
                    className="h-full rounded-full bg-[#3b6fd9]"
                    style={{ width: `${r.progress}%` }}
                  />
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <div className="text-[11.5px] text-[#94a3b8]">{r.progress}%</div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toast.success('已加入"我的学习"');
                  }}
                  className="text-[11.5px] text-[#3b6fd9]"
                >
                  + 加入
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={() => navigate('/student/learning-analysis')}
            className="w-full text-[12.5px] text-[#3b6fd9] flex items-center justify-center gap-1 py-2"
          >
            查看更多推荐课程 <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </Section>
    </PhoneShell>
  );
}