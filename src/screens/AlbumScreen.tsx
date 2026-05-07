import { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  PlusCircle 
} from 'lucide-react';
import { Screen } from '../types';

interface AlbumScreenProps {
  onNavigate: (s: Screen) => void;
}

export const AlbumScreen = ({ onNavigate }: AlbumScreenProps) => {
  const [syncing, setSyncing] = useState(false);

  const triggerSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 2000);
  };

  return (
    <div className="p-container-margin animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-on-surface">您的足迹</h2>
          <p className="text-on-surface-variant flex items-center gap-1.5 mt-1">
            <CheckCircle2 size={14} className="text-[#07C160]" />
            云端相册已同步至 12:45
          </p>
        </div>
        <button 
          onClick={triggerSync}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition-all shadow-lg ${syncing ? 'bg-primary/20 text-primary' : 'bg-primary text-on-primary shadow-primary/20 hover:scale-105 active:scale-95'}`}
        >
          <Sparkles size={18} className={syncing ? 'animate-spin' : ''} />
          {syncing ? '智能收录中...' : '智能收录'}
        </button>
      </div>

      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">精选回忆 (Highlights)</h3>
          <button onClick={() => onNavigate('gallery')} className="text-sm font-bold text-primary">查看全部</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar -mx-container-margin px-container-margin">
          {[
            { title: '京都锦市场', count: 12, img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800' },
            { title: '富士山脚下', count: 48, img: 'https://images.unsplash.com/photo-1493780474015-ba834ff0ce2f?auto=format&fit=crop&q=80&w=800' },
            { title: '阿马尔菲晚餐', count: 8, img: 'https://images.unsplash.com/photo-1534120247760-c44c3e4a62f1?auto=format&fit=crop&q=80&w=800' }
          ].map((item, i) => (
            <div key={i} onClick={() => onNavigate('gallery')} className="relative w-48 h-64 shrink-0 rounded-3xl overflow-hidden glass-card shadow-md group cursor-pointer hover:shadow-xl transition-all">
              <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-lg font-bold">{item.title}</p>
                <p className="text-xs opacity-70">{item.count} 张影像</p>
              </div>
              <div className="absolute top-3 right-3 text-white/50">
                <CheckCircle2 size={16} fill="currentColor" className="text-primary-container" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">旅行合辑</h3>
          <PlusCircle size={24} className="text-primary cursor-pointer hover:scale-110 transition-transform" onClick={() => onNavigate('create')} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { name: '日本秋风 (2023)', date: 'Nov 12', count: 124, img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=800' },
            { name: '瑞士雪山之旅', date: 'Jan 15', count: 86, img: 'https://images.unsplash.com/photo-1502404642581-79b8fd2a39b5?auto=format&fit=crop&q=80&w=800' },
            { name: '泰国普吉回忆', date: 'Jul 20', count: 215, img: 'https://images.unsplash.com/photo-1589394815804-c147da6ea6a4?auto=format&fit=crop&q=80&w=800' },
            { name: '周末郊外露营', date: 'Oct 05', count: 42, img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800' }
          ].map((album, i) => (
            <div key={i} onClick={() => onNavigate('gallery')} className="glass-card p-2 rounded-3xl hover:shadow-lg transition-all cursor-pointer group">
              <div className="relative h-32 rounded-2xl overflow-hidden mb-3">
                <img src={album.img} alt={album.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-on-surface">
                  {album.count}
                </div>
              </div>
              <div className="px-1 pb-1">
                <h4 className="font-bold text-on-surface text-sm line-clamp-1">{album.name}</h4>
                <p className="text-[10px] text-on-surface-variant font-medium">{album.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
