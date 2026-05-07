import { 
  MoreVertical, 
  Users, 
  UserPlus, 
  Settings, 
  AlertTriangle, 
  Archive, 
  Trash2 
} from 'lucide-react';
import { Header } from '../components/Header';

interface TripSettingsScreenProps {
  onBack: () => void;
}

export const TripSettingsScreen = ({ onBack }: TripSettingsScreenProps) => {
  return (
    <div className="h-full min-h-screen bg-surface pb-32 animate-in slide-in-from-right duration-500">
      <Header title="行程设置" showBack onBack={onBack} actionIcon={MoreVertical} onAction={() => {}} />
      <main className="max-w-3xl mx-auto px-container-margin pt-6 space-y-8">
        <section className="relative w-full h-48 rounded-3xl overflow-hidden shadow-lg border border-surface-variant">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA1u02RQ-MhHKdIKGxDsEefwqHfjN11F2SoEMweQRfDtErfOG1zGoLkl4SZ8hQFdIGN1PIohX5tWRooZxvHtpLCHdUBdP3VbbDWH7zSA71lfJAZCLlmStlsVyqTzv2inG7HZj0Ep_qATPDszlSvZFlO5Yz70x6pjgHIZkzZmHX84kXlj30UKqcLiEk-fJTvvWaFU3SteY0H7aYyfb6ipNFW3KhthdrcCjTaosA-00yEyCwUcXWmNEqh1m7zZ0cDiSHHpLk5JtxStZ65')" }} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h2 className="text-3xl font-bold text-white">京都秋枫纪行</h2>
            <p className="text-white/80 mt-1 font-medium">11月12日 - 11月18日 • 7 天</p>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-surface-variant shadow-sm space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Users size={20} className="text-primary" />
            协作成员
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-surface-container-highest overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-white bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-xs">+2</div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl font-bold text-sm hover:bg-primary/20 transition-all">
              <UserPlus size={18} />
              邀请好友
            </button>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-surface-variant shadow-sm overflow-hidden divide-y divide-surface-variant/30">
          <div className="p-6">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <Settings size={20} className="text-primary" />
              偏好设置
            </h3>
            <div className="space-y-8">
              {[
                { title: '开启行程共享', desc: '允许拥有链接的人查看此行程', active: true },
                { title: '离线地图同步', desc: '自动下载行程相关区域地图', active: true },
                { title: '智能预警推送', desc: '行程变更和恶劣天气及时提醒', active: false }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex-1 pr-8">
                    <p className="font-bold text-on-surface">{item.title}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{item.desc}</p>
                  </div>
                  <button className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${item.active ? 'bg-primary' : 'bg-surface-variant'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${item.active ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-surface-variant shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-error flex items-center gap-2">
            <AlertTriangle size={20} />
            危险操作
          </h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 rounded-2xl border border-outline-variant hover:bg-surface-container transition-all">
              <span className="font-bold text-on-surface">归档行程</span>
              <Archive size={18} className="text-on-surface-variant" />
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-2xl border border-error/20 bg-error/5 hover:bg-error/10 transition-all">
              <span className="font-bold text-error">删除行程</span>
              <Trash2 size={18} className="text-error" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
