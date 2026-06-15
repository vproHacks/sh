'use client';

import { useEffect, useRef } from 'react';
import { useVim } from '@/hooks/useVim';
import type { PostsData } from '@/lib/posts-data';
import { CommandLine } from './CommandLine';
import { DirectoryBuffer } from './DirectoryBuffer';
import { LineBuffer } from './LineBuffer';
import { PostBuffer } from './PostBuffer';
import { Statusline } from './Statusline';

interface VimProps {
  postsData: PostsData;
}

export function Vim({ postsData }: VimProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const {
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
  } = useVim(postsData);

  useEffect(() => {
    rootRef.current?.focus();
  }, []);

  const postMeta =
    buffer.kind === 'post' && buffer.slug
      ? postsData.posts.find((p) => p.slug === buffer.slug)
      : undefined;
  const postContent =
    buffer.kind === 'post' && buffer.slug ? (postsData.contents[buffer.slug] ?? '') : '';

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      role="application"
      aria-label="Vim reader"
      onKeyDown={handleKeyDown}
      onClick={() => rootRef.current?.focus()}
      className="flex h-dvh flex-col border border-border bg-bg outline-none"
    >
      <div className="min-h-0 flex-1 overflow-hidden">
        {buffer.kind === 'directory' && (
          <div className="h-full overflow-y-auto">
            <DirectoryBuffer
              lines={displayLines}
              cursorLine={cursorLine}
              searchQuery={search.query}
            />
          </div>
        )}
        {buffer.kind === 'post' && (
          <PostBuffer
            content={postContent}
            title={postMeta?.title ?? buffer.name}
            cursorLine={cursorLine}
            lineCount={lineCount}
          />
        )}
        {(buffer.kind === 'help' ||
          buffer.kind === 'about' ||
          buffer.kind === 'projects') && (
          <div className="h-full overflow-y-auto">
            <LineBuffer lines={displayLines} cursorLine={cursorLine} matchLines={search.matches} />
          </div>
        )}
      </div>

      {(mode === 'command' || mode === 'search') && (
        <CommandLine mode={mode} value={commandInput} />
      )}

      <Statusline
        mode={mode}
        bufferName={buffer.name}
        cursorLine={cursorLine}
        lineCount={lineCount}
        percent={percent}
        themeId={themeId}
        message={mode === 'normal' ? message : null}
      />
    </div>
  );
}
