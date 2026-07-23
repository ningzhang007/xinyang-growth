import { Sparkles } from 'lucide-react';

interface Props {
  role: 'user' | 'ai';
  content: string;
  tone?: 'blue' | 'purple';
}

export default function ChatBubble({ role, content, tone = 'blue' }: Props) {
  const userBg = tone === 'purple' ? 'bg-[#6366f1]' : 'bg-[#3b6fd9]';
  const aiBg = tone === 'purple' ? 'gradient-purple' : 'gradient-blue';

  if (role === 'ai') {
    return (
      <div className="flex items-start gap-2 mb-3">
        <div
          className={`w-8 h-8 rounded-full ${aiBg} text-white flex items-center justify-center shrink-0`}
        >
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="bg-white rounded-2xl rounded-tl-md shadow-soft px-3.5 py-2.5 text-[13px] text-ink max-w-[78%] leading-relaxed whitespace-pre-wrap">
          {content}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2 mb-3 flex-row-reverse">
      <div className="w-8 h-8 rounded-full bg-[#eaf1ff] text-[#3b6fd9] flex items-center justify-center shrink-0 text-[12px] font-medium">
        我
      </div>
      <div
        className={`${userBg} text-white rounded-2xl rounded-tr-md px-3.5 py-2.5 text-[13px] max-w-[78%] leading-relaxed shadow-soft`}
      >
        {content}
      </div>
    </div>
  );
}