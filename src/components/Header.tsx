import { 
  ArrowLeft, 
  Bell 
} from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  onAction?: () => void;
  actionIcon?: any;
  onBell?: () => void;
  onTitleClick?: () => void;
}

export const Header = ({ 
  title, 
  showBack, 
  onBack, 
  onAction, 
  actionIcon: ActionIcon, 
  onBell, 
  onTitleClick 
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.04)] px-container-margin py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-primary/5 transition-colors text-primary">
            <ArrowLeft size={24} />
          </button>
        ) : (
          <div 
            onClick={onTitleClick}
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 active:scale-95 transition-all"
          >
            <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
              <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXOTTV1UgDWC8f3l0Gu8RfAt5J7w8JT2TGejVFlXIPsqKYHOvFxOD0OyRioYRmERwD3FXeOpSrr051f6M4Gkp20VWHlLrCC0JDa9H-fJoVo5SkA3_tAvBrqk-e32jSP3GBgnM5uicAMwbeLRl922Rap1xuoMr2TVOeOI-TKzx4SGZVSFrMNYCvcBUtHhhBt7L2U1gFfCS7vjx0gHGY_g8wKIsN653FB-KJn5pPOCZ4lkRa46Gc2OTpv7UWoZGNRKuBZLV6dEqjn_OD" />
            </div>
            <h1 className="text-xl font-bold text-primary">{title}</h1>
          </div>
        )}
        {showBack && <h1 className="text-xl font-bold text-primary">{title}</h1>}
      </div>
      <div className="flex items-center gap-2">
        {onAction && ActionIcon ? (
          <button onClick={onAction} className="p-2 rounded-full hover:bg-primary/5 transition-colors text-primary">
            <ActionIcon size={24} />
          </button>
        ) : (
          <button onClick={onBell} className="p-2 rounded-full hover:bg-primary/5 transition-colors text-primary">
            <Bell size={24} />
          </button>
        )}
      </div>
    </header>
  );
};
