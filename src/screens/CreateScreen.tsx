import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CheckCircle2, 
  Image as ImageIcon, 
  Camera, 
  MapPin, 
  Users, 
  NotebookPen, 
  LayoutGrid, 
  ChevronRight, 
  Globe, 
  Mic, 
  PlusCircle, 
  Sparkles 
} from 'lucide-react';
import { Trip } from '../types';

interface CreateScreenProps {
  onClose: () => void;
  onPublish: (trip: Partial<Trip>) => Promise<void>;
}

export const CreateScreen = ({ onClose, onPublish }: CreateScreenProps) => {
  const [publishing, setPublishing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showWhoModal, setShowWhoModal] = useState(false);
  const [content, setContent] = useState('');
  
  const [cameraActive, setCameraActive] = useState(false);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('抱歉，您的浏览器不支持摄像头访问');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (err: any) {
      alert(`无法访问摄像头: ${err.message}`);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      alert('抱歉，您的浏览器不支持地理位置获取');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        alert(`地理位置获取成功: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
      },
      (err) => {
        alert(`地理位置获取失败: ${err.message}`);
      }
    );
  };

  const handlePublish = async () => {
    if (!content.trim()) {
      alert('请输入一些内容');
      return;
    }
    setPublishing(true);
    try {
      await onPublish({
        title: content.slice(0, 15) + (content.length > 15 ? '...' : ''),
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        duration: '1 天',
        status: '即将开始',
        tab_index: 1,
        image_url: 'https://images.unsplash.com/photo-1549117621-3957297e61da?auto=format&fit=crop&q=80&w=2000'
      });
      setSuccess(true);
      stopCamera();
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      alert('发布失败，请检查网络连接');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-in slide-in-from-bottom duration-500">
      <header className="p-6 flex justify-between items-center border-b border-surface-variant/30">
        <button onClick={() => { stopCamera(); onClose(); }} className="p-2 -ml-2 rounded-full hover:bg-black/5 text-on-surface">
          <X size={24} />
        </button>
        <h2 className="text-xl font-bold flex items-center gap-2">
          发布我的故事
        </h2>
        <button 
          onClick={handlePublish}
          disabled={publishing || success}
          className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold shadow-md hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50"
        >
          {publishing ? '发布中...' : success ? '已发布' : '发布'}
        </button>
      </header>

      <AnimatePresence>
        {success && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 z-[70] bg-[#07C160] text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-3 font-bold"
          >
            <CheckCircle2 size={24} />
            发布成功！已添加到行程
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {cameraActive ? (
          <div className="relative h-64 bg-black rounded-3xl overflow-hidden shadow-inner">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <button 
              onClick={stopCamera}
              className="absolute top-4 right-4 p-2 bg-black/40 text-white rounded-full backdrop-blur-md"
            >
              <X size={20} />
            </button>
          </div>
        ) : (
          <textarea 
            placeholder="分享此刻的旅行惊喜..." 
            className="w-full text-xl font-medium placeholder:text-outline-variant/60 border-none outline-none resize-none bg-transparent min-h-[120px]"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        )}

        <div className="grid grid-cols-2 gap-4">
          <button 
            className="h-40 bg-surface-container-low rounded-3xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-3 text-on-surface-variant hover:border-primary/30 hover:bg-primary/5 transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
              <ImageIcon size={24} />
            </div>
            <span className="text-sm font-bold">照片 / 视频</span>
          </button>
          <button 
            onClick={startCamera}
            className="h-40 bg-surface-container-low rounded-3xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-3 text-on-surface-variant hover:border-primary/30 hover:bg-primary/5 transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
              <Camera size={24} />
            </div>
            <span className="text-sm font-bold">即刻拍摄</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 mt-4">
          {[
            { icon: MapPin, title: '你在哪里？', value: location ? `${location.lat.toFixed(2)}, ${location.lng.toFixed(2)}` : '点击获取位置', action: requestLocation },
            { icon: Users, title: '和谁一起？', value: '标记行程伙伴', action: () => setShowWhoModal(true) },
            { icon: NotebookPen, title: '所属行程', value: '京都隐秘之旅' },
            { icon: LayoutGrid, title: '加入相册', value: '2023 冬季回忆' }
          ].map((item, i) => (
            <button key={i} onClick={item.action} className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-surface-variant/30 hover:bg-primary/5 transition-all">
              <div className="flex items-center gap-4">
                <div className="text-primary-container">
                  <item.icon size={22} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-on-surface-variant font-medium">{item.title}</p>
                  <p className="text-sm font-bold text-on-surface">{item.value}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-outline-variant" />
            </button>
          ))}
        </div>
      </div>
      
      {showWhoModal && (
        <div className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md flex items-center justify-center p-6" onClick={() => setShowWhoModal(false)}>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl relative"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold">选择伙伴</h3>
              <button onClick={() => setShowWhoModal(false)}><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-4 hover:bg-primary/5 rounded-2xl transition-colors text-primary font-bold border border-primary/20">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Globe size={20} />
                </div>
                读取微信/系统好友
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <footer className="p-6 border-t border-surface-variant/30 bg-surface/50 backdrop-blur-md flex justify-between items-center">
        <div className="flex gap-4 text-on-surface-variant">
          <button className="hover:text-primary transition-colors"><Mic size={24} /></button>
          <button className="hover:text-primary transition-colors"><PlusCircle size={24} /></button>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-xs font-bold text-primary">
          <Sparkles size={14} />
          AI 润色已就绪
        </div>
      </footer>
    </div>
  );
};
