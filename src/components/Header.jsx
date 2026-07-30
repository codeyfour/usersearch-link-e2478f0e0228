import { memo } from 'react';
import { Shield, Languages, Sun, Moon, X, Menu } from 'lucide-react';

export const Header = memo(function Header({
  isDarkMode,
  onToggleTheme,
  currentLanguage,
  onChangeLanguage,
  availableLanguages,
  isSidebarOpen,
  onToggleSidebar,
  themeHeader,
  themeSidebar,
  themeSub,
  t
}) {
  return (
    <header className={`flex items-center justify-between p-3 sm:p-4 sticky top-0 z-50 ${themeHeader} border-b lg:px-8`}>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Shield className="w-6 sm:w-7 h-6 sm:h-7 text-VeriSource-400 animate-pulse" />
          <div className="absolute -inset-1 bg-VeriSource-500/20 rounded-full animate-ping"></div>
        </div>
        <div>
          <h1 className="font-bold text-lg sm:text-xl tracking-tight font-display text-slate-100">
            {t('header.title')} <span className="text-VeriSource-400 font-display">HUB</span>
          </h1>
          <p className={`text-xs ${themeSub} hidden sm:block font-sans`}>{t('header.subtitle')}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 lg:gap-4">
        {/* Language Selector */}
        <div className="relative group hidden sm:block">
          <button
            className={`p-2 sm:p-2.5 rounded-xl transition-all ${isDarkMode ? 'bg-slate-800/70 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'} group-hover:scale-105`}
            title={t('header.language')}
          >
            <Languages className="w-4 sm:w-5 h-4 sm:h-5" />
          </button>
          <div className={`absolute right-0 top-full mt-2 w-32 py-2 rounded-xl border shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all ${themeSidebar}`}>
            {availableLanguages.map(lang => (
              <button
                key={lang}
                onClick={() => onChangeLanguage(lang)}
                className={`w-full px-4 py-2 text-left text-sm font-mono transition-colors ${currentLanguage === lang ? 'text-VeriSource-400 font-semibold' : themeSub} hover:bg-slate-100 dark:hover:bg-slate-800`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        
        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className={`p-2 sm:p-2.5 rounded-xl transition-all hover:scale-105 ${isDarkMode ? 'bg-slate-800/70 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          title={isDarkMode ? t('header.lightMode') : t('header.darkMode')}
        >
          {isDarkMode ? <Sun className="w-4 sm:w-5 h-4 sm:h-5" /> : <Moon className="w-4 sm:w-5 h-4 sm:h-5" />}
        </button>
        
        {/* Mobile Menu */}
        <button
          onClick={onToggleSidebar}
          className={`lg:hidden p-2 sm:p-2.5 rounded-xl transition-all hover:scale-105 ${isDarkMode ? 'bg-slate-800/70 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
});
