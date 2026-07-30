import { memo } from 'react';
import { Globe, ChevronRight } from 'lucide-react';

export const Sidebar = memo(function Sidebar({
  categories,
  categoriesData,
  activeCategory,
  onSelectCategory,
  isSidebarOpen,
  onCloseSidebar,
  totalResults,
  isDarkMode,
  themeSidebar,
  t
}) {
  return (
    <aside className={`
      fixed lg:sticky top-0 lg:top-[73px] left-0 z-40 h-[calc(100vh-73px)] self-start w-full sm:w-80 lg:w-72 ${themeSidebar} border-r transition-all duration-300 shrink-0
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <nav className="px-4 py-6 overflow-y-auto h-full custom-scrollbar flex flex-col justify-between">
        <div>
          <p className="px-3 mb-3 text-xs font-mono font-semibold uppercase tracking-widest text-slate-300">
            {t('nav.categories')}
          </p>
          {categories.map((cat) => {
            const categoryData = categoriesData.find(d => d.category === cat);
            const isActive = activeCategory === cat;
            
            return (
              <button
                key={cat}
                onClick={() => { 
                  onSelectCategory(cat); 
                  onCloseSidebar(); 
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 mb-1.5 group
                  ${isActive
                    ? 'bg-gradient-to-r from-VeriSource-600 to-VeriSource-500 text-white shadow-lg shadow-VeriSource-500/25 scale-[1.01]' 
                    : isDarkMode 
                      ? 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100' 
                      : 'text-slate-700 hover:bg-slate-100/70 hover:text-slate-900'
                  }
                `}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${isActive ? 'bg-white/20' : 'bg-slate-800/60 border border-slate-700/50 text-VeriSource-400'}`}>
                  {cat === "all" ? <Globe className="w-4 h-4" /> : (categoryData?.icon || <ChevronRight className="w-4 h-4" />)}
                </div>
                <span className="font-sans">{t(`categories.${cat}`)}</span>
                {!isActive && <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-60 transition-opacity" />}
              </button>
            );
          })}
        </div>

        {/* Clean borderless stats row */}
        <div className="mt-6 pt-4 px-3 border-t border-slate-800/60 flex items-center justify-between text-xs font-mono">
          <span className="text-slate-300">{t('search.results')}</span>
          <span className="px-2.5 py-0.5 rounded-full bg-VeriSource-500/10 text-VeriSource-400 border border-VeriSource-500/30 font-semibold">
            {totalResults}
          </span>
        </div>
      </nav>
    </aside>
  );
});
