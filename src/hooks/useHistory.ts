'use client';

import { useCallback, useState } from 'react';

export type OutputFormat = 'plain' | 'markdown';

export interface HistoryEntry {
  command: string;
  output: string;
  format?: OutputFormat;
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [commandIndex, setCommandIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const addEntry = useCallback((entry: HistoryEntry) => {
    setHistory((prev) => [...prev, entry]);
    if (entry.command.trim()) {
      setCommandHistory((prev) => [...prev, entry.command]);
    }
    setCommandIndex(-1);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setCommandIndex(-1);
  }, []);

  const setInitialOutput = useCallback((output: string) => {
    setHistory([{ command: '', output, format: 'plain' }]);
  }, []);

  const navigateHistory = useCallback(
    (direction: 'up' | 'down', currentInput: string, setInput: (v: string) => void) => {
      if (commandHistory.length === 0) return;

      if (direction === 'up') {
        const newIndex =
          commandIndex === -1 ? commandHistory.length - 1 : Math.max(0, commandIndex - 1);
        setCommandIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else {
        const newIndex = commandIndex === -1 ? -1 : commandIndex + 1;
        if (newIndex >= commandHistory.length) {
          setCommandIndex(-1);
          setInput('');
        } else {
          setCommandIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    },
    [commandHistory, commandIndex],
  );

  return {
    history,
    addEntry,
    clearHistory,
    setInitialOutput,
    navigateHistory,
  };
}
