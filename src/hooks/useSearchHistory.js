import { useState, useCallback } from 'react';

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('VeriSource-hub-search-history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const addToHistory = useCallback((query, resultCount) => {
    if (!query || !query.trim() || query.trim().length <= 2) return;
    const trimmed = query.trim();

    setSearchHistory(prev => {
      const filtered = prev.filter(h => h.query !== trimmed);
      const updated = [
        { query: trimmed, results: resultCount, timestamp: Date.now() },
        ...filtered
      ].slice(0, 20);

      localStorage.setItem('VeriSource-hub-search-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem('VeriSource-hub-search-history');
  }, []);

  return { searchHistory, addToHistory, clearHistory };
};
