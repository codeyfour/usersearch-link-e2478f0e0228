import { useState, useMemo, useEffect } from 'react';
import { Database } from 'lucide-react';
import { useLanguage } from './i18n/LanguageContext';
import { useTheme } from './hooks/useTheme';
import { useFavorites } from './hooks/useFavorites';
import { useSearchHistory } from './hooks/useSearchHistory';
import { getThemeTokens } from './constants/tagColors';
import { filterOsintData } from './utils/url';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SearchBar } from './components/SearchBar';
import { CategorySection } from './components/CategorySection';
import { FavoritesView } from './components/FavoritesView';
import { AiPanel } from './components/AiPanel';
import { SearchHistory } from './components/SearchHistory';

export default function App() {
  const { t, currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const { isDarkMode, setIsDarkMode, toggleTheme } = useTheme();
  const { favorites, toggleFavorite } = useFavorites();
  const { searchHistory, addToHistory, clearHistory } = useSearchHistory();
  
  // Lazy load OSINT_DATA
  const [osintData, setOsintData] = useState([]);
  
  useEffect(() => {
    import('./data/osint-data').then(module => {
      setOsintData(module.OSINT_DATA);
    });
  }, []);
  
  // UI & Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  
  // Gemini AI States
  const [isAiActive, setIsAiActive] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiOutput, setAiOutput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMode, setAiMode] = useState("plan"); // 'plan' or 'dork'

  const categories = useMemo(() => ["all", ...osintData.map(c => c.category)], [osintData]);
  const theme = useMemo(() => getThemeTokens(isDarkMode), [isDarkMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + K for search input focus
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]');
        searchInput?.focus();
      }
      
      // Escape key closes modals / sidebars
      if (e.key === 'Escape') {
        setShowFavorites(false);
        setShowHistory(false);
        setIsSidebarOpen(false);
      }
      
      // Ctrl/Cmd + Shift + F for favorites view
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'F') {
        e.preventDefault();
        setShowFavorites(prev => !prev);
      }

      // Ctrl/Cmd + Shift + H for search history
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'H') {
        e.preventDefault();
        setShowHistory(prev => !prev);
      }

      // Ctrl/Cmd + Shift + D for dark mode toggle
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  // Gemini AI request handler
  const callGemini = async (prompt, systemInstruction) => {
    const apiKey = ""; // API key placeholder
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    if (!apiKey) {
      setAiOutput("Error: Por favor configura tu API key de Gemini en el código fuente.");
      setAiLoading(false);
      return;
    }
    
    setAiLoading(true);
    setAiOutput("");

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] }
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
      setAiOutput(text || "No se recibió respuesta.");
    } catch {
      setAiOutput(t('ai.error'));
    } finally {
      setAiLoading(false);
    }
  };

  const handleAiAction = () => {
    if (!aiInput.trim()) return;
    const isEs = currentLanguage === 'es';
    const systemPrompt = aiMode === "plan"
      ? (isEs 
          ? `Eres un investigador OSINT experto. Basándote en la pista proporcionada, genera un plan de investigación paso a paso. Sugiere categorías de herramientas específicas. Sé conciso y profesional. Responde en español.`
          : `You are an expert OSINT investigator. Based on the lead provided, generate a step-by-step investigation plan. Suggest specific tool categories. Be concise and professional.`)
      : (isEs
          ? `Eres un especialista en Google Dorking. Convierte la solicitud en lenguaje natural del usuario en una cadena de Google Dork válida. Proporciona el Dork claramente, seguido de una breve explicación. Responde en español.`
          : `You are a Google Dorking specialist. Convert the user's natural language request into a valid Google Dork string. Provide the Dork itself clearly, followed by a brief explanation.`);
    
    callGemini(aiInput, systemPrompt);
  };

  // Filtered dataset
  const filteredData = useMemo(() => {
    const filtered = filterOsintData(osintData, searchQuery, activeCategory, t);
    
    // Automatically register query history if search string length > 2
    if (searchQuery.trim().length > 2) {
      const totalCount = filtered.reduce((acc, curr) => acc + curr.items.length, 0);
      addToHistory(searchQuery, totalCount);
    }

    return filtered;
  }, [osintData, searchQuery, activeCategory, t, addToHistory]);

  const totalResults = useMemo(() => {
    return filteredData.reduce((acc, curr) => acc + curr.items.length, 0);
  }, [filteredData]);

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.textMain} font-sans selection:bg-VeriSource-500/30 transition-all duration-300`}>
      {/* Header */}
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        currentLanguage={currentLanguage}
        onChangeLanguage={changeLanguage}
        availableLanguages={availableLanguages}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        themeHeader={theme.header}
        themeSidebar={theme.sidebar}
        themeSub={theme.textSub}
        t={t}
      />

      <div className="flex items-start">
        {/* Sticky Non-Stretching Sidebar */}
        <Sidebar
          categories={categories}
          categoriesData={osintData}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setIsAiActive(false);
            setShowFavorites(false);
            setShowHistory(false);
          }}
          isSidebarOpen={isSidebarOpen}
          onCloseSidebar={() => setIsSidebarOpen(false)}
          totalResults={totalResults}
          isDarkMode={isDarkMode}
          themeSidebar={theme.sidebar}
          t={t}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {/* Top Search Bar & View Actions */}
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            showFavorites={showFavorites}
            onToggleFavorites={() => {
              setShowFavorites(prev => !prev);
              setShowHistory(false);
              setIsAiActive(false);
            }}
            favoritesCount={favorites.length}
            showHistory={showHistory}
            onToggleHistory={() => {
              setShowHistory(prev => !prev);
              setShowFavorites(false);
              setIsAiActive(false);
            }}
            historyCount={searchHistory.length}
            isAiActive={isAiActive}
            onToggleAi={() => {
              setIsAiActive(prev => !prev);
              setShowFavorites(false);
              setShowHistory(false);
            }}
            themeInput={theme.input}
            t={t}
          />

          {/* Conditional Views */}
          {showHistory ? (
            <SearchHistory
              history={searchHistory}
              onSelectHistory={(query) => {
                setSearchQuery(query);
                setShowHistory(false);
              }}
              onClearHistory={clearHistory}
              onClose={() => setShowHistory(false)}
              isDarkMode={isDarkMode}
            />
          ) : showFavorites ? (
            <FavoritesView
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              isDarkMode={isDarkMode}
              themeSub={theme.textSub}
              themeCard={theme.card}
              t={t}
            />
          ) : isAiActive ? (
            <AiPanel
              aiMode={aiMode}
              setAiMode={setAiMode}
              aiInput={aiInput}
              setAiInput={setAiInput}
              aiOutput={aiOutput}
              aiLoading={aiLoading}
              onExecuteAction={handleAiAction}
              isDarkMode={isDarkMode}
              themeInput={theme.input}
              themeAiBox={theme.aiBox}
              themeSub={theme.textSub}
              t={t}
            />
          ) : (
            /* Category Grid View */
            <div className="max-w-6xl mx-auto space-y-12">
              {filteredData.length > 0 ? (
                filteredData.map((category, categoryIndex) => (
                  <CategorySection
                    key={category.category}
                    category={category}
                    categoryIndex={categoryIndex}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                    isDarkMode={isDarkMode}
                    themeSub={theme.textSub}
                    themeCard={theme.card}
                    t={t}
                  />
                ))
              ) : (
                <div className={`text-center py-24 rounded-3xl border-2 border-dashed transition-all ${isDarkMode ? 'bg-slate-900/20 border-slate-800 hover:border-slate-700' : 'bg-slate-100/50 border-slate-200 hover:border-slate-300'}`}>
                  <Database className="w-16 h-16 text-slate-400 mx-auto mb-6 animate-float" />
                  <h3 className="text-xl font-semibold mb-2 font-display">{t('search.noResults')}</h3>
                  <p className={`${theme.textSub} mb-6 font-sans`}>{t('search.noResultsDesc')}</p>
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="px-6 py-2.5 bg-gradient-to-r from-VeriSource-600 to-VeriSource-500 hover:from-VeriSource-700 hover:to-VeriSource-600 text-white font-bold rounded-xl shadow-lg transition-all"
                  >
                    Limpiar búsqueda
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}