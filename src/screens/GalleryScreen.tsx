import { 
  ArrowLeft, 
  LayoutGrid, 
  Calendar 
} from 'lucide-react';

interface GalleryScreenProps {
  onBack: () => void;
}

export const GalleryScreen = ({ onBack }: GalleryScreenProps) => {
  return (
    <div className="h-full min-h-screen bg-background animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-outline-variant/20 px-container-margin py-6 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-primary/5 text-primary transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-on-surface">精选影像</h1>
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">所有珍贵瞬间</p>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-primary/5 text-primary transition-colors">
          <LayoutGrid size={24} />
        </button>
      </header>

      <main className="p-container-margin space-y-8 pt-4">
        {[
          { date: '2023年11月', count: 12, images: [
            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1493780474015-ba834ff0ce2f?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1534120247760-c44c3e4a62f1?auto=format&fit=crop&q=80&w=800'
          ]},
          { date: '2023年10月', count: 8, images: [
            'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1502404642581-79b8fd2a39b5?auto=format&fit=crop&q=80&w=800'
          ]}
        ].map((group, i) => (
          <section key={i} className="space-y-4">
            <div className="flex items-center gap-2 text-on-surface-variant border-l-4 border-primary pl-3">
              <Calendar size={16} />
              <h3 className="font-bold text-lg">{group.date}</h3>
              <span className="text-xs opacity-60 font-medium">({group.count} 张)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {group.images.map((img, j) => (
                <div key={j} className="aspect-square rounded-3xl overflow-hidden group cursor-pointer shadow-sm border border-outline-variant/10">
                  <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Moment" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};
