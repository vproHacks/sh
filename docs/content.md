# Updating content

Most changes do not require editing React components. Rebuild after edits (`npm run build`) or push to trigger deployment.

## Blog posts

**Path:** `content/posts/*.md`

```markdown
---
title: "Post title"
date: "2026-06-15"
tags: ["tag-one", "tag-two"]
description: "Short summary for cards and search."
---

Body in markdown…
```

| Field | Purpose |
|-------|---------|
| `title` | Display name in vim, GUI, and browser tab |
| `date` | Sort order (newest first); `YYYY-MM-DD` |
| `tags` | GUI filter; shown in vim directory listing |
| `description` | Excerpt on the post listing page |

**Slug** — filename without `.md`. `content/posts/my-post.md` → slug `my-post`, URL `/gui/posts/my-post/`, vim `:e my-post`.

- **Add a post:** create `.md` in `content/posts/`, rebuild
- **Remove a post:** delete the file, rebuild

### Markdown support

Headings, emphasis, links, lists, blockquotes, fenced code (with language tags), tables, task lists. Reference implementation: `content/posts/markdown-formatting-sweep.md`.

Code blocks show a language label when a fence tag is set (e.g. ` ```typescript `).

## Site metadata

**Path:** `src/lib/config.ts`

| Key | Used for |
|-----|----------|
| `domain`, `title`, `description` | Branding and SEO |
| `author` | About buffers / GUI About page (`discord` shown as @vpro) |
| `prompt` | Branding username/hostname in GUI header |
| `social` | Links on About page |
| `about.summary`, `about.skills` | About copy |
| `projects` | GUI Projects page and vim `:projects` |

## Branding art

**Path:** `src/lib/themes.ts`

| Constant | Notes |
|----------|-------|
| `BANNER` | Optional ASCII art (legacy; unused by vim UI) |
| `NEOFETCH_ART` | Optional ASCII art (legacy) |

## Color themes

**Path:** `src/lib/themes.ts` — `themes` array

Each theme has `id`, `name`, and `colors`. Default: Gruvbox (`DEFAULT_THEME_ID`).

Vim: `:theme <id>`. GUI: dropdown in header. Preference stored in `localStorage` (`vpro-theme`).

To add a theme, append to `themes`. Colors map to CSS variables (`--bg`, `--fg`, `--accent`, …) in `src/styles/globals.css`.

## Static assets

**Path:** `public/`

| File | Purpose |
|------|---------|
| `favicon.svg` | Tab icon |
| `CNAME` | Custom domain for GitHub Pages |
| `.nojekyll` | **Required** — allows `_next/` to be served on GitHub Pages |
| `robots.txt` | Crawler hints |

## Page metadata

- **Global:** `src/app/layout.tsx` — `metadata` export
- **Per post:** `src/app/gui/posts/[slug]/page.tsx` — `generateMetadata`

## Quick reference

| Task | Action |
|------|--------|
| New post | `content/posts/<slug>.md` → build |
| Update bio / projects | `src/lib/config.ts` |
| Change header brand | `config.ts` → `prompt` |
| New theme | `src/lib/themes.ts` → `themes` |
| Extend vim ex commands | `src/lib/vim/commands.ts` |
