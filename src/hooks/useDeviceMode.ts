'use client';

import { useCallback, useEffect, useState } from 'react';

export type SiteMode = 'terminal' | 'gui';

const STORAGE_KEY = 'vpro-mode';

function detectDefaultMode(): SiteMode {
  if (typeof window === 'undefined') return 'terminal';
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const narrow = window.innerWidth < 768;
  return coarse || narrow ? 'gui' : 'terminal';
}

export function useDeviceMode() {
  const [mode, setModeState] = useState<SiteMode | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as SiteMode | null;
    const initial = stored === 'terminal' || stored === 'gui' ? stored : detectDefaultMode();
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
