import { useState, useEffect } from 'react';

/**
 * Hook to sync search state with URL query parameters
 * Reads from URL on mount and updates URL when search changes
 */
export const useSearchParams = () => {
  const [search, setSearch] = useState('');

  // Read search param from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get('search') ?? '';
    setSearch(searchParam);
  }, []);

  // Update URL when search changes
  const updateSearch = (newSearch: string) => {
    setSearch(newSearch);

    const params = new URLSearchParams(window.location.search);
    if (newSearch) {
      params.set('search', newSearch);
    } else {
      params.delete('search');
    }

    const newUrl = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;

    window.history.replaceState({}, '', newUrl);
  };

  return { search, setSearch: updateSearch };
};
