import { useState } from 'react';
import PhoneShell from '@/components/PhoneShell';
import Section from '@/components/Section';
import { toast } from '@/components/Toast';

interface ToggleProps {
  label: string;
  desc?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}

function Toggle({ label, desc, value, onChange }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between px-4 py-3.5 active:bg-[#f5f7fb] text-left"
    >
      <div className="flex-1">
        <div className="text-[13.5px] text-ink">{label}</div>
        {desc && <div className="text-[11.5px] text-[#94a3b8] mt-0.5">{desc}</div>}
      </div>
      <div
        className={`relative w-10 h-6 rounded-full transition ${
          value ? 'bg-[#3b6fd9]' : 'bg-[#cbd5e1]'
        }`}
      >
        <div
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
            value ? 'left-[18px]' : 'left-0.5'
          }`}
        />
      </div>
    </button>
  );
}

export default function SettingsPage() {
  const [push, setPush] = useState(true);
  const [sound, setSound] = useState(false);
  const [night, setNight] = useState(false);
  const [biometric, setBiometric] = useState(true);

  return (
    <PhoneShell title="偏好设置" showBack>
      <Section title="通知">
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          <Toggle label="推送通知" value={push} onChange={setPush} />
          <Toggle label="声音提醒" desc="收到新消息时播放提示音" value={sound} onChange={setSound} />
        </div>
      </Section>

      <Section title="外观">
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          <Toggle label="深色模式" desc="自动跟随系统" value={night} onChange={(v) => {
            setNight(v);
            toast.info(v ? '已开启深色模式(预览)' : '已关闭深色模式');
          }} />
          <div className="px-4 py-3.5">
            <div className="text-[13.5px] text-ink">字号</div>
            <div className="mt-3 flex gap-2">
              {['小', '标准', '大'].map((s, i) => (
                <button
                  key={s}
                  onClick={() => toast.info(`字号已切换为: ${s}`)}
                  className={`flex-1 py-2 rounded-lg text-[12.5px] font-medium ${
                    i === 1
                      ? 'bg-[#3b6fd9] text-white'
                      : 'bg-[#f3f6fb] text-[#475569]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="隐私与安全">
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          <Toggle
            label="指纹 / 面容解锁"
            desc="进入 APP 时验证生物特征"
            value={biometric}
            onChange={(v) => {
              setBiometric(v);
              toast.success(v ? '已开启生物解锁' : '已关闭生物解锁');
            }}
          />
          <button
            onClick={() => toast.info('已清除本地缓存')}
            className="w-full px-4 py-3.5 text-left text-[13.5px] text-ink active:bg-[#f5f7fb]"
          >
            清除本地缓存
          </button>
        </div>
      </Section>

      <Section title="关于">
        <div className="card divide-y divide-[#eef1f6] overflow-hidden">
          <button className="w-full flex items-center justify-between px-4 py-3.5 active:bg-[#f5f7fb] text-left">
            <span className="text-[13.5px] text-ink">版本</span>
            <span className="text-[12.5px] text-[#94a3b8]">v0.1.0</span>
          </button>
          <button className="w-full flex items-center justify-between px-4 py-3.5 active:bg-[#f5f7fb] text-left">
            <span className="text-[13.5px] text-ink">检查更新</span>
            <span className="text-[12.5px] text-[#3b6fd9]">点击检查</span>
          </button>
        </div>
      </Section>
    </PhoneShell>
  );
}