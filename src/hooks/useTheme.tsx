'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_THEME_ID,
  applyThemeColors,
  getThemeById,
  themes,
  type Theme,
} from '@/lib/themes';

const STORAGE_KEY = 'vpro-theme';

interface ThemeContextValue {
  theme: Theme;
  themeId: string;
  setThemeId: (id: string) => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState(DEFAULT_THEME_ID);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && themes.some((t) => t.id === stored)) {
      setThemeIdState(stored);
    }
    setMounted(true);
  }, []);

  const theme = getThemeById(themeId);

  useEffect(() => {
    if (mounted) {
      applyThemeColors(theme.colors);
      localStorage.setItem(STORAGE_KEY, themeId);
    }
  }, [theme, themeId, mounted]);

  const setThemeId = useCallback((id: string) => {
    if (themes.some((t) => t.id === id)) {
      setThemeIdState(id);
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setThemeId, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
