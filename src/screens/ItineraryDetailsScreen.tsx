import { 
  Bell, 
  Footprints, 
  Sun, 
  MapPin, 
  Camera, 
  Utensils, 
  Star, 
  ChevronRight, 
  Navigation, 
  Share2, 
  Heart 
} from 'lucide-react';
import { Header } from '../components/Header';

interface ItineraryDetailsScreenProps {
  onBack: () => void;
}

export const ItineraryDetailsScreen = ({ onBack }: ItineraryDetailsScreenProps) => {
  return (
    <div className="h-full min-h-screen bg-surface animate-in slide-in-from-right duration-500 pb-32">
      <Header title="Plan" showBack onBack={onBack} actionIcon={Bell} onAction={() => {}} />
      
      <main className="mt-6 px-container-margin max-w-5xl mx-auto space-y-8">
        <section className="relative h-[400px] rounded-[2rem] overflow-hidden shadow-lg border border-outline-variant/30">
          <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Map" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-4">
            <div className="glass-card flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/40 shadow-xl bg-white/80">
              <Footprints size={24} className="text-primary" />
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">预计时间</p>
                <p className="text-xl font-bold text-primary">45 分钟</p>
              </div>
            </div>
            <div className="glass-card flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/40 shadow-xl bg-white/80">
              <Sun size={24} className="text-primary" />
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">天气预报</p>
                <p className="text-xl font-bold text-primary">72°F 晴朗</p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-outline-variant/30 space-y-8 shadow-sm">
              <h3 className="text-2xl font-bold text-primary">路线详情</h3>
              <div className="space-y-6">
                {[
                  { title: '起点: 代代木公园入口', desc: '从正门出发，沿林荫道向西行驶。', icon: MapPin, active: true },
                  { title: '拍照位: 樱花桥', desc: '在此处停留约 5 分钟，是拍摄公园全景的最佳角度。', icon: Camera },
                  { title: '终点: Little Nap Coffee Stand', desc: '在这里享受一杯精致的手冲咖啡，结束您的散步。', icon: Utensils }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 items-start relative">
                    <div className="flex flex-col items-center shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm z-10 ${step.active ? 'bg-primary' : 'bg-surface-variant text-primary ring-1 ring-primary/10'}`}>
                        <step.icon size={20} />
                      </div>
                      {i < 2 && <div className="w-0.5 h-16 bg-surface-variant absolute top-10 left-5"></div>}
                    </div>
                    <div className="pt-1">
                      <h4 className="font-bold text-on-surface">{step.title}</h4>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-8">
            <div className="bg-primary text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
               <div className="relative z-10 space-y-4">
                 <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">今日天气</p>
                 <div className="flex items-center justify-between">
                   <h4 className="text-5xl font-bold">72°F</h4>
                   <Sun size={48} fill="white" className="opacity-80" />
                 </div>
                 <p className="text-sm leading-relaxed">完美的散步天气。空气湿度 45%，建议穿着轻便的亚麻衬衫。</p>
               </div>
               <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            <div className="bg-surface-container-low rounded-[2rem] overflow-hidden border border-outline-variant/30 group shadow-sm">
               <div className="h-48 relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="Spot" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary flex items-center gap-1 shadow-sm">
                    <Star size={12} fill="currentColor" />
                    建议打卡
                  </div>
                  <div className="absolute bottom-4 left-6 text-white font-bold">最佳摄影位: 极简主义长廊</div>
               </div>
            </div>

            <div className="bg-white p-4 rounded-[2rem] border border-outline-variant/30 flex items-center gap-4 shadow-sm">
               <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=200" className="w-20 h-20 rounded-2xl object-cover ring-1 ring-black/5" alt="Cafe" />
               <div className="flex-1">
                 <h4 className="font-bold text-on-surface">Little Nap Coffee</h4>
                 <p className="text-[10px] text-on-surface-variant font-bold">推荐: 冰酿咖啡</p>
                 <div className="flex gap-0.5 mt-1 text-primary">
                   {[1,2,3,4,5].map(s => <Star key={s} size={10} fill="currentColor" />)}
                 </div>
               </div>
               <ChevronRight size={20} className="text-secondary" />
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 z-50 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto bg-white/90 backdrop-blur-xl border border-white/30 rounded-full shadow-2xl p-2 flex items-center gap-2">
          <button className="flex-1 bg-primary text-white font-bold h-12 rounded-full flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20">
            <Navigation size={20} />
            开始导航
          </button>
          <button className="w-12 h-12 bg-surface-container text-primary rounded-full flex items-center justify-center hover:bg-surface-container-high transition-colors shadow-sm">
            <Share2 size={20} />
          </button>
          <button className="w-12 h-12 bg-surface-container text-primary rounded-full flex items-center justify-center hover:bg-surface-container-high transition-colors shadow-sm">
            <Heart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
