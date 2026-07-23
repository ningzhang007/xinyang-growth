import { useNavigate } from 'react-router-dom';
import GrowthHeader from '@/components/GrowthHeader';
import EntryGrid, { EntryItem } from '@/components/EntryGrid';
import Section from '@/components/Section';
import TodoCard, { TodoItem } from '@/components/TodoCard';
import TabBar from '@/components/TabBar';
import {
  teacherProfile,
  teacherTodos,
  teacherAssistantList,
} from '@/mock/teacher';

export default function TeacherHome() {
  const navigate = useNavigate();
  return (
    <div className="phone flex flex-col">
      <GrowthHeader
        avatar={teacherProfile.avatar}
        name={teacherProfile.name}
        desc={teacherProfile.title}
        score={teacherProfile.growthScore}
        delta={teacherProfile.growthDelta}
        rankText={teacherProfile.rankText}
        bgClass="gradient-purple"
      />
      <div className="flex-1 overflow-y-auto scrollbar-none pb-28 bg-white">
        <Section title="教学助手">
          <EntryGrid items={teacherAssistantList as EntryItem[]} />
        </Section>

        <Section
          title="待办提醒"
          extra={
            <span className="chip bg-[#fee2e2] text-[#b91c1c]">{teacherTodos.length}</span>
          }
        >
          <TodoCard
            items={teacherTodos as TodoItem[]}
            onTap={(it) => it.to && navigate(it.to)}
          />
        </Section>

        <div className="px-4 mt-4 mb-2">
          <div className="text-center text-[10.5px] text-[#94a3b8]">
            教学相长 · 数据更新于 {teacherProfile.updateAt}
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}