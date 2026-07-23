import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import TabBar from './TabBar';
import StatusBar from './StatusBar';

interface Props {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  showTabbar?: boolean;
  headerBg?: 'blue' | 'purple' | 'light';
  onBack?: () => void;
}

export default function PhoneShell({
  children,
  title,
  showBack,
  showTabbar = true,
  headerBg = 'light',
  onBack,
}: Props) {
  const navigate = useNavigate();
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };
  return (
    <div className="phone flex flex-col">
      {headerBg === 'blue' && (
        <div className="gradient-blue">
          <StatusBar dark={false} />
          {title && (
            <Header title={title} showBack={showBack} onBack={handleBack} dark />
          )}
        </div>
      )}
      {headerBg === 'purple' && (
        <div className="gradient-purple">
          <StatusBar dark={false} />
          {title && (
            <Header title={title} showBack={showBack} onBack={handleBack} dark />
          )}
        </div>
      )}
      {headerBg === 'light' && (
        <>
          <StatusBar dark />
          {title && (
            <Header title={title} showBack={showBack} onBack={handleBack} dark={false} />
          )}
        </>
      )}
      <div className="flex-1 overflow-y-auto scrollbar-none pb-24 bg-white">{children}</div>
      {showTabbar && <TabBar />}
    </div>
  );
}

function Header({
  title,
  showBack,
  onBack,
  dark,
}: {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  dark: boolean;
}) {
  return (
    <div className="px-5 pb-3 flex items-center gap-3">
      {showBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="返回"
          className={`w-8 h-8 rounded-full flex items-center justify-center text-[20px] leading-none active:scale-95 ${
            dark ? 'bg-white/20 text-white' : 'bg-[#eaf1ff] text-[#3b6fd9]'
          }`}
        >
          ‹
        </button>
      )}
      <h1 className={`text-[17px] font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{title}</h1>
    </div>
  );
}