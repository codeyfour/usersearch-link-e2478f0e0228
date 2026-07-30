import { memo } from 'react';
import { Star } from 'lucide-react';
import { ToolCard } from './ToolCard';

export const FavoritesView = memo(function FavoritesView({
  favorites,
  onToggleFavorite,
  isDarkMode,
  themeSub,
  themeCard,
  t
}) {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
          <Star className="w-6 h-6 fill-current" />
        </div>
        <div>
          <h2 className={`text-3xl font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Herramientas Favoritas
          </h2>
          <p className={`${themeSub} text-sm font-sans mt-1`}>
            Acceso directo a tus recursos OSINT guardados
          </p>
        </div>
      </div>
      
      {favorites.length === 0 ? (
        <div className={`text-center py-20 rounded-3xl border border-dashed ${isDarkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-slate-100/50 border-slate-200'}`}>
          <Star className="w-16 h-16 text-slate-400 mx-auto mb-6" />
          <h3 className="text-xl font-semibold mb-2 font-display">No tienes favoritos aún</h3>
          <p className={`${themeSub} font-sans`}>Marca herramientas como favoritas para acceso rápido</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((item, idx) => (
            <ToolCard
              key={item.url || idx}
              item={item}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              isDarkMode={isDarkMode}
              themeSub={themeSub}
              themeCard={themeCard}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  );
});
