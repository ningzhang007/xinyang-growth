import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import { Upload, FileSpreadsheet, X, ChevronDown, Plus, CheckCircle2 } from 'lucide-react';
import { toast } from '@/components/Toast';

interface Indicator {
  id: string;
  title: string;
  score: number;
  required: boolean;
  desc: string;
  filled: boolean;
  attachments: number;
}

const indicators: Indicator[] = [
  {
    id: 'i1',
    title: '志愿服务',
    score: 5,
    required: true,
    desc: '本学期参与志愿服务不少于 10 小时',
    filled: false,
    attachments: 0,
  },
  {
    id: 'i2',
    title: '学科竞赛',
    score: 8,
    required: true,
    desc: '校级及以上竞赛获奖',
    filled: false,
    attachments: 0,
  },
  {
    id: 'i3',
    title: '担任学生干部',
    score: 3,
    required: false,
    desc: '校/院/班级学生干部任职',
    filled: false,
    attachments: 0,
  },
  {
    id: 'i4',
    title: '体育赛事获奖',
    score: 3,
    required: false,
    desc: '校级及以上体育竞赛获奖',
    filled: false,
    attachments: 0,
  },
  {
    id: 'i5',
    title: '创新创业',
    score: 5,
    required: true,
    desc: '参与创新创业项目或获得相关荣誉',
    filled: false,
    attachments: 0,
  },
];

