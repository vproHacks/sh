'use client';

interface CommandLineProps {
  mode: 'command' | 'search';
  value: string;
}

export function CommandLine({ mode, value }: CommandLineProps) {
  const prefix = mode === 'command' ? ':' : '/';
  return (
    <div className="shrink-0 border-t border-border px-2 py-1 font-mono text-sm">
      <span className="text-accent">{prefix}</span>
      <span className="text-fg">{value}</span>
      <span className="cursor-blink text-fg">▌</span>
    </div>
  );
}
