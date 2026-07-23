import { useNavigate } from 'react-router-dom';
import GrowthHeader from '@/components/GrowthHeader';
import EntryGrid, { EntryItem } from '@/components/EntryGrid';
import Section from '@/components/Section';
import TodoCard, { TodoItem } from '@/components/TodoCard';
import TabBar from '@/components/TabBar';
import {
  studentProfile,
  studentTodos,
  studentGrowthList,
  studentAnalysisList,
} from '@/mock/student';

export default function StudentHome() {
  const navigate = useNavigate();
  return (
    <div className="phone flex flex-col">
      <GrowthHeader
        avatar={studentProfile.avatar}
        name={studentProfile.name}
        desc={`${studentProfile.major} · ${studentProfile.grade} · ${studentProfile.className}`}
        score={studentProfile.growthScore}
        delta={studentProfile.growthDelta}
        rankText={studentProfile.rankText}
        bgClass="gradient-blue"
      />
      <div className="flex-1 overflow-y-auto scrollbar-none pb-28 bg-white">
        <Section title="学生成长中心">
          <EntryGrid items={studentGrowthList as EntryItem[]} />
        </Section>

        <Section title="综合分析">
          <EntryGrid items={studentAnalysisList as EntryItem[]} />
        </Section>

        <Section
          title="待办提醒"
          extra={
            <span className="chip bg-[#fee2e2] text-[#b91c1c]">{studentTodos.length}</span>
          }
        >
          <TodoCard
            items={studentTodos as TodoItem[]}
            onTap={(it) => it.to && navigate(it.to)}
          />
        </Section>

        <div className="px-4 mt-4 mb-2">
          <div className="text-center text-[10.5px] text-[#94a3b8]">
            成长由你定义 · 数据更新于 {studentProfile.updateAt}
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}