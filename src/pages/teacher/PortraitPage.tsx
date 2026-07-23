import PhoneShell from '@/components/PhoneShell';
import Radar from '@/components/Radar';
import Section from '@/components/Section';
import LineChart from '@/components/LineChart';
import {
  teacherProfile,
  teacherDimensions,
  teacherKpi,
  teacherTrend,
} from '@/mock/teacher';
import { IdCard, Briefcase, GraduationCap, Award, RefreshCcw, Share2 } from 'lucide-react';
import { toast } from '@/components/Toast';

export default function TeacherPortraitPage() {
  return (
    <PhoneShell title="教师画像" showBack headerBg="purple">
      <div className="px-4 mt-1">
        <div className="card p-5 text-center rise">
          <div className="w-16 h-16 mx-auto rounded-full gradient-purple flex items-center justify-center text-3xl text-white">
            <span aria-hidden>{teacherProfile.avatar}</span>
          </div>
          <div className="mt-3 text-[17px] font-semibold text-ink">{teacherProfile.name}</div>
          <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{teacherProfile.updateAt}</div>
          <div className="mt-3 flex items-center justify-center gap-2">
            <button
              onClick={() => toast.info('已重新拉取最新数据')}
              className="px-2.5 py-1 rounded-full bg-[#e0e7ff] text-[#4338ca] text-[11.5px] flex items-center gap-1"
            >
              <RefreshCcw className="w-3 h-3" /> 刷新
            </button>
            <button
              onClick={() => toast.info('已复制分享链接')}
              className="px-2.5 py-1 rounded-full bg-[#f3f6fb] text-[#475569] text-[11.5px] flex items-center gap-1"
            >
              <Share2 className="w-3 h-3" /> 分享
            </button>
          </div>
        </div>
      </div>

      <Section title="基本信息">
        <div className="card p-4 grid grid-cols-2 gap-y-3 gap-x-4">
          <Info icon={<IdCard className="w-3.5 h-3.5" />} label="工号" value={teacherProfile.teacherId} />
          <Info icon={<Briefcase className="w-3.5 h-3.5" />} label="所在" value={teacherProfile.department} />
          <Info icon={<GraduationCap className="w-3.5 h-3.5" />} label="职称" value={teacherProfile.rank} />
          <Info icon={<Award className="w-3.5 h-3.5" />} label="双师" value={teacherProfile.doubleTeacher} />
        </div>
      </Section>

      <Section title="4 维发展画像">
        <div className="card p-2">
          <Radar data={teacherDimensions} color="#7c3aed" />
        </div>
        <div className="grid grid-cols-4 gap-2 mt-3">
          {teacherDimensions.map((d) => (
            <button
              key={d.key}
              onClick={() => toast.info(`${d.label}: ${d.score} 分 — 详情(预览)`)}
              className="card p-3 flex flex-col items-center justify-center active:scale-[0.97]"
            >
              <div className="text-[10.5px] text-[#94a3b8]">{d.label}</div>
              <div className="text-[18px] font-bold text-[#6366f1] mt-1">{d.score}</div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="业绩总览 · 2025">
        <div className="grid grid-cols-4 gap-2">
          {teacherKpi.map((k) => (
            <button
              key={k.key}
              onClick={() => toast.info(`${k.label}: ${k.value} — 查看明细`)}
              className="card p-3 flex flex-col items-center text-center active:scale-[0.97]"
            >
              <div className="text-[20px] font-bold text-[#6366f1]">{k.value}</div>
              <div className="text-[10.5px] text-[#94a3b8] mt-1">{k.label}</div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="成长趋势">
        <div className="card p-4">
          <LineChart
            data={teacherTrend.map((t) => ({ label: t.year, value: t.value }))}
            color="#6366f1"
          />
          <div className="mt-2 text-[11px] text-[#94a3b8]">年度业绩分</div>
        </div>
      </Section>
    </PhoneShell>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1 text-[11px] text-[#94a3b8]">
        {icon} {label}
      </div>
      <div className="text-[12.5px] text-ink mt-1 font-medium leading-tight">{value}</div>
    </div>
  );
}