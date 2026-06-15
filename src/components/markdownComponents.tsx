import type { Components } from 'react-markdown';
import { Children, isValidElement, type ReactNode } from 'react';

function getLanguageFromCodeChild(children: ReactNode): string | null {
  const child = Children.toArray(children).find(isValidElement);
  if (!child || typeof child.props !== 'object' || child.props === null) {
    return null;
  }

  const className = 'className' in child.props ? String(child.props.className ?? '') : '';
  const match = /language-([\w-]+)/.exec(className);
  return match?.[1] ?? null;
}

export const sharedMarkdownComponents: Partial<Components> = {
  pre: ({ children }) => {
    const language = getLanguageFromCodeChild(children);

    return (
      <div className="code-block-wrapper">
        {language && <span className="code-block-label">{language}</span>}
        <pre className="code-block">{children}</pre>
      </div>
    );
  },
  code: ({ className, children, node: _node, ...props }) => {
    const text = String(children);
    const isBlock =
      Boolean(className) ||
      text.includes('\n') ||
      className?.includes('hljs') ||
      className?.includes('language-');

    if (isBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code className="inline-code" {...props}>
        {children}
      </code>
    );
  },
};
