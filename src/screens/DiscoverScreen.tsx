import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  Umbrella, 
  Mountain, 
  Globe, 
  Compass 
} from 'lucide-react';
import { Screen } from '../types';

interface DiscoverScreenProps {
  onSearch: () => void;
  onNavigate: (s: Screen) => void;
}

export const DiscoverScreen = ({ onSearch, onNavigate }: DiscoverScreenProps) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'coastal' | 'mountain' | 'city'>('all');

  const categories = [
    { label: '全部', id: 'all' },
    { label: '沿海', id: 'coastal' },
    { label: '高山', id: 'mountain' },
    { label: '城市', id: 'city' },
  ];

  const AllStories = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
      {[
        { loc: '意大利，波西塔诺', author: 'Elena Rossi', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGbGO9Sn-FHLALUZ1SCe3Aq1HUDRSS5rm8pRPYwD0ji5Ui9_S98UZg01rVHBiCKyEAuX8NYz5PLt_7kKCQpOmfJp54M5hRm4aBYxedAWpy3oSva9OLLp5tcCTDCyPJMGwqredt-_uN_mfsiynjaqxYEiS6Oja6MA6uBjK7muZa2bxKpNlasNEKYbTy0c8xJGl82Hu0SD6clH5WbiFR6W56aZIjg1hr-m7iSAvdAl1Es8goRTcUqExTuTP9GSG9d1Lk7eOoe05TZhan', insight: '发现隐藏的柠檬园和避开主游客路线的秘密沙滩小径。' },
        { loc: '日本，京都', author: '佐藤健二', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDW3zDM9Pk4OG5fjYnJrZuO0r3_PUTG3duOyYUZe-rpju_GWn3rFZQ6j4fVDNDRsMw1hLNM1d9an_RsxPO5cXxUB-n41jfknj41ExPtW5ojQdkaJoHFGeETNiMZHtivfTKHKW04os6qVoiQJdBzw8luHOk8e-jfma6NQaovlT2zcE7Zjn2wwrhkegErdujtaYJwPj90fSitJEqyybh-L5YPu6kCVFcBcqkYqk1qWqILh0crEKiLU02bb7YOmJe5GxMoJ15VEDJalFhS', insight: '建议清晨前往岚山竹林，避开人流高峰。' },
        { loc: '美国，犹他州', author: 'Marcus Reed', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVHlixTxFDpwhwYQQodzQCgwsicee9EsEw9-eJYyb8hFEWdBjnODzNvVpkL_xd07qH9vj8jP72sx1LY2813cukeWMxE7nPRVkRN7lVuBzkw7QxcW4xoVU6ST2LIjNBsDztx3RXkHLNZ9LBtYKCmg9jGzF4lO2RVkRBNHIlCOr2xSzDYOyYMELc_c_M3AyNcPP4DghTeo5Ht44qK1tGenJgyC8Xfru0-8Gjf5B0oxQCRgODxxgAJ_J8rI13W7rV0SUL8pv1hopERfO-', insight: '最佳越野路线位于摩押北部。' },
        { loc: '马尔代夫', author: 'Sarah Jenkins', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5YLxKF4P46awZ7YWLdczeBof6gRV93Sa6wDpj_CWOjiWDcj2d6OEbSezs2W5SM-MHC356OccsUEpALRqm5ynLjGN1eNkK4FlTswgUxk3JCFUP4hzxQcuNb_By8_D6AnwtPeo25WEyjflwBtoisp649HkIolMC-OpJxSepjPSPp-t6ytSGkMoRVRGm6tYbdoZc-QNjpfhM95mkPwqWpCoatLYgezVIBL6Ru84EuBozwFex3SwqkAZRYajEJjHLmIRvBsxOV3khezLt', insight: '这里有丰富的可持续奢华之选。' }
      ].map((item, i) => (
        <div key={i} onClick={() => onNavigate('log_detail')} className="glass-card rounded-2xl overflow-hidden group cursor-pointer transition-transform duration-300 hover:-translate-y-1">
          <div className="relative">
            <img className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" src={item.img} alt={item.loc} />
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 bg-white/60 backdrop-blur-md rounded-full text-[10px] font-bold">
              <MapPin size={10} className="text-primary" />
              {item.loc}
            </div>
          </div>
          <div className="p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-full bg-primary/20" />
              <span className="text-[10px] font-medium text-on-surface-variant">{item.author}</span>
            </div>
            <p className="text-xs text-on-surface line-clamp-2">
              <span className="font-bold text-primary">AI 洞察: </span>{item.insight}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  const CoastalView = () => (
    <div className="space-y-8 mt-6">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-8 group relative overflow-hidden rounded-3xl h-[400px] shadow-lg">
          <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000" alt="Beach" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg inline-block mb-4 border border-white/20">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">阳光沙滩</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">马尔代夫蓝色天堂</h2>
            <p className="text-white/80 text-sm max-w-xl">沉浸在无尽的碧海蓝天中，体验极致的海岛慢生活。</p>
          </div>
        </div>
        <div className="md:col-span-4 group relative overflow-hidden rounded-3xl h-[400px] shadow-lg">
          <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1000" alt="Cliff" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg inline-block mb-4 border border-white/20">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">悬崖海景</span>
            </div>
            <h3 className="text-2xl font-bold text-white">阿马尔菲绝美海岸线</h3>
          </div>
        </div>
      </section>
      <section className="glass-card rounded-3xl p-8 border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-8 h-full bg-primary/5">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 text-primary font-bold">
            <Sparkles size={20} />
            <span className="text-sm">AI 智能规划</span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface mb-2">根据您的偏好定制沿海行程</h2>
          <p className="text-on-surface-variant text-sm">我们的AI助手正在为您分析全球最值得去的沿海目的地，只需一键即可生成专属计划。</p>
        </div>
        <button onClick={() => onNavigate('ai_planning')} className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2 active:scale-95">
          立即开启对话
          <ArrowRight size={20} />
        </button>
      </section>
    </div>
  );

  const MountainView = () => (
    <div className="space-y-8 mt-6">
      <section>
        <div className="relative overflow-hidden rounded-3xl h-64 mb-6 group shadow-lg">
          <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" alt="Alps" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
            <h2 className="text-4xl font-bold text-white mb-1">探索壮丽高山</h2>
            <p className="text-white/80">发现世界之巅的纯净美景与远足挑战</p>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div onClick={() => onNavigate('log_detail')} className="md:col-span-8 group relative overflow-hidden rounded-3xl h-[450px] shadow-lg cursor-pointer">
          <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1549117621-3957297e61da?auto=format&fit=crop&q=80&w=2000" alt="Hiker" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-8 flex flex-col justify-end">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-primary text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">深度游记</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">阿提拉斯：穿越阿尔卑斯山脉的孤独旅程</h3>
            <ArrowRight size={20} className="text-white" />
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-4">
           <div onClick={() => onNavigate('log_detail')} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-outline-variant h-full p-4 cursor-pointer group">
              <img className="w-full h-40 rounded-2xl object-cover mb-4 transition-transform group-hover:scale-105" src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800" alt="Guide" />
              <h4 className="text-lg font-bold mb-1">勃朗峰徒步指南</h4>
              <ArrowRight size={16} className="text-primary mt-2" />
           </div>
        </div>
      </section>
    </div>
  );

  const CityView = () => (
    <div className="space-y-8 mt-6">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div onClick={() => onNavigate('log_detail')} className="md:col-span-8 group relative overflow-hidden rounded-3xl h-[400px] shadow-lg cursor-pointer">
          <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?auto=format&fit=crop&q=80&w=2000" alt="Shanghai" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <div className="flex items-center gap-1.5 mb-2 text-white/80">
              <MapPin size={14} />
              <span className="text-xs font-bold uppercase tracking-wider">上海 · 外滩</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">魔都幻影：在外滩遇见未来与过去的交汇</h2>
          </div>
        </div>
        <div onClick={() => onNavigate('log_detail')} className="md:col-span-4 group relative overflow-hidden rounded-3xl h-[400px] shadow-lg cursor-pointer">
          <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1000" alt="Tokyo" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
             <h3 className="text-2xl font-bold text-white">霓虹深处：新宿夜晚的赛博朋克漫步</h3>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="p-container-margin animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col gap-4 mb-8">
        <h2 className="text-4xl font-bold text-on-surface">发现</h2>
        <p className="text-on-surface-variant">探索来自 WanderWise 社区的旅行日志。</p>
        <div className="relative mt-2 cursor-pointer" onClick={onSearch}>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
          <input className="w-full bg-surface-container-low border-none rounded-full py-3.5 pl-12 pr-6 font-medium text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none glass-card pointer-events-none" placeholder="搜索目的地、创作者..." type="text" readOnly />
        </div>
      </div>

      <div className="flex gap-2.5 overflow-x-auto pb-4 hide-scrollbar -mx-container-margin px-container-margin sticky top-0 bg-white/5 z-20 backdrop-blur-sm pt-2">
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-6 py-2.5 rounded-full font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
              activeCategory === cat.id 
                ? 'bg-primary text-on-primary shadow-lg shadow-primary/20 border-transparent' 
                : 'bg-white border border-outline-variant/30 text-on-surface-variant hover:bg-surface-container hover:text-primary hover:border-primary/30'
            }`}
          >
            {cat.id === 'coastal' && <Umbrella size={16} fill={activeCategory === 'coastal' ? 'white' : 'none'} />}
            {cat.id === 'mountain' && <Mountain size={16} fill={activeCategory === 'mountain' ? 'white' : 'none'} />}
            {cat.id === 'city' && <Globe size={16} fill={activeCategory === 'city' ? 'white' : 'none'} />}
            {cat.id === 'all' && <Compass size={16} fill={activeCategory === 'all' ? 'white' : 'none'} />}
            {cat.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {activeCategory === 'all' && <AllStories />}
          {activeCategory === 'coastal' && <CoastalView />}
          {activeCategory === 'mountain' && <MountainView />}
          {activeCategory === 'city' && <CityView />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
