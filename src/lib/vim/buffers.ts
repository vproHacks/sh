import { siteConfig } from '@/lib/config';
import type { PostMeta } from '@/lib/content';
import type { PostsData } from '@/lib/posts-data';
import type { VimBuffer } from '@/lib/vim/types';

export function formatDirectoryLine(post: PostMeta): string {
  const tags = post.tags.length > 0 ? ` [${post.tags.join(', ')}]` : '';
  return `${post.date}  ${post.slug.padEnd(28)}  ${post.title}${tags}`;
}

export function createDirectoryBuffer(posts: PostMeta[]): VimBuffer {
  if (posts.length === 0) {
    return {
      kind: 'directory',
      name: 'posts',
      lines: ['(no posts — add markdown files under content/posts/)'],
    };
  }
  return {
    kind: 'directory',
    name: 'posts',
    lines: posts.map(formatDirectoryLine),
  };
}

export function createPostBuffer(slug: string, content: string, title: string): VimBuffer {
  const lines = content.length > 0 ? content.split('\n') : ['(empty)'];
  return {
    kind: 'post',
    name: `${slug}.md`,
    slug,
    lines,
  };
}

export function createHelpBuffer(): VimBuffer {
  const lines = [
    'vpro.sh vim reader — help',
    '',
    'MODES',
    '  NORMAL     navigate buffers',
    '  COMMAND    type after :',
    '  SEARCH     type after /',
    '',
    'NORMAL KEYS',
    '  j / ↓           line down',
    '  k / ↑           line up',
    '  gg              top of buffer',
    '  G               bottom of buffer',
    '  Ctrl+d / Ctrl+u half-page down / up',
    '  Enter           open post under cursor (directory)',
    '  - / Backspace   back to posts directory',
    '  /               search',
    '  n / N           next / previous match',
    '  :               command-line',
    '  Esc             cancel command/search',
    '',
    'EX COMMANDS',
    '  :q / :quit      return to posts (or stay if already there)',
    '  :gui            switch to GUI blog',
    '  :e <slug>       open post by slug',
    '  :posts          open posts directory',
    '  :about          about buffer',
    '  :projects       projects buffer',
    '  :theme [id]     list or set theme',
    '  :help           this help',
    '',
    'Press - or :q to leave this buffer.',
  ];
  return { kind: 'help', name: 'help', lines };
}

export function createAboutBuffer(): VimBuffer {
  const { author, about, social } = siteConfig;
  const lines = [
    `About — ${author.name}`,
    '',
    about.summary,
    '',
    'Skills',
    ...about.skills.map((s) => `  - ${s}`),
    '',
    'Contact',
    `  Discord: @${author.discord}`,
    `  Location: ${author.location}`,
    '',
    'Links',
    `  Twitter: ${social.twitter}`,
  ];
  return { kind: 'about', name: 'about', lines };
}

export function createProjectsBuffer(): VimBuffer {
  const lines = ['Projects', ''];
  for (const project of siteConfig.projects) {
    lines.push(project.name);
    lines.push(`  ${project.description}`);
    lines.push(`  ${project.url}`);
    lines.push(`  [${project.tech.join(', ')}]`);
    lines.push('');
  }
  return { kind: 'projects', name: 'projects', lines };
}

export function resolvePostSlug(postsData: PostsData, cursorLine: number, directoryLines: string[]): string | null {
  const posts = postsData.posts;
  if (posts.length === 0) return null;
  if (cursorLine < 0 || cursorLine >= posts.length) return null;
  // When filtered, directory lines may be a subset — match by line text
  const line = directoryLines[cursorLine];
  if (!line) return null;
  const match = posts.find((p) => formatDirectoryLine(p) === line);
  return match?.slug ?? posts[cursorLine]?.slug ?? null;
}
