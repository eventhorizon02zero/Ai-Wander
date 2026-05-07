import { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Utensils, 
  Route, 
  CloudSun, 
  CheckCircle2, 
  Star, 
  Sun 
} from 'lucide-react';

interface AIPlanningScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

export const AIPlanningScreen = ({ onBack, onComplete }: AIPlanningScreenProps) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="h-full min-h-screen bg-surface flex flex-col relative overflow-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* Ambient Background Layer */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-surface via-primary-fixed/20 to-surface-container pointer-events-none"></div>
      
      {/* Header */}
      <header className="relative z-20 w-full px-container-margin py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">Plan</div>
        <button onClick={onBack} className="px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white/40 text-on-surface-variant font-medium hover:bg-white/80 transition-colors shadow-sm">
          取消
        </button>
      </header>

      {/* Main Canvas */}
      <main className="flex-1 flex flex-col items-center justify-center p-container-margin relative w-full max-w-4xl mx-auto z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-on-surface mb-2 tracking-tight">定制您的专属旅程</h1>
          <p className="text-lg text-on-surface-variant opacity-80">AI 规划师正在为您探索最佳方案...</p>
        </div>

        {/* Central AI Visualization */}
        <div className="relative flex items-center justify-center mb-20 mt-8 w-full max-w-md h-64">
          <div className="absolute w-64 h-64 bg-primary/10 rounded-full blur-[50px] animate-pulse"></div>
          <div className="absolute w-40 h-40 bg-primary-container/30 rounded-full blur-[20px] animate-pulse delay-75"></div>
          
          <div className="relative z-10 w-24 h-24 bg-white/80 backdrop-blur-2xl border-2 border-white/60 rounded-full flex items-center justify-center shadow-xl">
             <Sparkles size={40} className="text-primary animate-bounce-slow" />
          </div>

          {/* Floating Bubbles */}
          <div className="absolute top-4 -left-12 bg-white/70 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/50 shadow-lg flex items-center gap-2 z-20 animate-float">
            <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center">
              <Utensils size={14} className="text-primary" />
            </div>
            <span className="text-xs font-bold text-on-surface">正在搜索当地美食...</span>
          </div>

          <div className="absolute top-16 -right-8 bg-white/70 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/50 shadow-lg flex items-center gap-2 z-20 animate-float delay-1000">
            <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center">
              <Route size={14} className="text-tertiary" />
            </div>
            <span className="text-xs font-bold text-on-surface">匹配最佳路径...</span>
          </div>

          <div className="absolute bottom-4 left-0 bg-white/70 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/50 shadow-lg flex items-center gap-2 z-20 animate-float delay-500">
            <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center">
              <CloudSun size={14} className="text-secondary" />
            </div>
            <span className="text-xs font-bold text-on-surface">预测天气趋势...</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="w-full max-w-2xl flex flex-col gap-4">
          <div className="flex items-center gap-2 px-2">
            <CheckCircle2 size={18} className="text-primary" />
            <h3 className="text-sm font-bold text-on-surface-variant">初步发现亮点</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-xl p-3 shadow-sm flex flex-col gap-3 relative overflow-hidden">
              <div className="w-full h-28 bg-surface-container rounded-lg overflow-hidden relative">
                <img alt="Dining" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjIQzeWdR1hNLiVLtPX1qO7RjhqwCj6mDKGvZhsIRm0205Fi75Xz6IE5v4do5khpsNmLES_hWNxe9YHxgUkjhNoRiK2btqZjP1FTh6vvkaFQB24F3n7BvRF-OvufNw3ebMu4dP5b89F0hXu3v0B_wZzAfX500DAqyBNf3cayK2MSPTE9_U2B0ksqhSILfNcNETQsMeLZCb3wEJ8sPfxCBd71P-PZbl2N65ZIDycHt3fpCQojlMrgQ0lNVvQeO7PQZXkLBWm8MApHQm" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/30 backdrop-blur-md px-2 py-1 rounded-full">
                  <Star size={12} className="text-primary-container" fill="currentColor" />
                  <span className="text-[10px] font-bold text-white">4.9 推荐</span>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-on-surface">米其林景观餐厅</h4>
                <p className="text-[10px] text-on-surface-variant opacity-80 mt-1 line-clamp-1">已为您预留黄金时段景观位</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-xl p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Sun size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface mb-1">天气完美契合</h4>
                  <p className="text-[10px] text-on-surface-variant opacity-80">行程期间全天晴朗，温度适宜户外步行。已自动调整为阳光路线。</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '80%' }}
                    transition={{ duration: 4 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
                <span className="text-[10px] font-bold text-primary">匹配度 92%</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
