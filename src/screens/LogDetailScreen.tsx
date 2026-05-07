import { 
  ArrowLeft, 
  Share2, 
  Sparkles, 
  Calendar, 
  Map, 
  MapPin, 
  ArrowRight, 
  NotebookPen, 
  Heart, 
  Star, 
  MessageCircle 
} from 'lucide-react';

interface LogDetailScreenProps {
  onBack: () => void;
}

export const LogDetailScreen = ({ onBack }: LogDetailScreenProps) => {
  return (
    <div className="h-full min-h-screen bg-background text-on-surface antialiased pb-24 animate-in fade-in duration-500">
      <header className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center w-full h-full transform transition-transform duration-1000 hover:scale-105" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD7gK0SPlJHzVQ9fssYyQiCypEWPb7wvaTgwTHjgKNVIL3nrt0C_5abjahEq1F42Z3P37BFuKfkE16EIHhVaaFlN1XJIcYOX8gxGoEP2VohFFyxRDS6LDMBxc_v1cDhlFpBNrSu_bxKbHq0rmjXcKutHEB3wswNofTHIpVUnRCc483ZAA132VimiQ8HUdJfQihI6nmqhGJAa5nmUIug5qxx4S0b_qIB2zsXtz8iScx_edJzZf45KkVNlFW5s8hclHtsihsbihetjguk')" }}
        />
        <div className="absolute bottom-0 inset-x-0 h-2/3 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
        <div className="absolute top-0 inset-x-0 flex justify-between items-center px-container-margin py-4 z-20">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg hover:bg-white/30 transition-colors">
            <ArrowLeft size={24} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg hover:bg-white/30 transition-colors">
            <Share2 size={24} />
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-container-margin -mt-24">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-on-surface mb-4 drop-shadow-sm leading-tight">阿提拉斯：穿越阿尔卑斯山脉的孤独旅程</h1>
          <div className="flex items-center gap-3">
            <img alt="Author" className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAfvJka4KnAA2hfeqo7PeBJ3po7om_XeHc8I-97mfuxqYD2wtmQAjuiCpVmSOSeXX5xNM2kCkfpGmQX9wizIRQkj2rSLKnb3JV2TZ1_mw7qlPcYR9Xnq2MbvfXREdjK_AP58m1bSgCotArELqa9xVjpNEzyIbUead5YORTuKVW7PKauwl3z5VJ5D7tUrZELjilGpi1se_OGqGMG9HxSEKk07QNxuzRVL7le_NQz4eT8o6pxSpOwD7HjesotjwD4LzTqAwLYYSK0Usa" />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-on-surface">林夕 (Lin Xi)</span>
              <span className="text-xs text-secondary font-medium">2023年10月15日 · 12 分钟阅读</span>
            </div>
          </div>
        </div>

        <section className="relative bg-gradient-to-br from-surface-container to-surface-container-lowest rounded-2xl p-6 mb-8 border border-primary-fixed/40 shadow-sm overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center gap-2 mb-4 text-primary">
            <Sparkles size={18} />
            <h2 className="text-xs font-bold uppercase tracking-wider">AI 智能洞察</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-bright rounded-xl p-3 border border-surface-variant flex items-start gap-3">
              <Calendar size={18} className="text-secondary mt-1" />
              <div>
                <h3 className="text-xs font-bold text-on-surface mb-1">最佳旅行时间</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">9月中旬至10月底。秋季色彩丰富，避开了夏季的高温和人流，气候最为宜人。</p>
              </div>
            </div>
            <div className="bg-surface-bright rounded-xl p-3 border border-surface-variant flex items-start gap-3">
              <Map size={18} className="text-secondary mt-1" />
              <div>
                <h3 className="text-xs font-bold text-on-surface mb-1">必备装备清单</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">轻量级防风防水冲锋衣、抓绒保暖层、专业徒步靴（防滑底）、充足的水源储备。</p>
              </div>
            </div>
          </div>
        </section>

        <article className="text-base text-on-surface leading-loose space-y-4">
          <p>踏上这片土地的第一天，清晨的薄雾还未完全散去，空气中弥漫着高山特有的凛冽与清新。阿提拉斯（Atlas），这个名字在很多人的脑海中或许只是地图上的一个坐标，但当你真正置身于它群峰环绕的腹地时，才会明白什么叫作“自然的威严”。</p>
          <p>我选择了一条鲜有人至的徒步路线。没有嘈杂的游客，没有人工雕琢的栈道，只有脚下踩碎枯枝的声音和偶尔掠过头顶的鹰隼。这里的山体呈现出一种粗犷的美，岩石的纹理如同岁月刻下的皱纹，记录着地壳运动的沧桑。</p>

          <div className="my-8 group cursor-pointer">
            <div className="flex flex-col sm:flex-row bg-surface rounded-2xl overflow-hidden shadow-md border border-surface-variant transition-transform duration-300 group-hover:-translate-y-1">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkCb-_-QlDnMHviM8DbINVRcMLnqPE56NerB1KSUvgjcVXsT44Qu_LzByM7FIzWzk6H0V6po1kcIi239gL1C3SDJ4t55EbkQj_yNWfnxeA9HHV1J6b_iPAt5PUP1tnstvFavKvkHGqtrhxzq0q5qy41nTxhYCu-Tiymb6MG29LttgQIvLJPAxjgiU-hn2dS083CEf-cnr2wV_Ll0qoeKGphUKdwMcgmNG32ihS8jnwdQXQKF3ms-ncaJCTgH2mX3j1SNuRaSz9oluD')" }} />
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-1 text-primary mb-2">
                    <MapPin size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">途经点</span>
                  </div>
                  <h4 className="text-xl font-bold text-on-surface mb-2">厄希嫩湖 (Oeschinensee)</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">被联合国教科文组织列为世界遗产，阿尔卑斯山脉中最美丽的深水湖泊之一，四周由陡峭的悬崖环绕。</p>
                </div>
                <div className="mt-4 flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                  查看地图路线 <ArrowRight size={16} className="ml-1" />
                </div>
              </div>
            </div>
          </div>

          <p>在湖边驻扎的那一晚，我体验到了极致的孤独。但这种孤独并不令人恐惧，反而让人感到一种前所未有的平静。繁星如同碎钻般洒满夜空，银河清晰可见。在这样的星空下，人类的烦恼显得如此微不足道。</p>
        </article>

        <div className="mt-8 flex flex-wrap gap-2">
          {['#徒步', '#阿尔卑斯山', '#孤独之旅', '#自然摄影'].map(tag => (
            <span key={tag} className="px-3 py-1 bg-surface-container-low rounded-full text-[10px] font-bold text-secondary border border-surface-variant">
              {tag}
            </span>
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-surface-variant z-50">
        <div className="max-w-3xl mx-auto px-container-margin py-3 flex items-center justify-between gap-4">
          <div className="flex-grow flex items-center bg-surface-container-low rounded-full px-4 py-1.5 border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all">
            <NotebookPen size={18} className="text-secondary mr-2" />
            <input className="w-full bg-transparent border-none focus:ring-0 text-sm py-2" placeholder="写下你的评论..." type="text" />
          </div>
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-secondary hover:bg-surface-container transition-colors"><Heart size={20} /></button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-secondary hover:bg-surface-container transition-colors"><Star size={20} /></button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-secondary hover:bg-surface-container transition-colors"><MessageCircle size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};
