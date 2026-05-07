import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Plane, 
  Calendar, 
  MoreVertical, 
  CheckCircle2, 
  Archive, 
  ArrowRight 
} from 'lucide-react';
import { Screen, Trip, Notification } from '../types';

interface HomeScreenProps {
  onNavigate: (s: Screen, id?: string) => void;
  onBell: () => void;
  trips: Trip[];
  notifications: Notification[];
}

export const HomeScreen = ({ onNavigate, onBell, trips, notifications }: HomeScreenProps) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const getCount = (index: number) => trips.filter(t => t.tab_index === index).length;
  const hasUnread = notifications.some(n => n.is_unread);

  const formatDateRange = (start: string, end: string) => {
    if (!start) return '待定';
    const s = new Date(start).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' });
    const e = end ? new Date(end).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }) : '';
    return e ? `${s} - ${e}` : s;
  };

  return (
    <div className="flex flex-col gap-6 p-container-margin animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <section className="flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-on-surface">我的行程</h2>
          <button onClick={onBell} className="p-2 rounded-full hover:bg-primary/5 text-primary relative">
            {hasUnread && <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-error rounded-full border-2 border-white" />}
            <Bell size={24} />
          </button>
        </div>
        <p className="text-on-surface-variant">管理您的所有旅行计划，随时准备下一次出发。</p>
      </section>

      <nav className="flex items-center gap-2 border-b border-outline-variant/30 pb-2 overflow-x-auto hide-scrollbar">
        {[
          { label: '进行中', count: getCount(0) },
          { label: '即将开始', count: getCount(1) },
          { label: '已结束', count: getCount(2) }
        ].map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-full font-bold whitespace-nowrap transition-all duration-300 ${
              activeTab === i 
                ? 'bg-primary text-on-primary shadow-md' 
                : 'bg-transparent text-on-surface-variant hover:text-primary hover:bg-primary/5'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </nav>

      <section className="flex flex-col gap-4 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-4"
          >
            {trips
              .filter(item => item.tab_index === activeTab)
              .map(item => (
                <article key={item.id} onClick={() => onNavigate('itinerary', item.id)} className="group glass-card rounded-3xl overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-all duration-300 cursor-pointer border border-white/20">
                  <div className="relative w-full md:w-48 h-40 md:h-auto shrink-0 overflow-hidden">
                    <img alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={item.image_url || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'} />
                  </div>
                  <div className="p-5 flex flex-col justify-between flex-grow gap-4">
                    <div className="flex justify-between items-start">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold gap-1 uppercase tracking-wider ${
                        item.status === '进行中' ? 'bg-primary-container text-on-primary-container' : 
                        item.status === '即将开始' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-variant text-on-surface-variant'
                      }`}>
                        {item.status === '进行中' ? <Plane size={12} /> : item.status === '即将开始' ? <Calendar size={12} /> : <CheckCircle2 size={12} />}
                        {item.status}
                      </span>
                      <button className="text-outline hover:text-primary transition-colors" onClick={(e) => { e.stopPropagation(); alert('菜单已开启'); }}>
                        <MoreVertical size={20} />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-on-surface mb-1">{item.title}</h3>
                      <div className="mt-2 flex items-center gap-2 text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">
                        <Calendar size={14} />
                        <span>{formatDateRange(item.start_date, item.end_date)}</span>
                        <span className="opacity-30 mx-1">•</span>
                        <span>{item.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex -space-x-2">
                        {[1, 2].map(i => (
                          <img key={i} className="w-8 h-8 rounded-full border-2 border-white object-cover" src={`https://i.pravatar.cc/150?u=u-${i}`} alt="Mate" />
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-surface-variant flex items-center justify-center text-[8px] font-bold">+2</div>
                      </div>
                      <button className="text-primary font-bold text-xs hover:underline flex items-center gap-1 active:scale-95 transition-all">
                        查看详情 <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))
            }
            {trips.filter(item => item.tab_index === activeTab).length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-on-surface-variant opacity-60">
                <Archive size={48} className="mb-4" />
                <p>暂无此类行程</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};
