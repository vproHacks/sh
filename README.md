# vpro.sh

A dual-mode personal blog at [vpro.sh](https://vpro.sh). Desktop visitors get an interactive terminal; phones and tablets get a conventional blog layout. Both modes share the same markdown posts, themes, and site metadata.

## What this site does

- **Terminal mode** (`/`) — A browser-based shell with commands for browsing posts, reading content, switching themes, and viewing about/projects info. Intended for keyboard users on desktop.
- **GUI mode** (`/gui/`) — A readable blog with post listings, tag filters, individual post pages, and dedicated About and Projects pages. Default for touch devices; reachable from terminal via the `gui` command.
- **Shared content** — Blog posts are plain Markdown files. Edit them once; they render in both modes with syntax highlighting, tables, task lists, and other GFM features.
- **Switchable themes** — Gruvbox, Nord, Dracula, Monokai, Solarized Dark, and Tokyo Night. The active theme persists in `localStorage` across modes.
- **Static deployment** — Built with Next.js static export and deployed to GitHub Pages.

---

## Quick start

```bash
npm install
npm run dev
```

| URL | Mode |
|-----|------|
| http://localhost:3000/ | Terminal |
| http://localhost:3000/gui/ | GUI blog |

Production build:

```bash
npm run build    # output in out/
npm run lint
```

Preview the static export:

```bash
npx serve out
```

---

## Updating content

Most day-to-day changes do not require touching React components. Edit the files below, then rebuild or push to deploy.

### Blog posts

**Location:** `content/posts/*.md`

Each post is a Markdown file with YAML frontmatter:

```markdown
---
title: "Post title"
date: "2026-06-15"
tags: ["tag-one", "tag-two"]
description: "Short summary shown on post cards and in search."
---

Your markdown content here...
```

| Field | Purpose |
|-------|---------|
| `title` | Display name in terminal, GUI, and browser tab |
| `date` | Sort order (newest first); use `YYYY-MM-DD` |
| `tags` | Filtering in GUI; shown in `tags` / `posts` terminal commands |
| `description` | Excerpt on the post listing page |

The **slug** (used in URLs and `cat <slug>`) is the filename without `.md`. For `content/posts/my-post.md`, the slug is `my-post` and the GUI URL is `/gui/posts/my-post/`.

**Adding a post:** Create a new `.md` file in `content/posts/`, then run `npm run build`. Next.js generates a static page for each slug at build time.

**Removing a post:** Delete the `.md` file and rebuild.

**Markdown features:** Headings, emphasis, links, lists, blockquotes, fenced code blocks (with optional language tags), tables, and task lists. See `content/posts/markdown-formatting-sweep.md` for a full reference.

### Site identity and metadata

**Location:** `src/lib/config.ts`

| Section | What to change |
|---------|----------------|
| `domain`, `title`, `description` | Site name, SEO, and branding |
| `author` | Name, email, bio, location — used by `about`, `whoami`, and GUI About page |
| `prompt` | Terminal prompt (`visitor@vpro.sh:~$`) |
| `social` | GitHub, Twitter, LinkedIn links on the About page |
| `about.summary`, `about.skills` | About page copy and skills list |
| `projects` | Project cards on GUI Projects page and `projects` terminal command |

### Terminal branding (ASCII art)

**Location:** `src/lib/themes.ts`

| Constant | Used by |
|----------|---------|
| `BANNER` | Shown on terminal load and `banner` command |
| `NEOFETCH_ART` | `neofetch` command output |

### Color themes

**Location:** `src/lib/themes.ts` — `themes` array

Each theme has an `id` (used with `theme <id>` in terminal), a display `name`, and a `colors` object. The default theme is Gruvbox (`DEFAULT_THEME_ID`).

To add a theme, append an entry to `themes`. Theme colors are applied as CSS custom properties (`--bg`, `--fg`, `--accent`, etc.) consumed by Tailwind and `src/styles/globals.css`.

### Static assets

**Location:** `public/`

| File | Purpose |
|------|---------|
| `favicon.svg` | Browser tab icon |
| `CNAME` | Custom domain for GitHub Pages (`vpro.sh`) |
| `.nojekyll` | Required so GitHub Pages serves the `_next/` asset directory |
| `robots.txt` | Crawler hints |

### Page metadata (global)

**Location:** `src/app/layout.tsx` — `metadata` export for default title, description, and favicon.

Individual post pages set their own title in `src/app/gui/posts/[slug]/page.tsx` via `generateMetadata`.

---

## Architecture

### Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Content | Markdown + `gray-matter` frontmatter |
| Rendering | `react-markdown`, `remark-gfm`, `rehype-highlight` |
| Font | JetBrains Mono |
| Hosting | GitHub Pages |

### High-level flow

```
                    ┌─────────────────┐
                    │   /  (entry)    │
                    └────────┬────────┘
                             │
              device mode + localStorage
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   ┌─────────────────┐              ┌─────────────────┐
   │ Terminal mode   │   gui cmd    │   GUI mode      │
   │  /              │ ──────────►  │   /gui/         │
   │  Interactive    │ ◄──────────  │   Blog layout   │
   │  shell          │  Terminal btn │                 │
   └────────┬────────┘              └────────┬────────┘
            │                                 │
            └────────────┬────────────────────┘
                         ▼
              ┌─────────────────────┐
              │  Shared content   │
              │  content/posts/   │
              │  src/lib/config.ts│
              │  src/lib/themes.ts│
              └─────────────────────┘
```

### Project structure

```
term-site/
├── content/posts/           # Blog posts (markdown)
├── public/                  # Static assets (favicon, CNAME, .nojekyll)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout, font, ThemeProvider
│   │   ├── page.tsx         # Server entry → HomeClient (terminal)
│   │   ├── HomeClient.tsx   # Device detection, terminal vs redirect
│   │   └── gui/             # GUI routes
│   │       ├── page.tsx     # Post listing
│   │       ├── about/
│   │       ├── projects/
│   │       └── posts/[slug]/
│   ├── components/
│   │   ├── terminal/        # Shell UI (Input, History, Prompt)
│   │   ├── gui/             # Blog UI (Header, PostList, PostCard)
│   │   ├── MarkdownContent.tsx
│   │   └── markdownComponents.tsx
│   ├── hooks/               # useTheme, useDeviceMode, useHistory
│   ├── lib/
│   │   ├── config.ts        # Site metadata
│   │   ├── content.ts       # Read/parse posts at build time
│   │   ├── themes.ts        # Themes + ASCII art
│   │   ├── commands/        # Terminal command handlers
│   │   ├── navigation.ts    # Mode switching (full page nav)
│   │   └── posts-data.ts    # Post bundle for client terminal
│   └── styles/globals.css
└── .github/workflows/deploy.yml
```

### Dual-mode rendering

**Terminal** runs entirely on the client. At build time, `src/app/page.tsx` reads all posts via `content.ts` and passes them to `Terminal` as serialized data (metadata + raw markdown). Commands like `cat` and `search` operate on that in-memory bundle — they do not read the filesystem at runtime.

**GUI** pages are statically generated at build time. `getAllPosts()` and `getPostBySlug()` in `content.ts` use Node `fs` during `next build`. Each post slug becomes a page under `/gui/posts/<slug>/`.

**Mode detection** (`useDeviceMode`):

1. `localStorage` preference (`vpro-mode`: `terminal` | `gui`) wins if set
2. Otherwise, touch devices and viewports under 768px default to GUI
3. Desktop with a keyboard defaults to terminal

Mode switches use `window.location.assign` for reliable navigation with static export.

### Terminal commands

| Command | Description |
|---------|-------------|
| `help` | List commands |
| `banner` | Show welcome ASCII art |
| `clear` / Ctrl+L | Clear screen |
| `posts` | List all posts |
| `cat <slug>` | Read a post (markdown rendered) |
| `tags` | List tags with counts |
| `search <query>` | Search posts |
| `about` | Author info |
| `projects` | Project list |
| `whoami` | Identity line |
| `neofetch` | ASCII logo + site stats |
| `quote` | Random quote |
| `theme [name]` | Switch or list themes |
| `gui` | Open GUI blog |

Commands are defined in `src/lib/commands/index.ts`. To add a command, add an entry to the `buildCommands()` object.

### Theming

Themes are objects in `src/lib/themes.ts`. `ThemeProvider` (`src/hooks/useTheme.tsx`) applies colors to CSS variables on `:root` and persists the choice to `localStorage` under `vpro-theme`. Both terminal and GUI read the same variables, so switching in one mode carries over to the other.

### Markdown pipeline

`MarkdownContent` renders post bodies in both modes via `react-markdown`:

- **GFM** — tables, task lists, strikethrough
- **Syntax highlighting** — `rehype-highlight` (highlight.js via lowlight)
- **Code blocks** — unified block styling with an optional language label in the corner
- **Inline code** — separate styling from fenced blocks

---

## Deployment (GitHub Pages)

1. Push to the `main` branch (or update the branch name in `.github/workflows/deploy.yml` to match your default branch).
2. In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Ensure DNS for `vpro.sh` points to GitHub Pages. `public/CNAME` is copied into `out/` on build.

The workflow builds with `npm run build` and uploads the `out/` directory.

**Important:** `public/.nojekyll` must be present. Without it, GitHub Pages ignores `_next/` and the site will load without CSS or JavaScript.

If deploying to a repository subdirectory (e.g. `username.github.io/repo-name/`), set `basePath` in `next.config.ts`.

---

## Common tasks

| Task | Steps |
|------|-------|
| Publish a new post | Add `content/posts/slug.md` → `npm run build` → push |
| Update bio or projects | Edit `src/lib/config.ts` → rebuild |
| Change terminal prompt | Edit `prompt` in `config.ts` |
| Add a color theme | Add entry to `themes` in `themes.ts` |
| Add a terminal command | Edit `src/lib/commands/index.ts` |
| Change deploy branch | Edit `on.push.branches` in `.github/workflows/deploy.yml` |

---

## License

Private project. Adjust as needed for your own deployment.
