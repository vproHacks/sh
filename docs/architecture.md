# Architecture

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router, `output: 'export'`) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Content | Markdown + `gray-matter` |
| Rendering | `react-markdown`, `remark-gfm`, `rehype-highlight` |
| Font | JetBrains Mono |
| Hosting | GitHub Pages |

## Entry and mode selection

```
                    ┌─────────────────┐
                    │   /  (entry)    │
                    └────────┬────────┘
                             │
              localStorage + default=gui
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   ┌─────────────────┐              ┌─────────────────┐
   │ Vim mode        │   :gui       │   GUI mode      │
   │  /              │ ──────────►  │   /gui/         │
   │  Read-only      │ ◄──────────  │   Blog layout   │
   │  vim reader     │  Vim button  │                 │
   └────────┬────────┘  (desktop)   └────────┬────────┘
            │                                 │
            └────────────┬────────────────────┘
                         ▼
              ┌─────────────────────┐
              │  Shared content     │
              │  content/posts/     │
              │  src/lib/config.ts  │
              │  src/lib/themes.ts  │
              └─────────────────────┘
```

`useDeviceMode` (`src/hooks/useDeviceMode.ts`):

1. `localStorage` key `vpro-mode` (`vim` | `gui`) if set (legacy `terminal` → `vim`)
2. Otherwise → `gui`
3. `isDesktop` (not coarse pointer and width ≥ 768) only controls whether the Header shows the Vim button

Mode switches use `window.location.assign` (`src/lib/navigation.ts`) for reliable static-export navigation.

## Project layout

```
vpro-sh/
├── content/posts/              # Markdown posts
├── public/                     # favicon, CNAME, .nojekyll
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, ThemeProvider
│   │   ├── page.tsx            # Loads posts → HomeClient
│   │   ├── HomeClient.tsx      # Mode detection
│   │   └── gui/                # GUI routes
│   ├── components/
│   │   ├── vim/                # Vim reader UI
│   │   ├── gui/                # Blog UI
│   │   ├── MarkdownContent.tsx
│   │   └── markdownComponents.tsx
│   ├── hooks/                  # useTheme, useDeviceMode, useVim
│   ├── lib/
│   │   ├── config.ts
│   │   ├── content.ts          # fs read at build time
│   │   ├── themes.ts
│   │   ├── vim/                # buffers, ex commands, types
│   │   ├── navigation.ts
│   │   └── posts-data.ts
│   └── styles/globals.css
└── .github/workflows/deploy.yml
```

## Dual-mode data flow

### Vim (client)

`src/app/page.tsx` (server) reads all posts via `content.ts` at build time and passes a serialized bundle to `Vim`:

- `posts` — metadata array
- `contents` — `Record<slug, markdown body>`

`useVim` and `src/lib/vim/*` operate on this bundle in the browser. No filesystem access at runtime.

### GUI (static generation)

`content.ts` uses Node `fs` during `next build`:

- `getAllPosts()` — listing pages
- `getPostBySlug()` — post pages
- `generateStaticParams` in `gui/posts/[slug]/page.tsx` — one HTML file per slug

## Theming

`ThemeProvider` (`src/hooks/useTheme.tsx`) writes theme colors to `:root` CSS variables and persists to `localStorage`. Vim and GUI share the same variables.

## Markdown pipeline

`MarkdownContent` + `markdownComponents.tsx`:

- GFM (tables, task lists, strikethrough)
- `rehype-highlight` for syntax colors (lowlight / highlight.js)
- Fenced blocks → `.code-block-wrapper` with optional language label
- Inline code → `.inline-code` (separate from block styling)

Variants: `gui` (blog prose) and `vim` (monospace prose, reuses `.prose-terminal` styles).
