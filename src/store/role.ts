import { create } from 'zustand';

export type Role = 'student' | 'teacher';

interface RoleStore {
  role: Role;
  setRole: (r: Role) => void;
}

export const useRoleStore = create<RoleStore>((set) => ({
  role: 'student',
  setRole: (r) => set({ role: r }),
}));

export const themeForRole = (role: Role) => {
  if (role === 'teacher') {
    return {
      brand: 'teacher',
      text: 'text-teacher',
      bg: 'gradient-purple',
      pill: 'bg-violet-50 text-teacher',
    };
  }
  return {
    brand: 'brand',
    text: 'text-brand',
    bg: 'gradient-blue',
    pill: 'bg-blue-50 text-brand',
  };
};