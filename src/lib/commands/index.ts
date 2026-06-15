import { siteConfig } from '@/lib/config';
import type { PostsData } from '@/lib/posts-data';
import { BANNER, NEOFETCH_ART, themes } from '@/lib/themes';

export interface CommandContext {
  setThemeId: (id: string) => void;
  themeId: string;
  navigateToGui: () => void;
  clearHistory: () => void;
  postsData: PostsData;
}

export interface CommandResult {
  output: string;
  format?: 'plain' | 'markdown';
  clear?: boolean;
  navigateToGui?: boolean;
}

type CommandHandler = (args: string[], ctx: CommandContext) => Promise<CommandResult> | CommandResult;

function searchPosts(data: PostsData, query: string) {
  const q = query.toLowerCase();
  return data.posts.filter((post) => {
    const content = data.contents[post.slug] ?? '';
    return (
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      content.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
}

function buildCommands(): Record<string, { description: string; handler: CommandHandler }> {
  return {
    help: {
      description: 'List all available commands',
      handler: () => {
        const allCommands = buildCommands();
        const lines = Object.entries(allCommands)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([name, { description }]) => `  ${name.padEnd(16)} ${description}`);
        return { output: `Available commands:\n\n${lines.join('\n')}` };
      },
    },

    banner: {
      description: 'Show the welcome banner',
      handler: () => ({ output: BANNER }),
    },

    clear: {
      description: 'Clear the terminal screen',
      handler: (_, ctx) => {
        ctx.clearHistory();
        return { output: '', clear: true };
      },
    },

    posts: {
      description: 'List all blog posts',
      handler: (_, ctx) => {
        const { posts } = ctx.postsData;
        if (posts.length === 0) {
          return { output: 'No posts found.' };
        }
        const lines = posts.map((p) => {
          const date = p.date.slice(0, 10);
          const tags = p.tags.length ? ` [${p.tags.join(', ')}]` : '';
          return `  ${date}  ${p.slug.padEnd(24)} ${p.title}${tags}`;
        });
        return { output: `Posts (${posts.length}):\n\n${lines.join('\n')}\n\nUse: cat <slug>` };
      },
    },

    cat: {
      description: 'Read a blog post by slug',
      handler: (args, ctx) => {
        if (!args[0]) {
          return { output: 'Usage: cat <slug>\nRun "posts" to see available slugs.' };
        }
        const post = ctx.postsData.posts.find((p) => p.slug === args[0]);
        const content = ctx.postsData.contents[args[0]];
        if (!post || !content) {
          return { output: `Post not found: ${args[0]}` };
        }
        const header = `# ${post.title}\n${post.date.slice(0, 10)} | ${post.tags.join(', ')}\n\n---\n\n`;
        return { output: header + content, format: 'markdown' };
      },
    },

    tags: {
      description: 'List all tags with post counts',
      handler: (_, ctx) => {
        const { tags } = ctx.postsData;
        if (tags.length === 0) {
          return { output: 'No tags found.' };
        }
        const lines = tags.map(
          (t) => `  ${t.tag.padEnd(20)} (${t.count} post${t.count === 1 ? '' : 's'})`,
        );
        return { output: `Tags:\n\n${lines.join('\n')}` };
      },
    },

    search: {
      description: 'Search posts by title, content, or tags',
      handler: (args, ctx) => {
        if (!args[0]) {
          return { output: 'Usage: search <query>' };
        }
        const results = searchPosts(ctx.postsData, args.join(' '));
        if (results.length === 0) {
          return { output: `No results for "${args.join(' ')}".` };
        }
        const lines = results.map((p) => `  ${p.slug.padEnd(24)} ${p.title}`);
        return { output: `Found ${results.length} result(s):\n\n${lines.join('\n')}` };
      },
    },

    about: {
      description: 'About the author',
      handler: () => {
        const { author, about } = siteConfig;
        return {
          output: `${author.name}\n${'─'.repeat(30)}\n\n${about.summary}\n\nSkills: ${about.skills.join(', ')}\nLocation: ${author.location}\nEmail: ${author.email}`,
        };
      },
    },

    projects: {
      description: 'List projects',
      handler: () => {
        const lines = siteConfig.projects.map((p) => {
          return `  ${p.name}\n    ${p.description}\n    Tech: ${p.tech.join(', ')}\n    ${p.url}`;
        });
        return { output: `Projects:\n\n${lines.join('\n\n')}` };
      },
    },

    whoami: {
      description: 'Display current user identity',
      handler: () => ({
        output: `${siteConfig.prompt.username} — guest on ${siteConfig.domain}`,
      }),
    },

    neofetch: {
      description: 'Display system info with ASCII art',
      handler: (_, ctx) => {
        const postCount = ctx.postsData.posts.length;
        const theme = themes.find((t) => t.id === ctx.themeId)?.name ?? 'Unknown';
        const info = [
          `${NEOFETCH_ART}`,
          '',
          `  ${siteConfig.author.name}@${siteConfig.domain}`,
          `  ${'─'.repeat(28)}`,
          `  OS: vpro.sh terminal`,
          `  Host: ${siteConfig.domain}`,
          `  Theme: ${theme}`,
          `  Posts: ${postCount}`,
          `  Shell: vpro-sh`,
          `  Uptime: since you arrived`,
        ];
        return { output: info.join('\n') };
      },
    },

    quote: {
      description: 'Get a random inspirational quote',
      handler: async () => {
        try {
          const res = await fetch('https://api.quotable.io/random');
          if (!res.ok) throw new Error('fetch failed');
          const data = (await res.json()) as { content: string; author: string };
          return { output: `"${data.content}"\n\n— ${data.author}` };
        } catch {
          return {
            output:
              '"The best way to predict the future is to invent it."\n\n— Alan Kay',
          };
        }
      },
    },

    theme: {
      description: 'Switch color theme (no arg = list themes)',
      handler: (args, ctx) => {
        if (!args[0]) {
          const lines = themes.map(
            (t) => `  ${t.id.padEnd(12)} ${t.name}${t.id === ctx.themeId ? ' (active)' : ''}`,
          );
          return { output: `Available themes:\n\n${lines.join('\n')}\n\nUsage: theme <name>` };
        }
        const match = themes.find((t) => t.id === args[0].toLowerCase());
        if (!match) {
          return { output: `Unknown theme: ${args[0]}. Run "theme" to list available themes.` };
        }
        ctx.setThemeId(match.id);
        return { output: `Theme switched to ${match.name}.` };
      },
    },

    gui: {
      description: 'Switch to GUI blog mode',
      handler: () => ({ output: 'Switching to GUI mode...', navigateToGui: true }),
    },
  };
}

const commands = buildCommands();

export function getCommandNames(): string[] {
  return Object.keys(commands);
}

export function commandExists(name: string): boolean {
  return name in commands;
}

export async function executeCommand(
  input: string,
  ctx: CommandContext,
): Promise<CommandResult> {
  const trimmed = input.trim();
  if (!trimmed) {
    return { output: '' };
  }

  const [cmd, ...args] = trimmed.split(/\s+/);
  const command = cmd.toLowerCase();

  if (command === 'clear') {
    ctx.clearHistory();
    return { output: '', clear: true };
  }

  const entry = commands[command];
  if (!entry) {
    return {
      output: `Command not found: ${command}. Type 'help' for available commands.`,
    };
  }

  return entry.handler(args, ctx);
}

export function tabComplete(input: string, postsData: PostsData): string {
  const trimmed = input.trim();
  if (!trimmed) return input;

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();

  if (parts.length === 1) {
    const matches = getCommandNames().filter((name) => name.startsWith(cmd));
    if (matches.length === 1) {
      return matches[0];
    }
  }

  if (cmd === 'cat' && parts.length === 2) {
    const partial = parts[1].toLowerCase();
    const slugs = postsData.posts.map((p) => p.slug);
    const matches = slugs.filter((s) => s.startsWith(partial));
    if (matches.length === 1) {
      return `cat ${matches[0]}`;
    }
  }

  if (cmd === 'theme' && parts.length === 2) {
    const partial = parts[1].toLowerCase();
    const matches = themes.filter((t) => t.id.startsWith(partial));
    if (matches.length === 1) {
      return `theme ${matches[0].id}`;
    }
  }

  return input;
}
