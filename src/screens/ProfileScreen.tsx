import { 
  Cloud, 
  Map, 
  Wallet, 
  Download, 
  Settings, 
  ChevronRight 
} from 'lucide-react';
import { Screen } from '../types';

interface ProfileScreenProps {
  onNavigate: (s: Screen) => void;
  user: string | null;
}

export const ProfileScreen = ({ onNavigate, user }: ProfileScreenProps) => {
  return (
    <div className="p-container-margin animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col items-center gap-4 mb-8">
        <div className="relative">
          <div className="w-28 h-28 rounded-full border-4 border-white shadow-lg overflow-hidden">
            <img alt={user || "User"} className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcx86zZYf1txfPa-A0zcA0OFD2OfEO1booh0f9KJgPY_T1SAPU-Q1YwqDzE2V62C56k73HFjoYNu1XSX-8QfheQCdijxYwQ4ofdqNzQMv30K9RxYuIdt74ygFH7VgH6x0UWF-PFzkMSHFxyMdVvkbKs7lCLbiqX1Sby4OY6sk7vmrgk68dxTAZneOaa9bnh-8lNaOkADmhOSJzKh--IELOnqJK6A3yByZdBlYfVyXx8gubw8ELcQiHmHevoGQglCxynAosRTlRJS1H" />
          </div>
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-primary border-4 border-white rounded-full"></div>
        </div>
        <h2 className="text-2xl font-bold text-on-surface">{user || "游客"}</h2>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-container/20 rounded-full text-primary text-sm font-medium">
          <Cloud size={16} fill="currentColor" />
          <span>云同步：已是最新</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 text-center shadow-sm">
          <div className="text-2xl font-bold text-primary mb-1">12</div>
          <div className="text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">已访问国家</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 text-center shadow-sm">
          <div className="text-2xl font-bold text-primary mb-1">15k</div>
          <div className="text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">探索里程</div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {[
          { icon: Map, title: '我的行程', sub: '8 个活跃行程', action: () => onNavigate('home') },
          { icon: Wallet, title: '账单详情', sub: '实时同步费用', action: () => onNavigate('ledger') },
          {icon: Download, title: '离线下载', sub: '已使用 2.4 GB', action: () => onNavigate('offline_downloads')},
          {icon: Settings, title: '偏好设置', sub: '通知、隐私与无障碍', action: () => onNavigate('preferences')},
        ].map((item, i) => (
          <button key={i} onClick={item.action} className="flex items-center justify-between p-4 bg-white/80 rounded-2xl border border-outline-variant/10 hover:bg-primary/5 transition-all shadow-sm group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary-container/10 text-primary transition-colors group-hover:bg-primary/20">
                <item.icon size={22} />
              </div>
              <div className="text-left">
                <p className="font-bold text-on-surface">{item.title}</p>
                <p className="text-xs text-on-surface-variant">{item.sub}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-outline group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </div>

      <button 
        onClick={() => {
          if (confirm('确定要退出登录吗？')) {
            window.location.reload();
          }
        }}
        className="w-full mt-8 py-4 text-error font-bold rounded-2xl border border-error/10 hover:bg-error/5 transition-colors"
      >
        退出登录
      </button>
    </div>
  );
};
