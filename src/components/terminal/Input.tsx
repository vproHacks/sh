'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { commandExists, executeCommand, tabComplete } from '@/lib/commands';
import type { PostsData } from '@/lib/posts-data';
import type { HistoryEntry } from '@/hooks/useHistory';
import { useTheme } from '@/hooks/useTheme';
import { Prompt } from './Prompt';

interface InputProps {
  postsData: PostsData;
  onSubmit: (entry: HistoryEntry) => void;
  onClear: () => void;
  navigateHistory: (
    direction: 'up' | 'down',
    currentInput: string,
    setInput: (v: string) => void,
  ) => void;
  onNavigateGui: () => void;
}

export function Input({
  postsData,
  onSubmit,
  onClear,
  navigateHistory,
  onNavigateGui,
}: InputProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { themeId, setThemeId } = useTheme();

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    focusInput();
    const handleClick = () => focusInput();
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [focusInput]);

  const handleSubmit = useCallback(async () => {
    const command = value.trim();
    if (!command) return;

    if (command.toLowerCase() === 'clear') {
      onClear();
      setValue('');
      return;
    }

    const result = await executeCommand(command, {
      setThemeId,
      themeId,
      navigateToGui: onNavigateGui,
      clearHistory: onClear,
      postsData,
    });

    if (result.clear) {
      setValue('');
      return;
    }

    onSubmit({ command, output: result.output, format: result.format ?? 'plain' });

    if (result.navigateToGui) {
      onNavigateGui();
    }

    setValue('');
  }, [value, onSubmit, onClear, onNavigateGui, setThemeId, themeId, postsData]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      setValue(tabComplete(value, postsData));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      navigateHistory('up', value, setValue);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      navigateHistory('down', value, setValue);
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      onClear();
    } else if (e.ctrlKey && e.key === 'c') {
      e.preventDefault();
      onSubmit({ command: `${value}^C`, output: '' });
      setValue('');
    }
  };

  const isKnown = !value.trim() || commandExists(value.trim().split(/\s+/)[0].toLowerCase());

  return (
    <div className="flex items-center border-t border-border px-4 py-2 text-sm">
      <Prompt />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className={`flex-1 bg-transparent outline-none ${isKnown ? 'text-success' : 'text-error'}`}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        aria-label="Terminal command input"
      />
    </div>
  );
}
