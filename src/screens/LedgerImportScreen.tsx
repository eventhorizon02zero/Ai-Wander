import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  FileText
} from 'lucide-react';

interface LedgerImportScreenProps {
  onBack: () => void;
  onImportComplete: () => void;
}

export const LedgerImportScreen = ({ onBack, onImportComplete }: LedgerImportScreenProps) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleConnect = (platform: string) => {
    // In a real web environment, we'd trigger an OAuth flow or a file picker
    // Since direct "bill export" API doesn't exist for web, we use file import
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startAnalysis();
    }
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    // Simulate AI processing the real file
    setTimeout(() => {
      setStep(2);
      setAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="h-full min-h-screen bg-surface animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept=".csv,.pdf,.jpg,.png" 
        onChange={onFileChange}
      />
      
      <header className="p-6 flex items-center gap-4 border-b border-surface-variant/30 sticky top-0 bg-white/80 backdrop-blur-xl z-40">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-primary/5 text-primary transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-on-surface">账单智能导入</h1>
      </header>

      <main className="p-container-margin pt-8 max-w-2xl mx-auto flex flex-col items-center">
        {step === 1 && (
          <div className="w-full space-y-10 text-center animate-in fade-in duration-500">
            <div className="space-y-4">
              <div className="w-24 h-24 bg-primary/10 rounded-[2.5rem] flex items-center justify-center text-primary mx-auto shadow-sm">
                <Search size={40} />
              </div>
              <h2 className="text-3xl font-black text-on-surface">自动同步支出</h2>
              <p className="text-on-surface-variant font-medium leading-relaxed">上传您的账单文件或截图，AI 将自动识别行程相关的支出并进行智能分类。</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                { name: 'WeChat Pay 微信支付', color: 'bg-[#07C160]', sub: '点击上传导出的账单 (CSV/截图)' },
                { name: 'Alipay 支付宝', color: 'bg-[#1677FF]', sub: '点击上传导出的账单 (CSV/截图)' }
              ].map((plat, i) => (
                <button 
                  key={i} 
                  onClick={() => handleConnect(plat.name)} 
                  disabled={analyzing} 
                  className="relative group overflow-hidden p-8 rounded-[2rem] border border-outline-variant/30 bg-white hover:border-primary transition-all text-left shadow-sm active:scale-[0.98]"
                >
                  <div className={`absolute top-0 right-0 w-24 h-full ${plat.color} opacity-[0.03] group-hover:opacity-[0.08] transition-all`} />
                  <div className="flex justify-between items-center relative z-10">
                    <div>
                      <h3 className="text-xl font-black text-on-surface">{plat.name}</h3>
                      <p className="text-xs text-on-surface-variant font-bold mt-1 uppercase tracking-widest">{plat.sub}</p>
                    </div>
                    <FileText size={24} className="text-outline-variant group-hover:text-primary transition-colors group-hover:translate-x-1" />
                  </div>
                </button>
              ))}
            </div>

            {analyzing && (
              <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-8 gap-8">
                <div className="relative">
                  <div className="w-32 h-32 border-4 border-primary/20 rounded-full animate-spin border-t-primary" />
                  <Sparkles size={40} className="absolute inset-0 m-auto text-primary animate-pulse" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-black text-on-surface">正在连接并分析</h3>
                  <p className="text-on-surface-variant font-bold animate-pulse">AI 正在识别京都行程相关的消费记录...</p>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-8 animate-in slide-in-from-bottom-8 duration-700">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white mx-auto shadow-2xl shadow-primary/20 scale-110">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl font-black text-on-surface">分析完成！</h2>
              <p className="text-on-surface-variant font-bold uppercase tracking-widest text-sm">AI 为您筛选了 12 笔潜在行程支出</p>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-outline-variant/30 overflow-hidden shadow-xl">
              <div className="p-8 bg-surface-container-low border-b border-outline-variant/30 flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">识别总额</p>
                  <p className="text-4xl font-black text-primary">¥ 3,420.50</p>
                </div>
                <span className="text-xs font-bold text-on-surface-variant">2023.11.12 - 至今</span>
              </div>
              
              <div className="divide-y divide-outline-variant/10">
                {[
                  { name: '7-Eleven Kyoto', category: '餐饮', amount: '¥ 42.00', date: '今日 08:30' },
                  { name: 'Kyoto Subway', category: '交通', amount: '¥ 12.50', date: '昨日 19:45' },
                  { name: 'Ichiran Ramen', category: '餐饮', amount: '¥ 120.00', date: '昨日 12:30' }
                ].map((item, i) => (
                  <div key={i} className="p-6 flex justify-between items-center group hover:bg-primary/5 transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <div>
                        <h4 className="font-bold text-on-surface">{item.name}</h4>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-0.5">{item.date} • {item.category}</p>
                      </div>
                    </div>
                    <span className="font-black text-on-surface">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={onImportComplete} className="w-full bg-primary text-on-primary py-5 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
               立即确认导入
               <ArrowRight size={24} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
