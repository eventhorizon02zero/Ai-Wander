import { useState } from 'react';
import { 
  MoreVertical, 
  Plane, 
  Sparkles, 
  Wallet 
} from 'lucide-react';
import { Header } from '../components/Header';
import { Notification } from '../types';

interface MessagesScreenProps {
  onBack: () => void;
  notifications: Notification[];
}

export const MessagesScreen = ({ onBack, notifications }: MessagesScreenProps) => {
  const [activeTab, setActiveTab] = useState(0);

  const formatTime = (isoString: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-full min-h-screen bg-surface animate-in slide-in-from-right duration-500 pb-20">
      <Header title="消息通知" showBack onBack={onBack} actionIcon={MoreVertical} onAction={() => {}} />
      
      <div className="flex bg-white px-container-margin border-b border-surface-variant/30 sticky top-16 z-30">
        {['行程动态', '互动与账单'].map((tab, i) => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(i)}
            className={`flex-1 py-4 text-sm font-bold border-b-2 transition-all ${activeTab === i ? 'border-primary text-primary' : 'border-transparent text-outline-variant hover:text-primary'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-container-margin pt-6 flex flex-col gap-4">
        {activeTab === 0 ? (
          <>
            {notifications.filter(n => n.type === 'trip' || n.type === 'system').map((notif: Notification) => (
              <article key={notif.id} className={`glass-card p-5 rounded-2xl flex gap-4 transition-all cursor-pointer ${notif.is_unread ? 'border-primary/20 bg-primary/5' : 'hover:shadow-md'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${notif.type === 'trip' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                  {notif.type === 'trip' ? <Plane size={24} /> : <Sparkles size={24} />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-on-surface">{notif.title}</h4>
                    <span className="text-[10px] text-outline-variant font-medium">{formatTime(notif.created_at)}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">{notif.content}</p>
                </div>
              </article>
            ))}
            
            {notifications.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-on-surface-variant opacity-60">
                <Sparkles size={48} className="mb-4" />
                <p>暂无消息通知</p>
              </div>
            )}
          </>
        ) : (
          <>
            {notifications.filter(n => n.type === 'billing').map((notif: Notification) => (
              <article key={notif.id} className="glass-card p-5 rounded-2xl flex gap-4 hover:shadow-md transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Wallet size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-on-surface">{notif.title}</h4>
                    <span className="text-[10px] text-outline-variant font-medium">{formatTime(notif.created_at)}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">{notif.content}</p>
                  <button className="mt-3 w-full bg-primary/10 text-primary py-2.5 rounded-xl text-xs font-bold hover:bg-primary/20 transition-all">
                    立即处理
                  </button>
                </div>
              </article>
            ))}

            <article className="glass-card p-5 rounded-2xl flex gap-4 hover:shadow-md transition-all cursor-pointer">
              <img className="w-12 h-12 rounded-full shrink-0 object-cover" src="https://i.pravatar.cc/150?u=elena" alt="Elena" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-on-surface">Elena Rossi 回复了你</h4>
                  <span className="text-[10px] text-outline-variant font-medium">昨天</span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1 italic">“这个地方看起来太棒了！我也想加入这个行程。”</p>
                <div className="mt-3 flex items-center gap-2 p-2 bg-surface-container-low rounded-lg">
                  <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=200" className="w-8 h-8 rounded object-cover" alt="Kyoto" />
                  <span className="text-[10px] line-clamp-1 font-medium">您的动态：京都锦市场探店</span>
                </div>
              </div>
            </article>
          </>
        )}
      </div>
    </div>
  );
};
