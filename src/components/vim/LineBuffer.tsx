'use client';

import { useEffect, useRef } from 'react';

interface LineBufferProps {
  lines: string[];
  cursorLine: number;
  matchLines?: number[];
}

/** Shared line viewer for help / about / projects / theme list */
export function LineBuffer({ lines, cursorLine, matchLines = [] }: LineBufferProps) {
  const activeRef = useRef<HTMLDivElement>(null);
  const matchSet = new Set(matchLines);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [cursorLine]);

  return (
    <div className="font-mono text-sm">
      {lines.map((line, i) => {
        const active = i === cursorLine;
        const isMatch = matchSet.has(i);
        return (
          <div
            key={i}
            ref={active ? activeRef : undefined}
            className={`whitespace-pre-wrap px-3 py-0.5 ${
              active
                ? 'bg-accent/20 text-accent'
                : isMatch
                  ? 'bg-accent-2/10 text-accent-2'
                  : 'text-fg'
            }`}
          >
            {line || ' '}
          </div>
        );
      })}
    </div>
  );
}
