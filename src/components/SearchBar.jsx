import { memo } from 'react';
import { Search, X, Star, History, Sparkles } from 'lucide-react';

export const SearchBar = memo(function SearchBar({
  searchQuery,
  onSearchChange,
  showFavorites,
  onToggleFavorites,
  favoritesCount,
  showHistory,
  onToggleHistory,
  historyCount,
  isAiActive,
  onToggleAi,
  themeInput,
  t
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('search.placeholder')}
          className={`w-full pl-12 pr-12 py-3.5 rounded-2xl border transition-all duration-200 outline-none ${themeInput}`}
        />
        {searchQuery ? (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <kbd className="hidden sm:inline-block absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 text-[10px] font-mono text-slate-400 bg-slate-800/80 border border-slate-700 rounded-md">
            Ctrl K
          </kbd>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        {/* Favorites Button */}
        <button
          onClick={onToggleFavorites}
          className={`flex items-center gap-2 px-4 py-3.5 rounded-2xl border text-sm font-medium transition-all ${
            showFavorites 
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
              : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800/60'
          }`}
        >
          <Star className={`w-4 h-4 ${showFavorites ? 'fill-current text-amber-400' : ''}`} />
          <span className="hidden sm:inline font-sans">{t('nav.favorites')}</span>
          {favoritesCount > 0 && (
            <span className="px-1.5 py-0.5 text-xs font-mono rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {favoritesCount}
            </span>
          )}
        </button>

        {/* History Button */}
        <button
          onClick={onToggleHistory}
          className={`flex items-center gap-2 px-4 py-3.5 rounded-2xl border text-sm font-medium transition-all ${
            showHistory 
              ? 'bg-sky-500/20 text-sky-300 border-sky-500/40' 
              : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800/60'
          }`}
        >
          <History className="w-4 h-4" />
          <span className="hidden sm:inline font-sans">Historial</span>
          {historyCount > 0 && (
            <span className="px-1.5 py-0.5 text-xs font-mono rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
              {historyCount}
            </span>
          )}
        </button>

        {/* AI Suite Button */}
        <button
          onClick={onToggleAi}
          className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all shadow-lg ${
            isAiActive
              ? 'bg-gradient-to-r from-VeriSource-600 to-VeriSource-500 text-white shadow-VeriSource-500/20 scale-[1.02]'
              : 'bg-slate-800/80 text-VeriSource-400 border border-VeriSource-500/30 hover:bg-VeriSource-500/10'
          }`}
        >
          <Sparkles className="w-4 h-4 text-VeriSource-400" />
          <span className="font-display">AI Suite</span>
        </button>
      </div>
    </div>
  );
});
