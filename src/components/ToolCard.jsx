import { memo } from 'react';
import { Star, ExternalLink, Globe } from 'lucide-react';
import { getTagColor } from '../constants/tagColors';
import { getDomain } from '../utils/url';

export const ToolCard = memo(function ToolCard({
  item,
  isFavorite,
  onToggleFavorite,
  isDarkMode,
  themeSub,
  themeCard,
  t
}) {
  const domain = getDomain(item.url);

  return (
    <div
      className={`group relative p-5 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${themeCard} border-t-2 border-t-VeriSource-500/50 hover:border-VeriSource-500/80 hover:shadow-xl hover:shadow-VeriSource-500/10 flex flex-col justify-between`}
    >
      <div>
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1 min-w-0 pr-2">
            <h3 className={`font-bold font-display leading-snug break-words text-base sm:text-lg transition-colors ${isDarkMode ? 'text-slate-100 group-hover:text-white' : 'text-slate-800 group-hover:text-VeriSource-600'}`}>
              {item.name}
            </h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {item.tags.slice(0, 2).map(tag => (
                <span key={tag} className={`px-2 py-0.5 rounded-md text-xs font-mono font-medium transition-colors ${getTagColor(tag)}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleFavorite(item);
              }}
              className={`p-2 rounded-xl transition-all hover:scale-110 ${isFavorite ? 'text-amber-400 bg-amber-400/10 border border-amber-400/30' : 'text-slate-400 hover:text-amber-400 hover:bg-slate-800/60'}`}
              title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-xl border transition-all hover:scale-110 ${isDarkMode ? 'text-slate-400 hover:text-VeriSource-400 border-slate-800 hover:border-VeriSource-500/40 bg-slate-800/40' : 'text-slate-500 hover:text-VeriSource-600 border-slate-200 bg-slate-50'}`}
              title="Abrir herramienta"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
        <p className={`text-sm ${item.detailsKey ? '' : 'line-clamp-2 '}leading-relaxed ${themeSub}`}>
          {t(`tools.${item.descKey}`)}
        </p>
        {item.detailsKey && (
          <p className={`mt-2 text-xs leading-relaxed ${themeSub}`}>
            {t(`tools.${item.detailsKey}`)}
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs font-mono">
        <span className="text-slate-400 group-hover:text-VeriSource-400 transition-colors flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 opacity-70" />
          {domain}
        </span>
        <span className="text-slate-400 group-hover:translate-x-0.5 transition-transform">→</span>
      </div>
      
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-VeriSource-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
    </div>
  );
});
