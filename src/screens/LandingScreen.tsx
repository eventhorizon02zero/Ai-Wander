import { useState } from 'react';
import { Plane, User, Lock, Globe } from 'lucide-react';

interface LandingScreenProps {
  onEnter: (user: string) => void;
  onRegister: (user: string) => void;
}

export const LandingScreen = ({ onEnter, onRegister }: LandingScreenProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (!username || !password) {
      alert('请填写账号和密码');
      return;
    }
    if (isLogin) {
      onEnter(username);
    } else {
      onRegister(username);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[50%] h-[35%] bg-secondary/10 rounded-full blur-[100px]" />
      
      <main className="flex-1 flex flex-col items-center justify-center p-8 gap-12 relative z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="w-24 h-24 bg-primary text-on-primary rounded-3xl flex items-center justify-center shadow-2xl rotate-12 relative group hover:rotate-0 transition-transform duration-500">
             <div className="absolute -inset-2 bg-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
             <Plane size={48} className="relative z-10" />
          </div>
          <div className="text-center space-y-2">
            <h1 className="text-5xl font-black tracking-tight text-on-surface">WanderWise</h1>
            <p className="text-on-surface-variant font-medium text-lg">AI 驱动的个人旅行伴侣</p>
          </div>
        </div>

        <div className="w-full max-w-sm flex flex-col gap-4">
          <div className="space-y-4 mb-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant" size={20} />
              <input 
                type="text" 
                placeholder="用户名 / 手机号" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-surface-container-low border border-surface-variant/30 rounded-2xl py-4 pl-12 pr-6 font-bold text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant" size={20} />
              <input 
                type="password" 
                placeholder="密码" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-container-low border border-surface-variant/30 rounded-2xl py-4 pl-12 pr-6 font-bold text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            className="w-full bg-primary text-on-primary py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-all"
          >
            {isLogin ? '登录' : '立即注册'}
          </button>
          
          <div className="flex gap-4">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="flex-1 bg-white border border-surface-variant/50 text-on-surface py-4 rounded-2xl font-bold active:scale-[0.98] transition-all hover:bg-surface-container-low"
            >
              {isLogin ? '注册账号' : '已有账号？登录'}
            </button>
            <button 
              onClick={() => onEnter('游客')}
              className="flex-1 bg-white border border-surface-variant/50 text-on-surface-variant py-4 rounded-2xl font-bold active:scale-[0.98] transition-all hover:bg-surface-container-low"
            >
              游客模式
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 w-full">
          <div className="flex items-center gap-4 w-full opacity-50">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-surface-variant" />
            <span className="text-xs font-bold text-on-surface-variant">社交账号登录</span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-surface-variant" />
          </div>
          <div className="flex gap-6">
            {['WeChat', 'Apple', 'Google'].map((tool) => (
              <button key={tool} onClick={() => alert(`${tool} 登录暂未开放`)} className="w-12 h-12 rounded-full border border-surface-variant/30 flex items-center justify-center hover:bg-primary/5 transition-colors">
                <Globe size={20} className="text-on-surface-variant" />
              </button>
            ))}
          </div>
        </div>
      </main>
      
      <div className="p-8 text-center">
        <p className="text-[10px] text-on-surface-variant font-medium max-w-[240px] mx-auto leading-relaxed">
          登录即代表您同意 <span className="text-primary font-bold cursor-pointer" onClick={() => alert('展示服务协议')}>服务协议</span> 与 <span className="text-primary font-bold cursor-pointer" onClick={() => alert('展示隐私政策')}>隐私政策</span>
        </p>
      </div>
    </div>
  );
};
