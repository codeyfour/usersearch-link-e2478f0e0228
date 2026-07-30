import { memo } from 'react';
import { Sparkles, Target, Search, Terminal, Loader2, Send, CheckCircle, Download } from 'lucide-react';

export const AiPanel = memo(function AiPanel({
  aiMode,
  setAiMode,
  aiInput,
  setAiInput,
  aiOutput,
  aiLoading,
  onExecuteAction,
  isDarkMode,
  themeInput,
  themeAiBox,
  themeSub,
  t
}) {
  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <Sparkles className="w-8 h-8 text-VeriSource-400 animate-pulse" />
            <div className="absolute -inset-2 bg-VeriSource-500/20 rounded-full animate-ping"></div>
          </div>
          <h2 className={`text-4xl font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            {t('ai.title')}
          </h2>
        </div>
        <p className={`${themeSub} text-lg max-w-2xl mx-auto font-sans`}>
          {t('ai.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Mode Selector */}
        <div className="flex justify-center">
          <div className={`flex p-1.5 rounded-2xl border shadow-lg ${isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
            {[
              { key: 'plan', icon: <Target className="w-4 h-4" />, label: t('ai.investigatorPlan') },
              { key: 'dork', icon: <Search className="w-4 h-4" />, label: t('ai.dorkGenerator') }
            ].map(mode => (
              <button 
                key={mode.key}
                onClick={() => setAiMode(mode.key)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all ${aiMode === mode.key 
                  ? 'bg-gradient-to-r from-VeriSource-600 to-VeriSource-500 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-slate-200'}`}
              >
                {mode.icon}
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Section */}
        <div className={`border rounded-3xl p-8 shadow-2xl backdrop-blur-sm ${isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
          <div className="flex items-center gap-3 mb-6 text-VeriSource-400 font-mono text-sm uppercase tracking-widest">
            <Terminal className="w-5 h-5" />
            <span>{aiMode === 'plan' ? t('ai.leadAnalysis') : t('ai.querySynthesis')}</span>
          </div>
          <textarea
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            placeholder={aiMode === 'plan' ? t('ai.planPlaceholder') : t('ai.dorkPlaceholder')}
            className={`w-full border rounded-2xl p-6 transition-all outline-none focus:ring-2 focus:ring-VeriSource-500/30 h-40 resize-none mb-6 text-lg ${themeInput} ${isDarkMode ? 'focus:border-VeriSource-500' : 'focus:border-VeriSource-400'}`}
          />
          <button
            onClick={onExecuteAction}
            disabled={aiLoading || !aiInput.trim()}
            className="w-full bg-gradient-to-r from-VeriSource-600 to-VeriSource-500 hover:from-VeriSource-700 hover:to-VeriSource-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-lg font-display"
          >
            {aiLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Send className="w-6 h-6" />
            )}
            {aiMode === 'plan' ? t('ai.generatePlan') : t('ai.synthesizeDork')}
          </button>
        </div>

        {/* Results Section */}
        {(aiOutput || aiLoading) && (
          <div className={`border rounded-3xl p-8 shadow-2xl backdrop-blur-sm animate-slide-in-from-bottom ${isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3 text-emerald-400 font-mono text-sm uppercase tracking-widest">
                <CheckCircle className="w-5 h-5" />
                <span>{t('ai.results')}</span>
              </div>
              {aiOutput && (
                <button 
                  onClick={() => navigator.clipboard.writeText(aiOutput)}
                  className="text-xs text-slate-400 hover:text-VeriSource-400 flex items-center gap-2 transition-colors px-3 py-2 rounded-lg hover:bg-slate-800 font-mono"
                >
                  <Download className="w-4 h-4" />
                  {t('ai.copy')}
                </button>
              )}
            </div>
            <div className={`p-6 rounded-2xl border font-mono text-sm leading-relaxed whitespace-pre-wrap min-h-32 ${themeAiBox}`}>
              {aiLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="flex items-center gap-3 text-VeriSource-400 font-mono">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="font-sans">{t('ai.loading')}</span>
                  </div>
                </div>
              ) : (
                aiOutput
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
