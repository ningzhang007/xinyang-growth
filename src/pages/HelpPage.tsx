import { useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import { ChevronRight, MessageCircle, Phone, Mail, FileText } from 'lucide-react';
import { toast } from '@/components/Toast';

const faqs = [
  {
    q: '成长指数是如何计算的?',
    a: '成长指数基于学习成绩、品德、体质、通用能力、实习实训、行为习惯 6 个维度加权计算,数据每日凌晨同步教务系统。',
  },
  {
    q: '如何发起综合素质考核申诉?',
    a: '在考核批次卡片点击"立即填报" → 进入表单 → 切换到"批量导入" → 上传申诉说明 PDF → 提交审核。',
  },
  {
    q: '智能问答的数据来源是什么?',
    a: '对接学校数据中心 API,基于您本人的画像、培养方案、考核记录进行个性化回答,不会上传至公网。',
  },
  {
    q: '如何修改手机号 / 邮箱?',
    a: '请携带本人身份证至所在学院辅导员处登记,数据由学校统一身份认证系统同步,本应用仅做展示。',
  },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PhoneShell title="帮助与反馈" showBack>
      <Section title="联系方式">
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          <Contact icon={<MessageCircle className="w-4 h-4" />} label="在线客服" hint="工作日 09:00-18:00" onClick={() => toast.info('正在唤起在线客服…')} />
          <Contact icon={<Phone className="w-4 h-4" />} label="服务热线" hint="0376-1234-567" onClick={() => toast.info('已复制: 0376-1234-567')} />
          <Contact icon={<Mail className="w-4 h-4" />} label="邮箱反馈" hint="growth@xinyang.edu.cn" onClick={() => toast.info('已复制: growth@xinyang.edu.cn')} />
          <Contact icon={<FileText className="w-4 h-4" />} label="用户手册" hint="PDF · 24 页" onClick={() => toast.info('用户手册下载中…')} />
        </div>
      </Section>

      <Section title="常见问题">
        <div className="space-y-2.5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left active:bg-[#f5f7fb]"
                >
                  <span className="text-[13.5px] text-ink font-medium">{f.q}</span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#94a3b8] transition-transform ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-3.5 text-[12.5px] text-[#475569] leading-relaxed border-t border-[#eef1f6] pt-3">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="意见反馈">
        <textarea
          placeholder="请描述你遇到的问题或建议,我们会尽快处理"
          rows={4}
          className="w-full card p-3.5 text-[13px] text-ink placeholder:text-[#94a3b8] outline-none resize-none"
        />
        <button
          onClick={() => toast.success('反馈已提交,感谢支持!')}
          className="btn block primary mt-3"
        >
          提交反馈
        </button>
      </Section>
    </PhoneShell>
  );
}

function Contact({
  icon,
  label,
  hint,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  hint: string;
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
      <div className="flex-1">
        <div className="text-[13.5px] text-ink">{label}</div>
        <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{hint}</div>
      </div>
      <ChevronRight className="w-4 h-4 text-[#94a3b8]" />
    </button>
  );
}