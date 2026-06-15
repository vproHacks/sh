'use client';

import { useEffect, useRef } from 'react';
import { MarkdownContent } from '@/components/MarkdownContent';

interface PostBufferProps {
  content: string;
  title: string;
  cursorLine: number;
  lineCount: number;
}

export function PostBuffer({ content, title, cursorLine, lineCount }: PostBufferProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0 || lineCount <= 1) {
      el.scrollTop = 0;
      return;
    }
    el.scrollTop = (cursorLine / (lineCount - 1)) * maxScroll;
  }, [cursorLine, lineCount]);

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto">
      <h1 className="px-4 pt-4 text-lg text-accent">{title}</h1>
      <div className="px-4 py-3">
        <MarkdownContent content={content} variant="vim" />
      </div>
    </div>
  );
}
