import { useEffect, useRef, useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import ChatBubble from '@/components/ChatBubble';
import { Send, Lightbulb, Mic, Trash2 } from 'lucide-react';
import { studentChatSeed, chatQuickPrompts } from '@/mock/teacher';
import { toast } from '@/components/Toast';

type Msg = { role: 'user' | 'ai'; content: string };

const fakeReply = (q: string) => {
  if (q.includes('学分')) {
    return '你已修 98.5 / 140 学分,本学期建议选修《界面设计》《品牌策划》两门共 8 学分,毕业无忧。';
  }
  if (q.includes('画像') || q.includes('弱')) {
    return '你最弱的维度是 实习实训(65) 与 体质(75),建议下学期选 1 门专业实习课 + 每学期晨跑 30 次。';
  }
  if (q.includes('课程') || q.includes('推荐')) {
    return '推荐:①《界面设计实战》(进度 0) ②《品牌策划》(进度 12%) ③《商业插画》(进度 35%),与你就业方向匹配度 92%。';
  }
  if (q.includes('奖学金') || q.includes('奖励')) {
    return '你本学期综合排名第 12%,有概率获校二等 / 三等奖学金(1200 元)。';
  }
  if (q.includes('重修') || q.includes('挂科')) {
    return '暂未挂科,《高等数学》平时成绩 78 分偏低,期末建议复盘课本 P122 课后题。';
  }
  return `已收到你的提问:"${q}"。基于你的画像与培养方案,我会在 1-2 秒内给出更精确的建议。`;
};

export default function QaPage() {
  const [list, setList] = useState<Msg[]>(studentChatSeed as Msg[]);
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
    <PhoneShell title="智能问答" showBack headerBg="blue">
      <div className="px-4 mt-2">
        <div className="rounded-xl bg-[#eaf1ff] p-3.5 text-[12px] text-[#475569]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[#3b6fd9] font-medium">
              <Lightbulb className="w-3.5 h-3.5" /> 基于个人画像的问答
            </div>
            <button
              onClick={onClear}
              className="text-[11px] text-[#3b6fd9] flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" /> 清空
            </button>
          </div>
          <div className="mt-1.5 leading-relaxed">
            提问将结合你的成绩、画像、培养方案给出个性化建议。
          </div>
        </div>
      </div>

      <div className="px-4 mt-4">
        {list.map((m, i) => (
          <ChatBubble key={i} role={m.role} content={m.content} />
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
          {chatQuickPrompts.map((c) => (
            <button
              key={c}
              onClick={() => send(c)}
              className="chip bg-[#eaf1ff] text-[#3b6fd9]"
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
            placeholder="问问关于学习、画像、考核..."
            className="flex-1 bg-transparent outline-none text-[13.5px] text-ink placeholder:text-[#94a3b8]"
          />
          <button
            onClick={() => send()}
            className="w-9 h-9 rounded-xl gradient-blue text-white flex items-center justify-center active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </PhoneShell>
  );
}