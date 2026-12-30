import { useEffect, useCallback } from 'react';

export type Theme = 'dark';

const THEME_KEY = 'openwa_theme';
const LEGACY_PALETTE_KEY = 'openwa_palette';

/** Dark-only monochrome theme hook. */
export function useTheme() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem(THEME_KEY, 'dark');
    localStorage.removeItem(LEGACY_PALETTE_KEY);
    document.documentElement.removeAttribute('data-palette');
  }, []);

  const setTheme = useCallback(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem(THEME_KEY, 'dark');
  }, []);

  const toggleTheme = useCallback(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem(THEME_KEY, 'dark');
  }, []);

  return { theme: 'dark' as Theme, setTheme, toggleTheme, resolvedTheme: 'dark' as const };
}
