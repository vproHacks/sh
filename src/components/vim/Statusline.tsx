'use client';

interface StatuslineProps {
  mode: 'normal' | 'command' | 'search';
  bufferName: string;
  cursorLine: number;
  lineCount: number;
  percent: number;
  themeId: string;
  message: string | null;
}

export function Statusline({
  mode,
  bufferName,
  cursorLine,
  lineCount,
  percent,
  themeId,
  message,
}: StatuslineProps) {
  const modeLabel = mode === 'normal' ? 'NORMAL' : mode === 'command' ? 'COMMAND' : 'SEARCH';

  return (
    <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border bg-border/30 px-2 py-1 text-xs">
      <div className="flex min-w-0 items-center gap-3">
        <span className="font-bold text-accent">{modeLabel}</span>
        <span className="truncate text-fg">{bufferName}</span>
        {message ? (
          <span className="truncate text-error">{message}</span>
        ) : (
          <span className="truncate text-muted">type :help for keys</span>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-3 text-muted">
        <span>
          L{cursorLine + 1}/{lineCount}
        </span>
        <span>{percent}%</span>
        <span>{themeId}</span>
      </div>
    </div>
  );
}
