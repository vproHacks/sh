'use client';

import type { HistoryEntry } from '@/hooks/useHistory';
import { MarkdownContent } from '@/components/MarkdownContent';
import { Prompt } from './Prompt';

interface HistoryProps {
  entries: HistoryEntry[];
}

function OutputBlock({ output, format }: { output: string; format: HistoryEntry['format'] }) {
  if (!output) return null;

  if (format === 'markdown') {
    return (
      <div className="mt-1 mb-2 text-sm">
        <MarkdownContent content={output} variant="terminal" />
      </div>
    );
  }

  return (
    <pre className="mt-1 mb-2 whitespace-pre-wrap font-mono text-sm leading-relaxed text-fg">
      {output}
    </pre>
  );
}

export function History({ entries }: HistoryProps) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-3">
      {entries.map((entry, i) => (
        <div key={i} className="mb-2">
          {entry.command && (
            <div className="flex items-start text-sm">
              <Prompt />
              <span className="text-fg">{entry.command}</span>
            </div>
          )}
          <OutputBlock output={entry.output} format={entry.format ?? 'plain'} />
        </div>
      ))}
    </div>
  );
}
