import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  Zap, 
  Image as ImageIcon, 
  Sparkles, 
  CheckCircle2, 
  Utensils, 
  Plane, 
  Check 
} from 'lucide-react';

interface ExpenseScannerScreenProps {
  onBack: () => void;
  onConfirm: () => void;
}

export const ExpenseScannerScreen = ({ onBack, onConfirm }: ExpenseScannerScreenProps) => {
  const [scanning, setScanning] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' }, 
            audio: false 
          });
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        }
      } catch (err) {
        console.error("Camera access failed", err);
      }
    };

    startCamera();
    
    const timer = setTimeout(() => setScanning(false), 3000);
    
    return () => {
      clearTimeout(timer);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="h-full min-h-screen bg-black text-on-surface overflow-hidden flex flex-col relative antialiased">
      <header className="absolute top-0 w-full z-50 flex justify-between items-center px-container-margin py-6">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-sm">
          <X size={24} />
        </button>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-sm">
            <Zap size={20} />
          </button>
          <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-sm">
            <ImageIcon size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 relative w-full h-full">
        {/* Real Camera Preview */}
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover" 
          style={{ opacity: scanning ? 1 : 0.6, transition: 'opacity 0.5s' }}
        />
        
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-3/4 aspect-[3/4] border-2 border-white/30 rounded-2xl relative">
            <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
            <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
            <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl" />
            
            {!scanning && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute top-1/4 left-1/4 w-1/2 h-16 bg-primary-container/30 border border-primary/50 rounded-xl flex items-center justify-center backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 bg-primary px-3 py-1.5 rounded-full shadow-lg">
                  <Sparkles size={14} className="text-white" />
                  <span className="text-xs font-bold text-white">Lunch - ¥120</span>
                </div>
              </motion.div>
            )}

            {scanning && (
              <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 w-full h-0.5 bg-primary/80 shadow-[0_0_15px_3px_rgba(72,103,48,0.5)]" 
              />
            )}
          </div>
        </div>

        <div className="absolute bottom-1/4 w-full text-center pointer-events-none">
          <p className="text-sm font-bold text-white/90 drop-shadow-lg">请将小票置于框内</p>
        </div>
      </main>

      {!scanning && (
        <motion.div 
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          className="absolute bottom-0 w-full bg-surface-container-lowest rounded-t-[2.5rem] shadow-2xl z-40 pb-10 pt-4 px-container-margin"
        >
          <div className="w-12 h-1.5 bg-surface-variant rounded-full mx-auto mb-8" />
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-on-surface">确认详情</h2>
            <div className="flex items-center gap-2 bg-primary-container/20 text-primary px-4 py-1.5 rounded-full">
              <CheckCircle2 size={16} />
              <span className="text-[10px] font-bold uppercase tracking-wider">AI 已提取</span>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-on-surface-variant">¥</span>
              <input className="bg-transparent border-none outline-none text-5xl font-bold text-on-surface w-full p-0 focus:ring-0" defaultValue="120.00" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center gap-3 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30 text-left">
                <div className="w-10 h-10 rounded-xl bg-tertiary-container/30 flex items-center justify-center text-tertiary">
                  <Utensils size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-on-surface-variant font-bold">类别</p>
                  <p className="text-sm font-bold text-on-surface">餐饮</p>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30 text-left">
                <div className="w-10 h-10 rounded-xl bg-primary-container/30 flex items-center justify-center text-primary">
                  <Plane size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-on-surface-variant font-bold">行程</p>
                  <p className="text-sm font-bold text-on-surface truncate">京都 2024</p>
                </div>
              </button>
            </div>
          </div>

          <button onClick={onConfirm} className="w-full bg-primary hover:bg-primary/90 text-on-primary py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            <Check size={20} />
            确认记账
          </button>
        </motion.div>
      )}
    </div>
  );
};
