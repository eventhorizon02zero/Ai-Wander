import { 
  PlusCircle, 
  Utensils, 
  Hotel, 
  Car, 
  Wallet 
} from 'lucide-react';
import { Header } from '../components/Header';

interface LedgerScreenProps {
  onBack: () => void;
  onImport: () => void;
  onScan: () => void;
}

export const LedgerScreen = ({ onBack, onImport, onScan }: LedgerScreenProps) => {
  return (
    <div className="animate-in slide-in-from-right duration-500 pb-20">
      <Header title="账单详情" showBack onBack={onBack} actionIcon={PlusCircle} onAction={onScan} />
      <div className="p-container-margin flex flex-col gap-6">
        <div className="bg-white rounded-2xl p-6 border border-surface-variant shadow-sm relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl group-hover:bg-primary-container/30 transition-all duration-700" />
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-on-surface-variant mb-2">总支出 (Total Balance)</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-3xl font-bold text-on-surface">¥</span>
              <span className="text-5xl font-bold text-on-surface tracking-tight">12,450.00</span>
            </div>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-3">
            <button 
              onClick={onImport}
              className="flex-1 flex items-center justify-center gap-2 bg-[#07C160]/10 hover:bg-[#07C160]/20 text-[#07C160] py-3 rounded-xl transition-all border border-[#07C160]/20 font-bold text-sm"
            >
              微信账单导入
            </button>
            <button 
              onClick={onImport} 
              className="flex-1 flex items-center justify-center gap-2 bg-[#1677FF]/10 hover:bg-[#1677FF]/20 text-[#1677FF] py-3 rounded-xl transition-all border border-[#1677FF]/20 font-bold text-sm"
            >
              支付宝账单导入
            </button>
          </div>
          <button 
            onClick={onImport} 
            className="mt-4 w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary py-3 rounded-xl transition-all border border-primary/20 font-bold text-sm"
          >
            查看导入确认详情
          </button>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-surface-variant shadow-sm flex flex-col gap-6">
          <h3 className="text-xl font-bold text-on-surface">分类统计</h3>
          {[
            { icon: Utensils, label: 'Food 餐饮', val: '¥4,200', pct: 35, color: 'bg-primary' },
            { icon: Hotel, label: 'Stay 住宿', val: '¥6,500', pct: 52, color: 'bg-primary-container' },
            { icon: Car, label: 'Transport 交通', val: '¥1,750', pct: 14, color: 'bg-tertiary-container' },
          ].map((cat, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <cat.icon size={18} className="text-on-surface-variant" />
                  <span className="text-sm font-medium text-on-surface">{cat.label}</span>
                </div>
                <span className="text-sm font-bold text-on-surface">{cat.val}</span>
              </div>
              <div className="w-full bg-surface-variant rounded-full h-1.5 overflow-hidden">
                <div className={`${cat.color} h-full rounded-full`} style={{ width: `${cat.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-surface-variant shadow-sm">
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-surface-variant">
            <h3 className="text-xl font-bold text-on-surface">近期支出</h3>
            <button className="text-sm font-bold text-primary hover:underline">查看全部</button>
          </div>
          <div className="flex flex-col gap-6">
            {[
              { icon: Utensils, title: 'Sushi Nakazawa', sub: '今天, 19:30', amount: '- ¥850.00', tag: 'CNY' },
              { icon: Hotel, title: 'Park Hyatt Tokyo', sub: '昨天, 14:00', amount: '- ¥4,200.00', tag: 'JPY' },
              { icon: Car, title: 'Uber Airport Ride', sub: '10月12日', amount: '- ¥320.00', tag: 'CNY' },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant group-hover:bg-white transition-all shadow-sm">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{item.title}</p>
                    <p className="text-xs text-on-surface-variant">{item.sub}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-on-surface">{item.amount}</div>
                  <div className="inline-block bg-secondary-container px-2 py-0.5 rounded text-[10px] font-bold text-on-secondary-container mt-1">{item.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
