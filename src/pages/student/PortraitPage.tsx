import PhoneShell from '@/components/PhoneShell';
import Radar from '@/components/Radar';
import Section from '@/components/Section';
import {
  studentProfile,
  studentDimensions,
  studentCourseKey,
  studentCourseRank,
} from '@/mock/student';
import { Award, MapPin, GraduationCap, IdCard, RefreshCcw, Share2 } from 'lucide-react';
import { toast } from '@/components/Toast';

export default function PortraitPage() {
  return (
    <PhoneShell title="学生画像" showBack headerBg="blue">
      <div className="px-4 mt-1">
        <div className="card p-5 text-center rise">
          <div className="w-16 h-16 mx-auto rounded-full gradient-blue flex items-center justify-center text-3xl text-white">
            <span aria-hidden>{studentProfile.avatar}</span>
          </div>
          <div className="mt-3 text-[17px] font-semibold text-ink">{studentProfile.name}</div>
          <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{studentProfile.updateAt}</div>
          <div className="mt-3 flex items-center justify-center gap-2">
            <button
              onClick={() => toast.info('已重新拉取最新数据')}
              className="px-2.5 py-1 rounded-full bg-[#eaf1ff] text-[#3b6fd9] text-[11.5px] flex items-center gap-1"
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
          <Info icon={<IdCard className="w-3.5 h-3.5" />} label="学号" value={studentProfile.studentId} />
          <Info icon={<Award className="w-3.5 h-3.5" />} label="专业" value={studentProfile.major} />
          <Info icon={<GraduationCap className="w-3.5 h-3.5" />} label="学制" value={studentProfile.duration} />
          <Info icon={<MapPin className="w-3.5 h-3.5" />} label="户籍" value={studentProfile.hukou} />
          <div className="col-span-2 flex items-center gap-2 text-[#94a3b8] text-[11.5px]">
            <MapPin className="w-3.5 h-3.5" /> 生源地 · {studentProfile.origin}
          </div>
        </div>
      </Section>

      <Section title="7 维成长画像">
        <div className="card p-2">
          <Radar data={studentDimensions} />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {studentDimensions.map((d) => (
            <button
              key={d.key}
              onClick={() => toast.info(`${d.label}: ${d.score} 分 — 详情(预览)`)}
              className="card p-3 flex flex-col items-center justify-center active:scale-[0.97]"
            >
              <div className="text-[11px] text-[#94a3b8]">{d.label}</div>
              <div className="text-[18px] font-bold text-[#3b6fd9] mt-1">{d.score}</div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="课程学习 · 关键指标">
        <div className="grid grid-cols-2 gap-3">
          {studentCourseKey.map((k) => (
            <button
              key={k.key}
              onClick={() => toast.info(`${k.label}: ${k.value}${k.suffix}`)}
              className="card p-4 text-left active:scale-[0.98]"
            >
              <div className="text-[11px] text-[#94a3b8]">{k.label}</div>
              <div className="flex items-end gap-1 mt-1">
                <div className="text-[22px] font-bold text-ink">{k.value}</div>
                <div className="text-[11px] text-[#94a3b8] pb-1.5">{k.suffix}</div>
              </div>
              <div className="bar-track mt-2">
                <div
                  className="h-full rounded-full bg-[#3b6fd9]"
                  style={{ width: `${Math.min(100, k.value)}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="课程成绩 · 排名">
        <div className="card divide-y divide-[#eef1f6]">
          {studentCourseRank.map((c) => (
            <button
              key={c.name}
              onClick={() => toast.info(`${c.name}: ${c.score} 分 / 班级第 ${c.rank} 名`)}
              className="w-full flex items-center justify-between px-4 py-3.5 active:bg-[#f5f7fb] text-left"
            >
              <div>
                <div className="text-[13.5px] text-ink">{c.name}</div>
                <div className="text-[11.5px] text-[#94a3b8] mt-0.5">班级 {c.rank} 名</div>
              </div>
              <div className="text-[20px] font-bold text-[#3b6fd9]">{c.score}</div>
            </button>
          ))}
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
      <div className="text-[13px] text-ink mt-1 font-medium">{value}</div>
    </div>
  );
}