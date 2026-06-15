import { themes } from '@/lib/themes';
import type { PostsData } from '@/lib/posts-data';
import {
  createAboutBuffer,
  createDirectoryBuffer,
  createHelpBuffer,
  createPostBuffer,
  createProjectsBuffer,
} from '@/lib/vim/buffers';
import type { VimBuffer } from '@/lib/vim/types';
import { EX_COMMANDS } from '@/lib/vim/types';

export interface ExContext {
  postsData: PostsData;
  themeId: string;
  setThemeId: (id: string) => void;
  navigateToGui: () => void;
  currentBuffer: VimBuffer;
}

export interface ExResult {
  buffer?: VimBuffer;
  message?: string;
  navigateToGui?: boolean;
  /** Stay on directory; clear any overlay semantics */
  toDirectory?: boolean;
}

export function parseExCommand(input: string): { name: string; args: string[] } {
  const trimmed = input.replace(/^:/, '').trim();
  if (!trimmed) return { name: '', args: [] };
  const parts = trimmed.split(/\s+/);
  return { name: parts[0]!.toLowerCase(), args: parts.slice(1) };
}

export function dispatchExCommand(input: string, ctx: ExContext): ExResult {
  const { name, args } = parseExCommand(input);
  if (!name) return {};

  switch (name) {
    case 'q':
    case 'quit':
    case 'q!':
      if (ctx.currentBuffer.kind === 'directory') {
        return { message: 'Already at posts directory. Use :gui to leave vim.' };
      }
      return { toDirectory: true };

    case 'gui':
      return { navigateToGui: true, message: 'Switching to GUI...' };

    case 'posts':
      return { toDirectory: true };

    case 'help':
      return { buffer: createHelpBuffer() };

    case 'about':
      return { buffer: createAboutBuffer() };

    case 'projects':
      return { buffer: createProjectsBuffer() };

    case 'e':
    case 'edit': {
      const slug = args[0];
      if (!slug) return { message: 'E: :e requires a slug (e.g. :e hello-world)' };
      const content = ctx.postsData.contents[slug];
      const meta = ctx.postsData.posts.find((p) => p.slug === slug);
      if (content === undefined || !meta) {
        return { message: `E94: No matching post for ${slug}` };
      }
      return { buffer: createPostBuffer(slug, content, meta.title) };
    }

    case 'theme': {
      if (args.length === 0) {
        const lines = themes.map((t) => `  ${t.id.padEnd(12)} ${t.name}${t.id === ctx.themeId ? '  (current)' : ''}`);
        return {
          buffer: {
            kind: 'help',
            name: 'themes',
            lines: ['Themes — :theme <id>', '', ...lines],
          },
        };
      }
      const id = args[0]!.toLowerCase();
      const match = themes.find((t) => t.id === id);
      if (!match) return { message: `E: Unknown theme '${id}'. Try :theme` };
      ctx.setThemeId(match.id);
      return { message: `Theme set to ${match.name}` };
    }

    default:
      return { message: `E492: Not an editor command: ${name}` };
  }
}

export function completeExInput(input: string, postsData: PostsData): string {
  const withoutColon = input.replace(/^:/, '');
  const parts = withoutColon.split(/\s+/);
  const hasTrailingSpace = /\s$/.test(withoutColon);

  if (parts.length <= 1 && !hasTrailingSpace) {
    const prefix = (parts[0] ?? '').toLowerCase();
    const matches = EX_COMMANDS.filter((c) => c.startsWith(prefix));
    if (matches.length === 0) return input;
    const common = longestCommonPrefix(matches);
    return `:${common}`;
  }

  const cmd = (parts[0] ?? '').toLowerCase();
  const argPrefix = hasTrailingSpace ? '' : (parts[1] ?? '').toLowerCase();

  if (cmd === 'e' || cmd === 'edit') {
    const slugs = postsData.posts.map((p) => p.slug).filter((s) => s.startsWith(argPrefix));
    if (slugs.length === 0) return input;
    return `:e ${longestCommonPrefix(slugs)}`;
  }

  if (cmd === 'theme') {
    const ids = themes.map((t) => t.id).filter((id) => id.startsWith(argPrefix));
    if (ids.length === 0) return input;
    return `:theme ${longestCommonPrefix(ids)}`;
  }

  return input;
}

function longestCommonPrefix(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0]!;
  let prefix = items[0]!;
  for (let i = 1; i < items.length; i++) {
    const item = items[i]!;
    let j = 0;
    while (j < prefix.length && j < item.length && prefix[j] === item[j]) j++;
    prefix = prefix.slice(0, j);
    if (!prefix) break;
  }
  return prefix || items[0]!;
}

export function findSearchMatches(lines: string[], query: string): number[] {
  if (!query) return [];
  const q = query.toLowerCase();
  const matches: number[] = [];
  lines.forEach((line, i) => {
    if (line.toLowerCase().includes(q)) matches.push(i);
  });
  return matches;
}

export function filterDirectoryLines(lines: string[], query: string): string[] {
  if (!query) return lines;
  const q = query.toLowerCase();
  return lines.filter((line) => line.toLowerCase().includes(q));
}

/** Re-export createDirectoryBuffer for hook use */
export { createDirectoryBuffer };
