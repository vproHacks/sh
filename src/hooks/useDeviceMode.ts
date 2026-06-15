'use client';

import { useCallback, useEffect, useState } from 'react';

export type SiteMode = 'vim' | 'gui';

const STORAGE_KEY = 'vpro-mode';

function detectDefaultMode(): SiteMode {
  return 'gui';
}

function resolveStoredMode(stored: string | null): SiteMode | null {
  if (stored === 'gui' || stored === 'vim') return stored;
  if (stored === 'terminal') {
    localStorage.setItem(STORAGE_KEY, 'vim');
    return 'vim';
  }
  return null;
}

export function useDeviceMode() {
  const [mode, setModeState] = useState<SiteMode | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const stored = resolveStoredMode(localStorage.getItem(STORAGE_KEY));
    const initial = stored ?? detectDefaultMode();
    setModeState(initial);

    const checkDesktop = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const narrow = window.innerWidth < 768;
      setIsDesktop(!coarse && !narrow);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const setMode = useCallback((newMode: SiteMode) => {
    localStorage.setItem(STORAGE_KEY, newMode);
    setModeState(newMode);
  }, []);

  return { mode, setMode, isDesktop, isReady: mode !== null };
}
