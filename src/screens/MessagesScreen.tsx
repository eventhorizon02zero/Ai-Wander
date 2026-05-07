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
            {notifications.map((notif: any) => (
              <article key={notif.id} className={`glass-card p-5 rounded-2xl flex gap-4 transition-all cursor-pointer ${notif.unread ? 'border-primary/20 bg-primary/5' : 'hover:shadow-md'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${notif.type === 'trip' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                  {notif.type === 'trip' ? <Plane size={24} /> : <Sparkles size={24} />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-on-surface">{notif.title}</h4>
                    <span className="text-[10px] text-outline-variant font-medium">{notif.time}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">{notif.content}</p>
                </div>
              </article>
            ))}
            
            <article className="glass-card p-5 rounded-2xl border-error/20 bg-error/5 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 bg-error text-white rounded-bl-xl text-[10px] font-bold">URGENT</div>
               <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center text-error shrink-0">
                   <Sparkles size={24} />
                 </div>
                 <div className="space-y-3">
                   <div>
                     <h4 className="font-bold text-on-surface">行程预警：阿马尔菲天气变化</h4>
                     <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">未来的 3 小时内该地区降水概率 85%，建议取消悬崖徒步并为您推荐了室内替代方案。</p>
                   </div>
                   <div className="flex gap-2">
                     <button className="bg-error text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm">查看方案</button>
                     <button className="bg-white border border-error/20 text-error px-4 py-2 rounded-xl text-xs font-bold">忽略</button>
                   </div>
                 </div>
               </div>
            </article>

            <article className="glass-card p-5 rounded-2xl flex gap-4 hover:shadow-md transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-colors">
                <Plane size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-on-surface">航班动态变更</h4>
                  <span className="text-[10px] text-outline-variant font-medium">10:45</span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1">您前往苏黎世的 LX161 航班登机口已变更为 A22。起飞时间保持不变。</p>
              </div>
            </article>
          </>
        ) : (
          <>
            <article className="glass-card p-5 rounded-2xl flex gap-4 hover:shadow-md transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Wallet size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-on-surface">新的分账通知</h4>
                  <span className="text-[10px] text-outline-variant font-medium">09:12</span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1 Julian Vance 已在“京都之旅”中发起分账请求，您的份额为 ¥1,250.00。</p>
                <button className="mt-3 w-full bg-primary/10 text-primary py-2.5 rounded-xl text-xs font-bold hover:bg-primary/20 transition-all">
                  立即处理
                </button>
              </div>
            </article>

            <article className="glass-card p-5 rounded-2xl flex gap-4 hover:shadow-md transition-all cursor-pointer">
              <img className="w-12 h-12 rounded-full shrink-0 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxr3SDwvXvH8rJHMFXgPBJ_Pbh5jCYkb8ikvieF3vf0KqLs39L4YnN3jiDBKUNDLTJdoQiMfHj_5HeNA62cy72Viavb4XJ3HBQFZ2-keLU2cYRuD5Bl_3jtbl6wrCVcz00zhjLaCwjYGfT40Cum9oo10gHsUmD2p9wSCIePnrYYaMaNlDE3krkcUX7C3B8njpIe8TWARp-BZgrhYQETJJkIqYsAhZ2aosZ_-5UNIQrEEzsM4OpU-xZK0JZ6p3uHKhGNDsELRpy8Q4i" alt="Elena" />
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
