import { useNavigate } from 'react-router-dom';
import PhoneShell from '@/components/PhoneShell';
import { useRoleStore } from '@/store/role';
import { Bell, Settings, HelpCircle, LogOut } from 'lucide-react';

export default function MinePage() {
  const role = useRoleStore((s) => s.role);
  const navigate = useNavigate();
  const isTeacher = role === 'teacher';

  return (
    <PhoneShell title="我的">
      <div
        className={`px-5 pt-2 pb-6 ${
          isTeacher ? 'gradient-purple' : 'gradient-blue'
        } text-white rounded-b-3xl`}
      >
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white/25 flex items-center justify-center text-3xl">
            {isTeacher ? '👨‍🏫' : '👩‍🎓'}
          </div>
          <div>
            <div className="text-[17px] font-semibold">{isTeacher ? '李老师' : '张三风'}</div>
            <div className="text-[11.5px] text-white/85 mt-0.5">
              {isTeacher ? '艺术设计学院 · 副教授' : '艺术设计 · 2023 级'}
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">
        <Group title={isTeacher ? '教学' : '学习'}>
          <Row
            icon="🪪"
            label={isTeacher ? '教师画像' : '学生画像'}
            onClick={() => navigate(isTeacher ? '/teacher/portrait' : '/student/portrait')}
          />
          <Row
            icon="💬"
            label="智能问答"
            onClick={() => navigate(isTeacher ? '/teacher/qa' : '/student/qa')}
          />
          <Row
            icon="📝"
            label={isTeacher ? '业绩填报' : '考核填报'}
            onClick={() =>
              navigate(isTeacher ? '/teacher/learning-analysis' : '/student/learning')
            }
          />
        </Group>
        <Group title="应用">
          <Row
            icon={<Bell className="w-4 h-4" />}
            label="消息通知"
            right="3"
            onClick={() => navigate('/notifications')}
          />
          <Row
            icon={<Settings className="w-4 h-4" />}
            label="偏好设置"
            onClick={() => navigate('/settings')}
          />
          <Row
            icon={<HelpCircle className="w-4 h-4" />}
            label="帮助与反馈"
            onClick={() => navigate('/help')}
          />
        </Group>
        <Group>
          <Row
            icon={<LogOut className="w-4 h-4 text-[#b91c1c]" />}
            label="切换角色"
            tone="text-[#b91c1c]"
            onClick={() => navigate('/')}
          />
        </Group>

        <div className="text-center text-[10.5px] text-[#94a3b8] pt-2 pb-4">
          信职成长数据 v0.1 · Made for XinYang Polytechnic
        </div>
      </div>
    </PhoneShell>
  );
}

function Group({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div>
      {title && <div className="title-section mb-2">{title}</div>}
      <div className="card divide-y divide-[#eef1f6] overflow-hidden">{children}</div>
    </div>
  );
}

function Row({
  icon,
  label,
  right,
  tone,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  right?: string;
  tone?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-[#f5f7fb] text-left"
    >
      <div className="w-9 h-9 rounded-lg bg-[#eaf1ff] text-[#3b6fd9] flex items-center justify-center">
        {icon}
      </div>
      <div className={`flex-1 text-[14px] ${tone ?? 'text-ink'}`}>{label}</div>
      {right && <span className="chip bg-[#fee2e2] text-[#b91c1c]">{right}</span>}
    </button>
  );
}