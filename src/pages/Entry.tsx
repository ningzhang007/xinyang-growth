import { GraduationCap, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRoleStore } from '@/store/role';
import StatusBar from '@/components/StatusBar';

export default function Entry() {
  const navigate = useNavigate();
  const setRole = useRoleStore((s) => s.setRole);

  const choose = (r: 'student' | 'teacher') => {
    setRole(r);
    navigate(r === 'student' ? '/student/home' : '/teacher/home');
  };

  return (
    <div className="phone flex flex-col">
      <StatusBar dark />
      <div className="flex-1 px-6 pt-12 pb-10">
        <div className="text-[11px] tracking-[0.3em] text-[#3b6fd9] font-semibold">
          XINZHI · GROWTH CENTER
        </div>
        <h1 className="text-[26px] font-bold leading-tight mt-2 text-ink">
          信职学生·教师
          <br />
          <span className="text-[#3b6fd9]">成长数据</span>中心
        </h1>
        <p className="text-[12.5px] text-[#475569] mt-3 leading-relaxed">
          基于教务、学工、科研与人事数据,聚合师生成长画像,辅助考核填报与决策分析。
        </p>

        <div className="mt-8 space-y-3">
          <button
            onClick={() => choose('student')}
            className="w-full text-left card p-4 flex items-center gap-4 active:scale-[0.99] transition"
          >
            <div className="w-12 h-12 rounded-xl gradient-blue text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-[15px] font-semibold text-ink">学生工作台</div>
              <div className="text-[11.5px] text-[#94a3b8] mt-0.5">
                成长指数 · 学生成长中心 · 综合分析
              </div>
            </div>
            <span className="chip bg-[#dbeafe] text-[#2563eb]">学生</span>
          </button>
          <button
            onClick={() => choose('teacher')}
            className="w-full text-left card p-4 flex items-center gap-4 active:scale-[0.99] transition"
          >
            <div className="w-12 h-12 rounded-xl gradient-purple text-white flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-[15px] font-semibold text-ink">教师工作台</div>
              <div className="text-[11.5px] text-[#94a3b8] mt-0.5">
                业绩分 · 教学助手 · 业绩填报
              </div>
            </div>
            <span className="chip bg-[#e0e7ff] text-[#4338ca]">教师</span>
          </button>
        </div>

        <div className="mt-10 text-center text-[10.5px] text-[#94a3b8]">
          v0.1 · 嵌入学校 APP · 学校统一身份认证 SSO
        </div>
      </div>
    </div>
  );
}