import { memo } from 'react';
import { ToolCard } from './ToolCard';

export const CategorySection = memo(function CategorySection({
  category,
  categoryIndex,
  favorites,
  onToggleFavorite,
  isDarkMode,
  themeSub,
  themeCard,
  t
}) {
  return (
    <section 
      className="animate-slide-in-from-bottom"
      style={{ animationDelay: `${categoryIndex * 100}ms` }}
    >
      <div className="flex items-center gap-4 mb-8">
        <div className={`relative p-3 rounded-xl bg-gradient-to-r ${category.color} shadow-lg`}>
          {category.icon}
          <div className="absolute inset-0 rounded-xl bg-white/20 blur-sm"></div>
        </div>
        <div>
          <h2 className={`text-2xl font-bold font-display tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {t(`categories.${category.category}`)}
          </h2>
          <p className="text-xs font-mono text-slate-300 mt-1">
            {category.items.length} {category.items.length === 1 ? 'herramienta' : 'herramientas'}
          </p>
        </div>
        <div className={`h-px flex-1 ml-6 hidden md:block bg-gradient-to-r ${category.color} opacity-30`}></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {category.items.map((item, idx) => (
          <ToolCard
            key={item.url || idx}
            item={item}
            isFavorite={favorites.some(f => f.url === item.url)}
            onToggleFavorite={onToggleFavorite}
            isDarkMode={isDarkMode}
            themeSub={themeSub}
            themeCard={themeCard}
            t={t}
          />
        ))}
      </div>
    </section>
  );
});
