import { useState } from 'react';
import { 
  ArrowLeft, 
  Search as SearchIcon, 
  X, 
  Sparkles, 
  TrendingUp, 
  TrendingDown 
} from 'lucide-react';

interface SearchScreenProps {
  onBack: () => void;
}

export const SearchScreen = ({ onBack }: SearchScreenProps) => {
  const [query, setQuery] = useState('');
  
  return (
    <div className="h-full min-h-screen bg-surface animate-in slide-in-from-bottom-4 duration-500">
      <div className="p-container-margin pt-6 flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-primary/5 text-primary transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white border border-primary/20 rounded-full py-3.5 pl-12 pr-12 font-medium text-on-surface shadow-sm focus:ring-4 focus:ring-primary/10 transition-all outline-none" 
              placeholder="搜索目的地、路线、旅行者..." 
              type="text" 
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-on-surface flex items-center gap-2">
                <Sparkles size={18} className="text-secondary" />
                系统推荐
              </h3>
              <button className="text-xs font-bold text-secondary">换一批</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {['北海道深秋', '阿马尔菲自驾路线', '京都隐秘茶屋', '瑞士冰川快车预订', '全球数字游民热门目的地'].map((tag) => (
                <button key={tag} className="px-4 py-2 bg-white border border-outline-variant/30 rounded-full text-xs font-medium text-on-surface-variant hover:border-primary hover:text-primary transition-colors">
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-bold text-on-surface mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-error" />
              当前热搜
            </h3>
            <div className="grid grid-cols-1 gap-1">
              {[
                { rank: 1, title: '2024 赏枫地图最新发布', trend: 'up' },
                { rank: 2, title: '意大利申根签证办理指南', trend: 'up' },
                { rank: 3, title: 'AI 帮你规划 3 天东京之旅', trend: 'down' },
                { rank: 4, title: '川西小众徒步路线推荐', trend: 'up' }
              ].map((item) => (
                <article key={item.rank} className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-primary/5 transition-colors cursor-pointer group border border-transparent hover:border-primary/10">
                  <div className="flex items-center gap-4">
                    <span className={`text-lg font-black ${item.rank <= 3 ? 'text-primary' : 'text-outline-variant'}`}>
                      {item.rank}
                    </span>
                    <span className="font-medium text-on-surface group-hover:text-primary">{item.title}</span>
                  </div>
                  {item.trend === 'up' ? <TrendingUp size={14} className="text-error" /> : <TrendingDown size={14} className="text-primary-container" />}
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
