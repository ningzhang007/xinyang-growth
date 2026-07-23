import { useEffect, useRef, useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import ChatBubble from '@/components/ChatBubble';
import { Send, Lightbulb, Mic, Trash2 } from 'lucide-react';
import { teacherChatSeed } from '@/mock/teacher';
import { toast } from '@/components/Toast';

type Msg = { role: 'user' | 'ai'; content: string };

const teacherQuickPrompts = [
  '今年业绩指标',
  '论文被驳回原因',
  '推荐进修方向',
  '班级画像分析',
];

const fakeReply = (q: string) => {
  if (q.includes('业绩') || q.includes('指标')) {
    return '2025 年度业绩:教学 36 分(已交 10) + 科研 50 分(已交 0,论文被驳回) + 实践 18 分 + 发展 6 分,合计 110 分。';
  }
  if (q.includes('驳回')) {
    return '论文"AI辅助艺术设计"被驳回原因:缺少知网/万方检索截图。建议补充附件后重新提交。';
  }
  if (q.includes('进修')) {
    return '基于你的画像(科研 78 / 实践 85),推荐 ① 中央美院访问学者(下学期) ② 阿里设计中心挂职(暑期)。';
  }
  if (q.includes('班级') || q.includes('学生')) {
    return '2023 级艺术 1 班:综合均分 86,晚归 3 次,缺勤率 2.1%;较上学期上升 1.2 分。';
  }
  return `已收到你的提问:"${q}"。我会结合你的画像与考核数据给出更精确的回答。`;
};

export default function TeacherQaPage() {
  const [list, setList] = useState<Msg[]>(teacherChatSeed as Msg[]);
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [list.length]);

  const send = (raw?: string) => {
    const value = (raw ?? text).trim();
    if (!value) return;
    setList((s) => [...s, { role: 'user', content: value }]);
    setText('');
    setTimeout(() => {
      setList((s) => [...s, { role: 'ai', content: fakeReply(value) }]);
    }, 600);
  };

  const onMic = () => {
    setRecording((v) => {
      toast.info(v ? '已结束录音' : '开始录音(预览)');
      return !v;
    });
  };

  const onClear = () => {
    if (list.length === 0) return;
    setList([]);
    toast.success('已清空对话');
  };

  return (
    <PhoneShell title="智能问答" showBack headerBg="purple">
      <div className="px-4 mt-2">
        <div className="rounded-xl bg-[#e0e7ff] p-3.5 text-[12px] text-[#475569]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[#4338ca] font-medium">
              <Lightbulb className="w-3.5 h-3.5" /> 基于教师画像的问答
            </div>
            <button
              onClick={onClear}
              className="text-[11px] text-[#4338ca] flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" /> 清空
            </button>
          </div>
          <div className="mt-1.5 leading-relaxed">
            提问将结合你的教学、科研、考核数据给出建议。
          </div>
        </div>
      </div>

      <div className="px-4 mt-4">
        {list.map((m, i) => (
          <ChatBubble key={i} role={m.role} content={m.content} tone="purple" />
        ))}
        {list.length === 0 && (
          <div className="text-center text-[12px] text-[#94a3b8] py-10">
            暂无对话,试试下方快捷问句或直接输入
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-4 mt-2">
        <div className="text-[11.5px] text-[#94a3b8] mb-1.5">试试问:</div>
        <div className="flex gap-2 flex-wrap">
          {teacherQuickPrompts.map((c) => (
            <button
              key={c}
              onClick={() => send(c)}
              className="chip bg-[#e0e7ff] text-[#4338ca]"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="sticky bottom-16 left-0 right-0 px-4 mt-4 pb-2 bg-gradient-to-t from-white via-white to-transparent">
        <div className="flex items-center gap-2 bg-white rounded-2xl shadow-card px-3 py-2">
          <button
            onClick={onMic}
            className={`w-9 h-9 rounded-xl flex items-center justify-center active:scale-95 ${
              recording
                ? 'bg-[#fee2e2] text-[#b91c1c] animate-pulse'
                : 'bg-[#f3f6fb] text-[#475569]'
            }`}
            aria-label="语音输入"
          >
            <Mic className="w-4 h-4" />
          </button>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') send();
            }}
            placeholder="问问关于教学、考核、进修..."
            className="flex-1 bg-transparent outline-none text-[13.5px] text-ink placeholder:text-[#94a3b8]"
          />
          <button
            onClick={() => send()}
            className="w-9 h-9 rounded-xl gradient-purple text-white flex items-center justify-center active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </PhoneShell>
  );
}