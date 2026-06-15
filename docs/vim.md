# Vim mode

Desktop alternate UI at `/`. Read-only vim-like reader over the same posts and themes as the GUI. GUI is the default for all new visitors; open vim via the **Vim** button in the GUI header (desktop only).

## Buffers

| Buffer | How to open |
|--------|-------------|
| Posts directory | Default on load; `:posts`; `-` / `:q` from other buffers |
| Post | `Enter` on a directory line; `:e <slug>` |
| Help | `:help` or `?` / `F1` |
| About | `:about` |
| Projects | `:projects` |
| Themes list | `:theme` (no args) |

## Modes

| Mode | Enter | Leave |
|------|-------|-------|
| NORMAL | default | — |
| COMMAND | `:` | `Esc` or `Enter` |
| SEARCH | `/` | `Esc` or `Enter` |

No insert mode — content is never edited.

## Normal keys

| Key | Action |
|-----|--------|
| `j` / `↓` | Line down |
| `k` / `↑` | Line up |
| `gg` | Top of buffer |
| `G` | Bottom of buffer |
| `Ctrl+d` / `Ctrl+u` | Half-page down / up |
| `Enter` | Open post under cursor (directory) |
| `-` / `Backspace` | Back to posts directory |
| `/` | Search |
| `n` / `N` | Next / previous match |
| `:` | Command-line |
| `Esc` | Cancel / clear search filter |
| `?` / `F1` | Help |

## Ex commands

| Command | Action |
|---------|--------|
| `:q` / `:quit` / `:q!` | Return to posts directory |
| `:gui` | Switch to GUI blog |
| `:e <slug>` / `:edit <slug>` | Open post |
| `:posts` | Open posts directory |
| `:about` | About buffer |
| `:projects` | Projects buffer |
| `:theme [id]` | List themes or set theme |
| `:help` | Help buffer |

Tab completes command names, post slugs (`:e`), and theme ids (`:theme`).

## Themes

Same theme set as GUI. Preference: `localStorage` key `vpro-theme`.

```
:theme
:theme dracula
```

## Mode preference

`localStorage` key `vpro-mode`: `gui` | `vim`. Legacy value `terminal` is migrated to `vim`. New visitors default to `gui`. Touch / narrow viewports still hide the Vim header button (`isDesktop`).

## Implementation

| Piece | Path |
|-------|------|
| UI | `src/components/vim/` |
| State / keys | `src/hooks/useVim.ts` |
| Ex commands | `src/lib/vim/commands.ts` |
| Buffer helpers | `src/lib/vim/buffers.ts` |
