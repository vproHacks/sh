# vpro.sh

A dual-mode personal blog: GUI by default, with a vim-like reader available on desktop. Same markdown posts, themes, and metadata in both views.

**Live:** [vpro.sh](https://vpro.sh)

## Quick start

```bash
npm install
npm run dev
```

| URL | Mode |
|-----|------|
| http://localhost:3000/ | Entry (defaults to GUI; vim if preferred) |
| http://localhost:3000/gui/ | GUI blog |
| http://localhost:3000/ with `vpro-mode=vim` | Vim reader |

```bash
npm run build   # static export → out/
```

## How it works

```
/  ──► localStorage / default=gui ──► redirect ──► /gui/
         │
         └─ if mode=vim ──► Vim reader at /
                              │
         shared content ◄─────┘
              content/posts/
              src/lib/config.ts
              src/lib/themes.ts
```

- **GUI** (`/gui/`) — default for everyone; post listing, tags, about, projects
- **Vim** (`/`) — read-only vim-like buffers; switch via **Vim** button on desktop, or `:gui` to return
- **Content** — markdown files with frontmatter; built into static pages at `npm run build`
- **Deploy** — GitHub Actions → GitHub Pages (see [docs/deployment.md](docs/deployment.md))

## Docs

| Guide | Description |
|-------|-------------|
| [docs/content.md](docs/content.md) | Posts, site config, themes, assets |
| [docs/architecture.md](docs/architecture.md) | Stack, project layout, dual-mode rendering |
| [docs/vim.md](docs/vim.md) | Keys, ex commands, buffers |
| [docs/deployment.md](docs/deployment.md) | GitHub Pages setup and DNS |