export default function StudentFillFormPage() {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const title = search.get('title') ?? '2025-2026 秋综合素质考核';
  const [tab, setTab] = useState<'form' | 'import'>('form');
  const [list, setList] = useState(indicators);
  const [openId, setOpenId] = useState<string | null>(indicators[0].id);

  const totalScore = list.filter((i) => i.filled).reduce((s, i) => s + i.score, 0);
  const requiredFilled = list.filter((i) => i.required && i.filled).length;
  const requiredTotal = list.filter((i) => i.required).length;
  const progress = `${list.filter((i) => i.filled).length}/${list.length}`;

  const fillOne = (id: string) => {
    setList((arr) =>
      arr.map((it) => (it.id === id ? { ...it, filled: true, attachments: it.attachments + 1 } : it))
    );
    toast.success('已提交该项');
  };

  const submitAll = () => {
    if (requiredFilled < requiredTotal) {
      toast.error(`还有 ${requiredTotal - requiredFilled} 项必填指标未提交`);
      return;
    }
    toast.success(`已提交本批次,预计获得 ${totalScore} 分`);
    setTimeout(() => navigate(-1), 600);
  };

  return (
    <PhoneShell title={title} showBack>
      <div className="px-4 mt-2">
        <div className="flex gap-2 p-1 bg-[#f3f6fb] rounded-xl">
          {(['form', 'import'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-[12.5px] rounded-lg font-medium ${
                tab === t ? 'bg-white text-[#3b6fd9] shadow-soft' : 'text-[#475569]'
              }`}
            >
              {t === 'form' ? '在线填表' : '批量导入'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'form' && (
        <>
          <Section title={`指标进度 · ${progress}`} extra={
            <span className="chip bg-[#dbeafe] text-[#2563eb]">已填 {totalScore} 分</span>
          }>
            <div className="space-y-2.5">
              {list.map((it, idx) => {
                const isOpen = openId === it.id;
                return (
                  <div key={it.id} className="card overflow-hidden">
                    <button
                      onClick={() => setOpenId(isOpen ? null : it.id)}
                      className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold ${
                          it.filled
                            ? 'bg-[#d1fae5] text-[#047857]'
                            : it.required
                            ? 'bg-[#fef3c7] text-[#b45309]'
                            : 'bg-[#f3f6fb] text-[#475569]'
                        }`}
                      >
                        {it.filled ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] text-ink font-medium">
                          {it.title}
                          <span className="text-[#3b6fd9] ml-1">+{it.score} 分</span>
                          {it.required && (
                            <span className="ml-1.5 text-[11px] text-[#b91c1c]">必填</span>
                          )}
                        </div>
                        <div className="text-[11.5px] text-[#94a3b8] mt-0.5 truncate">
                          {it.desc}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#94a3b8] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-[#eef1f6] space-y-3">
                        <div>
                          <div className="text-[11.5px] text-[#94a3b8] mb-1.5">佐证材料 (已上传 {it.attachments})</div>
                          <div className="flex gap-2 flex-wrap">
                            {Array.from({ length: it.attachments }).map((_, k) => (
                              <div
                                key={k}
                                className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[#f3f6fb] text-[12px] text-[#475569]"
                              >
                                <FileSpreadsheet className="w-3.5 h-3.5 text-[#3b6fd9]" />
                                材料 {k + 1}.jpg
                                <X className="w-3 h-3 text-[#94a3b8]" />
                              </div>
                            ))}
                            <button
                              onClick={() => toast.info('上传面板(预览)')}
                              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-dashed border-[#cbd5e1] text-[12px] text-[#3b6fd9]"
                            >
                              <Plus className="w-3.5 h-3.5" /> 添加
                            </button>
                          </div>
                        </div>
                        <textarea
                          placeholder="补充说明(选填)"
                          rows={2}
                          className="w-full p-2.5 rounded-lg bg-[#f3f6fb] text-[12.5px] outline-none resize-none"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => fillOne(it.id)}
                            disabled={it.filled}
                            className="btn small primary flex-1 disabled:opacity-50"
                          >
                            {it.filled ? '已提交' : '提交该项'}
                          </button>
                          <button
                            onClick={() => toast.info('已保存草稿')}
                            className="btn small ghost"
                          >
                            保存草稿
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Section>

          <div className="px-4 mt-3 mb-4">
            <button onClick={submitAll} className="btn block primary">
              提交本批次 · 预计 {totalScore} 分
            </button>
          </div>
        </>
      )}

      {tab === 'import' && (
        <>
          <Section title="导入说明">
            <div className="card p-4 text-[12px] text-[#475569] leading-relaxed space-y-1.5">
              <div>· 仅支持 .xlsx / .xls 格式,单文件不超过 20MB</div>
              <div>· 每行一条记录,每列对应字段(学号、姓名、指标、佐证材料链接…)</div>
              <div>· 提交后将进入审核流程,审核结果在列表中查看</div>
            </div>
          </Section>

          <Section title="下载模板">
            <div className="space-y-2.5">
              {[
                { name: '综合素质考核模板', desc: '含字段说明 · 12 列' },
                { name: '学业预警复议模板', desc: '含字段说明 · 8 列' },
                { name: '志愿服务批量模板', desc: '含字段说明 · 6 列' },
              ].map((t) => (
                <button
                  key={t.name}
                  onClick={() => toast.info(`已下载: ${t.name}.xlsx`)}
                  className="w-full card p-3.5 flex items-center gap-3 active:scale-[0.99] text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#eaf1ff] text-[#3b6fd9] flex items-center justify-center">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13.5px] text-ink">{t.name}</div>
                    <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{t.desc}</div>
                  </div>
                  <span className="text-[12px] text-[#3b6fd9]">下载</span>
                </button>
              ))}
            </div>
          </Section>

          <Section title="上传文件">
            <div
              className="card p-8 flex flex-col items-center justify-center border-2 border-dashed border-[#cbd5e1]"
              onClick={() => toast.info('已选择文件: 2025秋综合素质考核.xlsx')}
            >
              <Upload className="w-9 h-9 text-[#10b981] mb-2" />
              <div className="text-[13.5px] text-ink">将文件拖到此处,或 <span className="text-[#3b6fd9]">点击选择</span></div>
              <div className="text-[11px] text-[#94a3b8] mt-1">支持 .xlsx .xls · 单文件不超过 20MB</div>
            </div>
          </Section>

          <div className="px-4 mt-3 mb-4">
            <button onClick={() => toast.success('已提交审核,等待学院辅导员审核')} className="btn block primary">
              提交审核
            </button>
          </div>
        </>
      )}
    </PhoneShell>
  );
}