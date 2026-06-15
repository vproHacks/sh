'use client';

import { useEffect, useRef } from 'react';

interface DirectoryBufferProps {
  lines: string[];
  cursorLine: number;
  searchQuery: string;
}

export function DirectoryBuffer({ lines, cursorLine, searchQuery }: DirectoryBufferProps) {
  const activeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [cursorLine]);

  if (lines.length === 0) {
    return (
      <div className="px-3 py-2 text-muted">
        {searchQuery ? `No matches for /${searchQuery}` : '(empty)'}
      </div>
    );
  }

  return (
    <div className="font-mono text-sm">
      {lines.map((line, i) => {
        const active = i === cursorLine;
        return (
          <div
            key={`${i}-${line}`}
            ref={active ? activeRef : undefined}
            className={`whitespace-pre-wrap px-3 py-0.5 ${
              active ? 'bg-accent/20 text-accent' : 'text-fg'
            }`}
          >
            <span className="mr-2 inline-block w-6 text-right text-muted">{i + 1}</span>
            {line}
          </div>
        );
      })}
    </div>
  );
}
