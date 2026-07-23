import { Home, UserCircle2, FileEdit, User } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useRoleStore } from '@/store/role';

type RoleTab = {
  to: string;
  label: string;
  icon: typeof Home;
  match: (path: string) => boolean;
};

const studentTabs: RoleTab[] = [
  { to: '/student/home', label: '首页', icon: Home, match: (p) => p === '/student/home' },
  {
    to: '/student/portrait',
    label: '画像',
    icon: UserCircle2,
    match: (p) => p === '/student/portrait' || p === '/student/qa',
  },
  {
    to: '/student/learning',
    label: '填报',
    icon: FileEdit,
    match: (p) => p === '/student/learning',
  },
  { to: '/mine', label: '我的', icon: User, match: (p) => p === '/mine' },
];

const teacherTabs: RoleTab[] = [
  { to: '/teacher/home', label: '首页', icon: Home, match: (p) => p === '/teacher/home' },
  {
    to: '/teacher/portrait',
    label: '画像',
    icon: UserCircle2,
    match: (p) => p.startsWith('/teacher/portrait') || p.startsWith('/teacher/qa'),
  },
  {
    to: '/teacher/learning-analysis',
    label: '填报',
    icon: FileEdit,
    match: (p) => p === '/teacher/learning-analysis',
  },
  { to: '/mine', label: '我的', icon: User, match: (p) => p === '/mine' },
];

export default function TabBar() {
  const role = useRoleStore((s) => s.role);
  const location = useLocation();
  const list = role === 'teacher' ? teacherTabs : studentTabs;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#eef1f6]">
      <div className="grid grid-cols-4">
        {list.map((t) => {
          const isActive = t.match(location.pathname);
          const Icon = t.icon;
          return (
            <NavLink
              key={t.to}
              to={t.to}
              className="flex flex-col items-center justify-center py-2.5"
            >
              <Icon
                className={`w-[19px] h-[19px] ${isActive ? 'text-[#3b6fd9]' : 'text-[#94a3b8]'}`}
                strokeWidth={isActive ? 2.2 : 1.6}
              />
              <div
                className={`text-[10.5px] mt-1 ${
                  isActive ? 'text-[#3b6fd9] font-medium' : 'text-[#94a3b8]'
                }`}
              >
                {t.label}
              </div>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}