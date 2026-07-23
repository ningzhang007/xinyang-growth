import { useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import { studentSafetyAnalysis } from '@/mock/student';
import { ShieldCheck, AlertTriangle, ShieldAlert, CheckCircle2, ChevronRight } from 'lucide-react';
import { toast } from '@/components/Toast';
import Sheet from '@/components/Sheet';

export default function SafetyAnalysisPage() {
  const s = studentSafetyAnalysis;
  const [filter, setFilter] = useState<'全部' | 'warn' | 'info' | 'ok'>('全部');
  const [sheetEvent, setSheetEvent] = useState<(typeof s.events)[number] | null>(null);

  const visible = filter === '全部' ? s.events : s.events.filter((e) => e.level === filter);

  return (
    <PhoneShell title="安全分析" showBack>
      <div className="px-4 mt-2">
        <div className="card p-4 flex items-center gap-3 bg-gradient-to-br from-[#d1fae5] to-white">
          <div className="w-12 h-12 rounded-2xl bg-[#10b981] text-white flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="text-[11.5px] text-[#94a3b8]">综合安全评分</div>
            <div className="text-[26px] font-bold text-[#047857] leading-none mt-1">
              {s.score}
              <span className="text-[12px] text-[#94a3b8] font-medium ml-1">/ 100</span>
            </div>
            <div className="text-[11px] text-[#94a3b8] mt-1">本周校园生活安全,继续保持</div>
          </div>
        </div>
      </div>

      <Section title="风险概览">
        <div className="grid grid-cols-3 gap-3">
          <Risk
            icon={<AlertTriangle />}
            label="晚归次数"
            value={s.lateCount}
            tone="warning"
            onClick={() => toast.info(`本周晚归 ${s.lateCount} 次,请合理安排作息`)}
          />
          <Risk
            icon={<ShieldAlert />}
            label="异常行为"
            value={s.abnormalCount}
            tone="danger"
            onClick={() => toast.info(`本周检测到 ${s.abnormalCount} 次异常行为`)}
          />
          <Risk
            icon={<CheckCircle2 />}
            label="网络风险"
            value={s.networkRisk}
            tone="success"
            onClick={() => toast.success('本周网络访问安全,无风险记录')}
          />
        </div>
      </Section>

      <Section title="近期事件">
        <div className="flex gap-2 overflow-x-auto scrollbar-none mb-3">
          {(['全部', 'warn', 'info', 'ok'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium ${
                filter === f ? 'bg-[#3b6fd9] text-white' : 'bg-[#f3f6fb] text-[#475569]'
              }`}
            >
              {f === '全部'
                ? '全部'
                : f === 'warn'
                ? '需关注'
                : f === 'info'
                ? '提示'
                : '正常'}
              <span className="ml-1 opacity-70">
                {f === '全部' ? s.events.length : s.events.filter((e) => e.level === f).length}
              </span>
            </button>
          ))}
        </div>
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          {visible.map((e, i) => (
            <button
              key={i}
              onClick={() => setSheetEvent(e)}
              className="w-full flex items-start gap-3 px-4 py-3.5 text-left active:bg-[#f5f7fb]"
            >
              <div
                className={`w-2 h-2 rounded-full mt-2 ${
                  e.level === 'warn'
                    ? 'bg-[#f59e0b]'
                    : e.level === 'info'
                    ? 'bg-[#3b6fd9]'
                    : 'bg-[#10b981]'
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="text-[13.5px] text-ink font-medium">{e.type}</div>
                  <div className="text-[11px] text-[#94a3b8]">{e.date}</div>
                </div>
                <div className="text-[12px] text-[#475569] mt-1 truncate">{e.desc}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#94a3b8] shrink-0 mt-1" />
            </button>
          ))}
          {visible.length === 0 && (
            <div className="text-center text-[12px] text-[#94a3b8] py-6">暂无该类型事件</div>
          )}
        </div>
      </Section>

      <Section title="校园安全建议">
        <div className="card p-4 text-[13px] text-ink leading-relaxed">
          · 按时归宿,减少深夜出入;
          <br />· 不点击陌生网址链接,谨防钓鱼;
          <br />· 宿舍用电注意安全,严防火灾隐患。
          <div className="mt-3 flex justify-end">
            <button
              onClick={() => toast.info('已生成个人安全报告')}
              className="text-[12.5px] text-[#3b6fd9]"
            >
              生成个人安全报告 ›
            </button>
          </div>
        </div>
      </Section>

      <Sheet
        open={!!sheetEvent}
        onClose={() => setSheetEvent(null)}
        title={sheetEvent?.type ?? '事件详情'}
        height="half"
      >
        {sheetEvent && (
          <div className="px-5 py-4 space-y-4 text-[13px] text-ink">
            <div className="flex items-center gap-2 text-[#94a3b8] text-[11.5px]">
              <span>{sheetEvent.date}</span>
              <span className="chip bg-[#f3f6fb] text-[#475569]">
                {sheetEvent.level === 'warn' ? '需关注' : sheetEvent.level === 'info' ? '提示' : '正常'}
              </span>
            </div>
            <div className="card p-4 text-[#475569] leading-relaxed">
              {sheetEvent.desc}
            </div>
            <div className="card p-4">
              <div className="text-[12.5px] text-[#94a3b8] mb-2">处置建议</div>
              <div className="text-[12.5px] leading-relaxed">
                · 关注后续动态,如频繁出现请联系辅导员
                <br />· 可在「我的 → 偏好设置」中调整预警阈值
              </div>
            </div>
            <button
              onClick={() => {
                toast.success('已上报辅导员');
                setSheetEvent(null);
              }}
              className="btn block primary"
            >
              上报辅导员
            </button>
            <button
              onClick={() => setSheetEvent(null)}
              className="btn block ghost"
            >
              我已知晓
            </button>
          </div>
        )}
      </Sheet>
    </PhoneShell>
  );
}

function Risk({
  icon,
  label,
  value,
  tone,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: 'warning' | 'danger' | 'success';
  onClick?: () => void;
}) {
  const bg =
    tone === 'warning'
      ? 'bg-[#fef3c7] text-[#b45309]'
      : tone === 'danger'
      ? 'bg-[#fee2e2] text-[#b91c1c]'
      : 'bg-[#d1fae5] text-[#047857]';
  return (
    <button
      onClick={onClick}
      className="card p-4 flex flex-col items-center text-center active:scale-[0.97] transition"
    >
      <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4`}>
        {icon}
      </div>
      <div className="text-[20px] font-bold mt-2">{value}</div>
      <div className="text-[11px] text-[#94a3b8] mt-1">{label}</div>
    </button>
  );
}