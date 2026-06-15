'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import type { Components } from 'react-markdown';
import { sharedMarkdownComponents } from '@/components/markdownComponents';

type Variant = 'terminal' | 'gui';

interface MarkdownContentProps {
  content: string;
  variant?: Variant;
}

const terminalComponents: Components = {
  ...sharedMarkdownComponents,
  h1: ({ children }) => <h1 className="text-accent">{children}</h1>,
  h2: ({ children }) => <h2 className="text-accent">{children}</h2>,
  h3: ({ children }) => <h3 className="text-accent-2">{children}</h3>,
  h4: ({ children }) => <h4 className="text-accent-2">{children}</h4>,
  a: ({ href, children }) => (
    <a href={href} className="text-accent-2 underline" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="list-disc">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal">{children}</ol>,
  li: ({ children }) => <li className="ml-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-[3px] border-accent pl-4 text-muted">{children}</blockquote>
  ),
  hr: () => <hr className="my-4 border-border" />,
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto">
      <table className="w-full border-collapse border border-border text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-border bg-border/40 px-3 py-1 text-left text-accent">{children}</th>
  ),
  td: ({ children }) => <td className="border border-border px-3 py-1">{children}</td>,
  input: ({ checked }) => (
    <input type="checkbox" checked={checked} readOnly className="mr-2 accent-accent" />
  ),
};

const guiComponents: Components = {
  ...sharedMarkdownComponents,
  ul: ({ children }) => <ul className="list-disc">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal">{children}</ol>,
  li: ({ children }) => <li className="ml-1">{children}</li>,
  a: ({ href, children }) => (
    <a href={href} className="text-accent-2 underline" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto">
      <table className="w-full border-collapse border border-border text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-border bg-border/40 px-3 py-1 text-left text-accent">{children}</th>
  ),
  td: ({ children }) => <td className="border border-border px-3 py-1">{children}</td>,
};

export function MarkdownContent({ content, variant = 'gui' }: MarkdownContentProps) {
  const className = variant === 'terminal' ? 'prose-terminal' : 'prose-gui';

  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          [
            rehypeHighlight,
            {
              aliases: {
                typescript: ['ts'],
                markdown: ['md'],
                bash: ['sh', 'shell'],
                javascript: ['js'],
              },
            },
          ],
        ]}
        components={variant === 'terminal' ? terminalComponents : guiComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
