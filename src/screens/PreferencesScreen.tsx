import { 
  Bell, 
  ChevronRight, 
  Smartphone, 
  Map, 
  ShieldCheck, 
  Info 
} from 'lucide-react';
import { Header } from '../components/Header';

interface PreferencesScreenProps {
  onBack: () => void;
}

export const PreferencesScreen = ({ onBack }: PreferencesScreenProps) => {
  return (
    <div className="h-full min-h-screen bg-surface animate-in slide-in-from-right duration-500 pb-20">
      <Header title="偏好设置" showBack onBack={onBack} actionIcon={Bell} onAction={() => {}} />
      <main className="max-w-2xl mx-auto px-container-margin pt-6 space-y-6">
        <section className="bg-white rounded-[2rem] border border-outline-variant/30 overflow-hidden shadow-sm">
          {[
            { icon: Bell, title: '通知设置', sub: '管理行程提醒与活动通知', color: 'text-primary' },
            { icon: Smartphone, title: '界面外观', sub: '深色模式与动态色彩主题', color: 'text-secondary' },
            { icon: Map, title: '地图服务', sub: '默认地图提供商与单位设置', color: 'text-tertiary' },
            { icon: ShieldCheck, title: '隐私与安全', sub: '位置访问权限与账号安全', color: 'text-error' },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center justify-between p-6 hover:bg-primary/5 transition-all border-b border-outline-variant/10 last:border-0 group">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center ${item.color} shadow-sm group-hover:scale-110 transition-transform`}>
                  <item.icon size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-on-surface">{item.title}</p>
                  <p className="text-xs text-on-surface-variant font-medium mt-0.5">{item.sub}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-outline group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </section>

        <section className="bg-white rounded-[2rem] border border-outline-variant/30 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-on-surface-variant">
              <Info size={20} />
              <span className="text-sm font-bold">关于 WanderWise</span>
            </div>
            <span className="text-xs font-medium text-outline">v3.14.1</span>
          </div>
        </section>

        <p className="text-center text-[10px] text-outline-variant font-bold uppercase tracking-widest px-8">
          Designed with love for world travelers. © 2024 WanderWise Team.
        </p>
      </main>
    </div>
  );
};
