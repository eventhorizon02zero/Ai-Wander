import { 
  Settings, 
  Sparkles, 
  Utensils, 
  Camera 
} from 'lucide-react';
import { Header } from '../components/Header';
import { Trip } from '../types';

interface ItineraryScreenProps {
  onBack: () => void;
  onDetail: () => void;
  onSettings: () => void;
  tripId: string | null;
  trips: Trip[];
}

export const ItineraryScreen = ({ onBack, onDetail, onSettings, tripId, trips }: ItineraryScreenProps) => {
  const currentTrip = trips.find(t => t.id === tripId) || trips[0];

  return (
    <div className="animate-in slide-in-from-right duration-500 pb-20">
      <Header title="行程安排" showBack onBack={onBack} actionIcon={Settings} onAction={onSettings} />
      <div className="p-container-margin flex flex-col gap-8">
        {/* Hero */}
        <section onClick={onDetail} className="relative h-64 rounded-2xl overflow-hidden shadow-lg cursor-pointer group">
          <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={currentTrip.img} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <p className="text-[10px] uppercase tracking-widest opacity-80 mb-1">{currentTrip.status}的行程</p>
            <h2 className="text-3xl font-bold">{currentTrip.title}</h2>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex avatar-stack">
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=a" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?u=b" />
              </div>
              <span className="text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-bold border border-white/20">{currentTrip.duration}</span>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-primary" size={24} />
            今日行程
          </h3>
          
          <div className="relative pl-8 space-y-12 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-primary/20">
            {/* Card 1 */}
            <div className="relative">
              <div className="absolute -left-9 top-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-background">
                <Utensils size={16} />
              </div>
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-primary uppercase font-bold tracking-widest">09:00 AM</span>
                    <h4 className="text-xl font-bold text-on-surface">在 Chez Vigna 吃早餐</h4>
                  </div>
                </div>
                <p className="text-on-surface-variant text-sm">以其柠檬点心和手工咖啡而闻名。预约已确认。</p>
              </div>
            </div>

            {/* AI Helper */}
            <div className="relative">
              <div className="absolute -left-9 top-1 w-8 h-8 rounded-full bg-tertiary flex items-center justify-center text-white ring-4 ring-background shadow-lg shadow-tertiary/30">
                <Sparkles size={16} />
              </div>
              <div className="glass-card p-6 rounded-2xl border-tertiary/20 bg-gradient-to-br from-tertiary/5 to-primary/5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-tertiary">AI 规划师</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                </div>
                <p className="text-on-surface text-sm font-medium italic">“下午3点预计有雷雨。建议将悬崖徒步改为参观圣安德烈大教堂及其古老地穴。”</p>
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 bg-primary text-on-primary py-2.5 rounded-full text-xs font-bold shadow-md">接受更改</button>
                  <button className="px-5 border border-outline/20 rounded-full text-xs font-bold">详情</button>
                </div>
              </div>
            </div>

            {/* Photo Goal */}
            <div className="relative">
              <div className="absolute -left-9 top-1 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white ring-4 ring-background">
                <Camera size={16} />
              </div>
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">14:30 PM</span>
                    <h4 className="text-xl font-bold text-on-surface">悬崖摄影</h4>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <img className="h-20 w-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjrztOZNNyVKZVdmOFgX1JV9qlx73JxBJjNJ3jWup3MhrKtNBF33545ipgzB2e1FxnghBSXUAJuvpg8Aco8scSXge0tOMAth00LWyTLkV2DjovhILjdZq89vaRjVXaxiHO4xtECqHhYqt3D95CbZtC1YD5b6ylVVgQONNa-lbt7xMrZD4eLYB3GebVz6FLR7CZgjM1112Mcbmwy5L3JM5We-iVLY-m-7TjNEIMlcpap2w2hrXGaycohErWdGIALjCsqPqqPwAsjZb_" />
                  <img className="h-20 w-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpEYF8gal9L1lIT9eZGaUJHsE5gm6faDiurFJ-Swp4b3RY3l5Hbr9S4xnCndzXMzTTT7iaIeJ2S52TEL0aETR3gKenJ1hVrUV-8pp9ZUzVOmQr4sar9_ndD_gqgD0qcaZZEKQZYxjoSAqnqMkdEbx0x-fgOjvYP7rrG8cnAlWG4FdtSxdbmXDj-VUCunlFHomm97eEWoe0_yqoRLfBgiJucGaZUoUfDFEeh_LOUEtNGaVcKKiWNqbb5o2gG2mk-HjuvTnuX6Drp5xd" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
