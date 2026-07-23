import { Wifi, Signal, BatteryFull } from 'lucide-react';

interface Props {
  dark?: boolean;
}

export default function StatusBar({ dark }: Props) {
  return (
    <div className={`status-bar ${dark ? 'dark' : ''}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <Signal className="sb-icon" strokeWidth={2.2} />
        <Wifi className="sb-icon" strokeWidth={2.2} />
        <BatteryFull className="sb-icon" strokeWidth={2.2} />
      </span>
    </div>
  );
}