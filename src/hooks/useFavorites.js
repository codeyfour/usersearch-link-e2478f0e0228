import { useState, useCallback } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('VeriSource-hub-favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = useCallback((tool) => {
    setFavorites(prev => {
      const isFav = prev.some(f => f.url === tool.url);
      const updated = isFav
        ? prev.filter(f => f.url !== tool.url)
        : [...prev, tool];
      
      localStorage.setItem('VeriSource-hub-favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback((toolUrl) => {
    return favorites.some(f => f.url === toolUrl);
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite };
};
