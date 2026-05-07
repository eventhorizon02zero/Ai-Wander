import { 
  Bell, 
  Trash2, 
  PlusCircle, 
  RotateCw, 
  FileText, 
  Ticket, 
  Wifi, 
  ChevronRight 
} from 'lucide-react';
import { Header } from '../components/Header';

interface OfflineDownloadsScreenProps {
  onBack: () => void;
}

export const OfflineDownloadsScreen = ({ onBack }: OfflineDownloadsScreenProps) => {
  return (
    <div className="h-full min-h-screen bg-surface animate-in slide-in-from-bottom-4 duration-500 pb-24">
      <Header title="离线下载" showBack onBack={onBack} actionIcon={Bell} onAction={() => {}} />
      
      <main className="p-container-margin space-y-6">
        <section className="glass-card p-6 rounded-2xl border border-white/30 shadow-sm">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h2 className="text-sm font-medium text-on-surface-variant mb-1">存储空间占用</h2>
              <p className="text-3xl font-bold text-primary">2.4 <span className="text-xl">GB</span> <span className="text-sm text-on-surface-variant font-normal ml-2">/ 64 GB</span></p>
            </div>
            <button className="px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-full hover:bg-primary/20 transition-all flex items-center gap-1">
              <Trash2 size={14} />
              一键清理
            </button>
          </div>
          <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden flex">
            <div className="h-full bg-primary w-[15%]" title="Maps"></div>
            <div className="h-full bg-secondary w-[8%]" title="Itinerary"></div>
            <div className="h-full bg-outline-variant w-[2%]" title="Others"></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-[10px] text-on-surface-variant">地图包 (1.8 GB)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <span className="text-[10px] text-on-surface-variant">行程资料 (0.5 GB)</span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">离线地图</h3>
            <button className="text-primary text-xs font-bold flex items-center gap-1">
              <PlusCircle size={14} />
              添加新区域
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[
              { city: '东京, 日本', size: '842 MB', date: '2024.05.12', status: '已更新', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800' },
              { city: '巴黎, 法国', size: '1.2 GB', date: '2024.03.20', status: '待更新', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800' }
            ].map((item, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl bg-white border border-outline-variant/30 hover:shadow-md transition-all">
                <div className="h-24 relative">
                  <img className="w-full h-full object-cover" src={item.img} alt={item.city} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-4 text-white font-bold text-sm">{item.city}</div>
                  <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${item.status === '已更新' ? 'bg-white/90 text-primary' : 'bg-primary text-white'}`}>
                    {item.status}
                  </div>
                </div>
                <div className="p-3 flex justify-between items-center">
                  <p className="text-[10px] text-on-surface-variant">{item.size} • {item.date}</p>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors">
                      <RotateCw size={16} />
                    </button>
                    <button className="p-2 hover:bg-error/10 rounded-full text-error transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-bold">行程资料</h3>
          <div className="space-y-3">
            {[
              { name: '2024 夏季北海道自驾游手册', desc: 'PDF • 42 MB • 已下载', icon: FileText },
              { name: '巴黎所有预订确认单 (PDF)', desc: 'PDF • 12 MB • 已下载', icon: Ticket }
            ].map((doc, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-outline-variant/20 hover:bg-white transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <doc.icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate">{doc.name}</h4>
                  <p className="text-[10px] text-on-surface-variant font-medium">{doc.desc}</p>
                </div>
                <ChevronRight size={16} className="text-outline group-hover:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>
        </section>

        <section className="p-4 bg-white rounded-2xl border border-outline-variant/20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-on-surface-variant">
              <Wifi size={20} />
              <span className="text-sm font-bold">仅在 Wi-Fi 下下载</span>
            </div>
            <div className="w-10 h-5 bg-primary rounded-full relative">
              <div className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-on-surface-variant">
              <RotateCw size={20} />
              <span className="text-sm font-bold">自动更新已下载包</span>
            </div>
            <div className="w-10 h-5 bg-outline-variant rounded-full relative">
              <div className="absolute top-1 left-1 w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
