'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { navigateToGui } from '@/lib/navigation';
import type { PostsData } from '@/lib/posts-data';
import { useTheme } from '@/hooks/useTheme';
import {
  createDirectoryBuffer,
  createHelpBuffer,
  createPostBuffer,
  resolvePostSlug,
} from '@/lib/vim/buffers';
import {
  completeExInput,
  dispatchExCommand,
  filterDirectoryLines,
  findSearchMatches,
} from '@/lib/vim/commands';
import { GG_TIMEOUT_MS } from '@/lib/vim/keys';
import type { SearchState, VimBuffer, VimInputMode } from '@/lib/vim/types';

export function useVim(postsData: PostsData) {
  const { themeId, setThemeId } = useTheme();
  const directoryBase = useMemo(() => createDirectoryBuffer(postsData.posts), [postsData.posts]);

  const [mode, setMode] = useState<VimInputMode>('normal');
  const [buffer, setBuffer] = useState<VimBuffer>(directoryBase);
  const [cursorLine, setCursorLine] = useState(0);
  const [commandInput, setCommandInput] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [search, setSearch] = useState<SearchState>({ query: '', matches: [], index: 0 });
  const [directoryFilter, setDirectoryFilter] = useState('');
  const pendingG = useRef(false);
  const pendingGTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const displayLines = useMemo(() => {
    if (buffer.kind === 'directory' && directoryFilter) {
      return filterDirectoryLines(directoryBase.lines, directoryFilter);
    }
    if (buffer.kind === 'directory') return directoryBase.lines;
    return buffer.lines;
  }, [buffer, directoryBase.lines, directoryFilter]);

  const lineCount = Math.max(displayLines.length, 1);

  const clampCursor = useCallback(
    (line: number) => Math.max(0, Math.min(line, lineCount - 1)),
    [lineCount],
  );

  useEffect(() => {
    setCursorLine((c) => clampCursor(c));
  }, [lineCount, clampCursor]);

  const clearPendingG = useCallback(() => {
    pendingG.current = false;
    if (pendingGTimer.current) {
      clearTimeout(pendingGTimer.current);
      pendingGTimer.current = null;
    }
  }, []);

  const openDirectory = useCallback(() => {
    setBuffer(directoryBase);
    setDirectoryFilter('');
    setCursorLine(0);
    setSearch({ query: '', matches: [], index: 0 });
    setMessage(null);
  }, [directoryBase]);

  const openPost = useCallback(
    (slug: string) => {
      const content = postsData.contents[slug];
      const meta = postsData.posts.find((p) => p.slug === slug);
      if (content === undefined || !meta) {
        setMessage(`E94: No matching post for ${slug}`);
        return;
      }
      setBuffer(createPostBuffer(slug, content, meta.title));
      setCursorLine(0);
      setSearch({ query: '', matches: [], index: 0 });
      setMessage(null);
    },
    [postsData],
  );

  const goBack = useCallback(() => {
    if (buffer.kind === 'directory') {
      setMessage('Already at posts directory');
      return;
    }
    openDirectory();
  }, [buffer.kind, openDirectory]);

  const moveCursor = useCallback(
    (delta: number) => {
      setCursorLine((c) => clampCursor(c + delta));
      setMessage(null);
    },
    [clampCursor],
  );

  const halfPage = useCallback(() => Math.max(1, Math.floor(lineCount / 2)), [lineCount]);

  const runSearch = useCallback(
    (query: string) => {
      if (buffer.kind === 'directory') {
        setDirectoryFilter(query);
        const filtered = filterDirectoryLines(directoryBase.lines, query);
        setCursorLine(0);
        setSearch({
          query,
          matches: filtered.length > 0 ? filtered.map((_, i) => i) : [],
          index: 0,
        });
        setMessage(query ? `${filtered.length} match(es)` : null);
        return;
      }
      const matches = findSearchMatches(buffer.lines, query);
      setSearch({ query, matches, index: 0 });
      if (matches.length > 0) {
        setCursorLine(matches[0]!);
        setMessage(`/${query}  1/${matches.length}`);
      } else {
        setMessage(`E486: Pattern not found: ${query}`);
      }
    },
    [buffer, directoryBase.lines],
  );

  const nextMatch = useCallback(
    (direction: 1 | -1) => {
      if (!search.query || search.matches.length === 0) {
        setMessage('E486: No search pattern');
        return;
      }
      const nextIndex =
        (search.index + direction + search.matches.length) % search.matches.length;
      const line = search.matches[nextIndex]!;
      setSearch((s) => ({ ...s, index: nextIndex }));
      setCursorLine(line);
      setMessage(`/${search.query}  ${nextIndex + 1}/${search.matches.length}`);
    },
    [search],
  );

  const submitCommand = useCallback(() => {
    const result = dispatchExCommand(commandInput, {
      postsData,
      themeId,
      setThemeId,
      navigateToGui,
      currentBuffer: buffer,
    });

    if (result.navigateToGui) {
      setMessage(result.message ?? 'Switching to GUI...');
      navigateToGui();
      return;
    }
    if (result.toDirectory) {
      openDirectory();
      if (result.message) setMessage(result.message);
      setCommandInput('');
      setMode('normal');
      return;
    }
    if (result.buffer) {
      setBuffer(result.buffer);
      setCursorLine(0);
      setSearch({ query: '', matches: [], index: 0 });
      setDirectoryFilter('');
    }
    if (result.message) setMessage(result.message);
    setCommandInput('');
    setMode('normal');
  }, [commandInput, postsData, themeId, setThemeId, buffer, openDirectory]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (mode === 'command' || mode === 'search') {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMode('normal');
          setCommandInput('');
          setMessage(null);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (mode === 'command') {
            submitCommand();
          } else {
            runSearch(commandInput);
            setCommandInput('');
            setMode('normal');
          }
          return;
        }
        if (e.key === 'Tab' && mode === 'command') {
          e.preventDefault();
          setCommandInput(completeExInput(commandInput, postsData));
          return;
        }
        if (e.key === 'Backspace') {
          e.preventDefault();
          setCommandInput((v) => v.slice(0, -1));
          return;
        }
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          setCommandInput((v) => v + e.key);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        clearPendingG();
        setMessage(null);
        setSearch({ query: '', matches: [], index: 0 });
        if (buffer.kind === 'directory') setDirectoryFilter('');
        return;
      }

      if (e.key === ':' && !e.ctrlKey) {
        e.preventDefault();
        clearPendingG();
        setMode('command');
        setCommandInput('');
        setMessage(null);
        return;
      }

      if (e.key === '/' && !e.ctrlKey) {
        e.preventDefault();
        clearPendingG();
        setMode('search');
        setCommandInput('');
        setMessage(null);
        return;
      }

      if (e.ctrlKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        clearPendingG();
        moveCursor(halfPage());
        return;
      }
      if (e.ctrlKey && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        clearPendingG();
        moveCursor(-halfPage());
        return;
      }

      if (e.key === 'j' || e.key === 'ArrowDown') {
        e.preventDefault();
        clearPendingG();
        moveCursor(1);
        return;
      }
      if (e.key === 'k' || e.key === 'ArrowUp') {
        e.preventDefault();
        clearPendingG();
        moveCursor(-1);
        return;
      }

      if (e.key === 'G') {
        e.preventDefault();
        clearPendingG();
        setCursorLine(lineCount - 1);
        return;
      }

      if (e.key === 'g') {
        e.preventDefault();
        if (pendingG.current) {
          clearPendingG();
          setCursorLine(0);
        } else {
          pendingG.current = true;
          pendingGTimer.current = setTimeout(() => {
            pendingG.current = false;
            pendingGTimer.current = null;
          }, GG_TIMEOUT_MS);
        }
        return;
      }

      if (e.key === 'n') {
        e.preventDefault();
        clearPendingG();
        nextMatch(1);
        return;
      }
      if (e.key === 'N') {
        e.preventDefault();
        clearPendingG();
        nextMatch(-1);
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        clearPendingG();
        if (buffer.kind === 'directory') {
          const slug = resolvePostSlug(postsData, cursorLine, displayLines);
          if (slug) openPost(slug);
          else setMessage('No post under cursor');
        }
        return;
      }

      if (e.key === '-' || e.key === 'Backspace') {
        e.preventDefault();
        clearPendingG();
        goBack();
        return;
      }

      if (e.key === '?' || e.key === 'F1') {
        e.preventDefault();
        clearPendingG();
        setBuffer(createHelpBuffer());
        setCursorLine(0);
        setMessage(null);
      }
    },
    [
      mode,
      submitCommand,
      runSearch,
      commandInput,
      postsData,
      clearPendingG,
      buffer.kind,
      moveCursor,
      halfPage,
      lineCount,
      nextMatch,
      cursorLine,
      displayLines,
      openPost,
      goBack,
    ],
  );

  const percent =
    lineCount <= 1 ? 100 : Math.round((cursorLine / (lineCount - 1)) * 100);

  return {
    mode,
    buffer,
    cursorLine,
    displayLines,
    commandInput,
    message,
    search,
    themeId,
    percent,
    lineCount,
    handleKeyDown,
  };
}
