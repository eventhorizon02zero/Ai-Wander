import { 
  Home, 
  Compass, 
  PlusCircle, 
  Image as ImageIcon, 
  User 
} from 'lucide-react';
import { Screen, TabItem } from '../types';

interface BottomNavProps {
  active: Screen;
  onChange: (s: Screen) => void;
}

export const BottomNav = ({ active, onChange }: BottomNavProps) => {
  const tabs: TabItem[] = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'discover', label: '发现', icon: Compass },
    { id: 'create', label: '发布', icon: PlusCircle },
    { id: 'album', label: '相册', icon: ImageIcon },
    { id: 'profile', label: '我的', icon: User },
  ];

  return (
    <nav className="fixed bottom-6 left-5 right-5 z-50 rounded-full bg-white/80 dark:bg-surface-container/80 backdrop-blur-2xl border border-white/30 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex justify-around items-center h-16 max-w-md mx-auto md:hidden">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              isActive ? 'text-primary scale-110' : 'text-secondary opacity-60 hover:opacity-100'
            }`}
          >
            <Icon size={isActive ? 24 : 22} fill={isActive && tab.id !== 'create' ? 'currentColor' : 'none'} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] mt-0.5 font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
