'use client';

import { useTheme } from '@/hooks/useTheme';

export function ThemeSwitcher() {
  const { themeId, setThemeId, themes } = useTheme();

  return (
    <select
      value={themeId}
      onChange={(e) => setThemeId(e.target.value)}
      className="cursor-pointer border border-border bg-bg px-2 py-1 text-sm text-fg outline-none focus:border-accent"
      aria-label="Select theme"
    >
      {themes.map((t) => (
        <option key={t.id} value={t.id}>
          {t.name}
        </option>
      ))}
    </select>
  );
}
