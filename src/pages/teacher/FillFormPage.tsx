import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import { CheckCircle2, ChevronDown, Plus, Upload, FileSpreadsheet, X } from 'lucide-react';
import { toast } from '@/components/Toast';

interface Indicator {
  id: string;
  title: string;
  category: '教学' | '科研' | '实践' | '发展';
  score: number;
  required: boolean;
  desc: string;
  filled: boolean;
  attachments: number;
}

const indicators: Indicator[] = [
  { id: 't1', title: '教学获奖', category: '教学', score: 10, required: true, desc: '校级及以上教学竞赛获奖', filled: false, attachments: 0 },
  { id: 't2', title: '教学工作量', category: '教学', score: 12, required: true, desc: '本学期实际承担课时不少于 280 节', filled: false, attachments: 0 },
  { id: 't3', title: '教学评价', category: '教学', score: 14, required: true, desc: '学生评教排名前 30%', filled: false, attachments: 0 },
  { id: 't4', title: '论文', category: '科研', score: 20, required: true, desc: '公开发表论文(以检索证明为准)', filled: false, attachments: 1 },
  { id: 't5', title: '教科研项目', category: '科研', score: 15, required: false, desc: '主持或参与校级以上教科研项目', filled: false, attachments: 0 },
  { id: 't6', title: '专利 / 软件著作权', category: '科研', score: 15, required: false, desc: '已授权专利或软著', filled: false, attachments: 0 },
  { id: 't7', title: '企业实践', category: '实践', score: 18, required: false, desc: '到企业挂职 / 实践锻炼', filled: false, attachments: 0 },
  { id: 't8', title: '进修访学', category: '发展', score: 6, required: false, desc: '国内外进修访学', filled: false, attachments: 0 },
];

export default function TeacherFillFormPage() {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const title = search.get('title') ?? '2025 年度教师业绩考核';
  const [tab, setTab] = useState<'form' | 'import'>('form');
  const [list, setList] = useState(indicators);
  const [filter, setFilter] = useState<'全部' | '教学' | '科研' | '实践' | '发展'>('全部');
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = filter === '全部' ? list : list.filter((i) => i.category === filter);

  const totalScore = list.filter((i) => i.filled).reduce((s, i) => s + i.score, 0);
  const requiredFilled = list.filter((i) => i.required && i.filled).length;
  const requiredTotal = list.filter((i) => i.required).length;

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
    <PhoneShell title={title} showBack headerBg="purple">
      <div className="px-4 mt-2">
        <div className="flex gap-2 p-1 bg-[#f3f6fb] rounded-xl">
          {(['form', 'import'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-[12.5px] rounded-lg font-medium ${
                tab === t ? 'bg-white text-[#6366f1] shadow-soft' : 'text-[#475569]'
              }`}
            >
              {t === 'form' ? '在线填报' : '批量导入'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'form' && (
        <>
          <div className="px-4 mt-3 flex gap-2 overflow-x-auto scrollbar-none">
            {(['全部', '教学', '科研', '实践', '发展'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium ${
                  filter === c ? 'bg-[#6366f1] text-white' : 'bg-[#f3f6fb] text-[#475569]'
                }`}
              >
                {c} <span className="ml-1 opacity-70">{c === '全部' ? list.length : list.filter((i) => i.category === c).length}</span>
              </button>
            ))}
          </div>

          <Section
            title="指标进度"
            extra={<span className="chip bg-[#e0e7ff] text-[#4338ca]">预计 {totalScore}/{list.reduce((s, i) => s + i.score, 0)} 分</span>}
          >
            <div className="space-y-2.5">
              {visible.map((it, idx) => {
                const isOpen = openId === it.id;
                return (
                  <div key={it.id} className="card overflow-hidden">
                    <button
                      onClick={() => setOpenId(isOpen ? null : it.id)}
                      className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold shrink-0 ${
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
                          <span className="text-[#6366f1] ml-1">+{it.score}</span>
                          {it.required && (
                            <span className="ml-1.5 text-[11px] text-[#b91c1c]">必填</span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#94a3b8] mt-0.5 truncate">
                          <span className="chip bg-[#f3f6fb] text-[#475569] mr-1">{it.category}</span>
                          {it.desc}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#94a3b8] transition-transform ${isOpen ? 'rotate-180' : ''}`}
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
                                <FileSpreadsheet className="w-3.5 h-3.5 text-[#6366f1]" />
                                材料 {k + 1}.pdf
                                <X className="w-3 h-3 text-[#94a3b8]" />
                              </div>
                            ))}
                            <button
                              onClick={() => toast.info('上传面板(预览)')}
                              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-dashed border-[#cbd5e1] text-[12px] text-[#6366f1]"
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
                            className="btn small flex-1 bg-[#6366f1] text-white disabled:opacity-50"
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
              <div>· 不同指标的模板不同,请选择对应类别</div>
              <div>· 每行一条业绩,每列对应字段</div>
              <div>· 提交后会进入多级审核流程</div>
            </div>
          </Section>

          <Section title="下载模板">
            <div className="space-y-2.5">
              {[
                { name: '论文批量模板 v2.3', desc: '含字段说明 · 15 列' },
                { name: '项目批量模板 v1.5', desc: '含字段说明 · 22 列' },
                { name: '教学课程批量模板', desc: '含字段说明 · 10 列' },
                { name: '获奖批量模板', desc: '含字段说明 · 12 列' },
              ].map((t) => (
                <button
                  key={t.name}
                  onClick={() => toast.info(`已下载: ${t.name}.xlsx`)}
                  className="w-full card p-3.5 flex items-center gap-3 active:scale-[0.99] text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#e0e7ff] text-[#6366f1] flex items-center justify-center">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13.5px] text-ink">{t.name}</div>
                    <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{t.desc}</div>
                  </div>
                  <span className="text-[12px] text-[#6366f1]">下载</span>
                </button>
              ))}
            </div>
          </Section>

          <Section title="上传文件">
            <div
              className="card p-8 flex flex-col items-center justify-center border-2 border-dashed border-[#cbd5e1]"
              onClick={() => toast.info('已选择文件: 2025年论文清单.xlsx')}
            >
              <Upload className="w-9 h-9 text-[#10b981] mb-2" />
              <div className="text-[13.5px] text-ink">将文件拖到此处,或 <span className="text-[#6366f1]">点击选择</span></div>
              <div className="text-[11px] text-[#94a3b8] mt-1">支持 .xlsx .xls · 单文件不超过 20MB</div>
            </div>
          </Section>

          <div className="px-4 mt-3 mb-4">
            <button onClick={() => toast.success('已提交审核,等待学院科研秘书审核')} className="btn block primary">
              提交审核
            </button>
          </div>
        </>
      )}
    </PhoneShell>
  );
}