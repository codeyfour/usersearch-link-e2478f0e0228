/**
 * Extracts clean domain hostname from a full URL string (e.g., https://www.google.com/foo -> google.com)
 * @param {string} url 
 * @returns {string}
 */
export const getDomain = (url) => {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

/**
 * Filter OSINT categories and items matching a search query
 * @param {Array} categoriesData 
 * @param {string} query 
 * @param {string} activeCategory 
 * @param {Function} translateFn 
 * @returns {Array}
 */
export const filterOsintData = (categoriesData, query, activeCategory, translateFn) => {
  let results = [...categoriesData];

  // Category filter
  if (activeCategory !== 'all') {
    results = results.filter(cat => cat.category === activeCategory);
  }

  // Text query filter
  if (query.trim()) {
    const q = query.toLowerCase().trim();
    results = results.map(cat => {
      const filteredItems = cat.items.filter(item => {
        const descText = translateFn(`tools.${item.descKey}`) || '';
        return (
          item.name.toLowerCase().includes(q) ||
          item.tags.some(tag => tag.toLowerCase().includes(q)) ||
          descText.toLowerCase().includes(q) ||
          item.url.toLowerCase().includes(q)
        );
      });
      return { ...cat, items: filteredItems };
    }).filter(cat => cat.items.length > 0);
  }

  return results;
};
