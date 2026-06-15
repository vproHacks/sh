---
title: "Markdown Formatting Sweep"
date: "2026-06-01"
tags: ["meta", "formatting", "test"]
description: "A comprehensive test of every markdown feature supported on vpro.sh."
---

This post exercises every markdown feature the blog supports. Use it to verify rendering in both terminal (`cat markdown-formatting-sweep`) and GUI modes. I'm keeping this post up so you can appreciate the markdown rendering capabilities of this website (that I will probably not use).

## Headings

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

## Text emphasis

Regular paragraph text with **bold**, *italic*, ***bold italic***, ~~strikethrough~~, and `inline code`.

A second paragraph to confirm spacing between blocks.

## Links

Visit [vpro.sh](https://vpro.sh) or see the [GitHub markdown spec](https://github.github.com/gfm/).

## Unordered lists

- First item
- Second item
- Third item with **bold** inside
  - Nested item A
  - Nested item B
- Fourth item

## Ordered lists

1. First step
2. Second step
3. Third step
   1. Nested step one
   2. Nested step two
4. Fourth step

## Task lists

- [x] Headings render correctly
- [x] Lists show bullets and numbers
- [ ] Images (optional — add later)
- [ ] Custom components

## Blockquote

> This is a blockquote.
>
> It can span multiple paragraphs and include **formatting**.

## Code blocks

Inline: `const greeting = "vpro.sh";`

Fenced block with syntax highlighting:

```typescript
interface Post {
  slug: string;
  title: string;
  tags: string[];
}

function greet(name: string): string {
  return `Hello from ${name}`;
}
```

Plain fenced block:

```
visitor@vpro.sh:~$ cat markdown-formatting-sweep
# Markdown Formatting Sweep
2026-06-01 | meta, formatting, test
```

## Horizontal rule

Content above the rule.

---

Content below the rule.

## Table

| Feature | Terminal | GUI |
|---------|----------|-----|
| Headings | Yes | Yes |
| Lists | Yes | Yes |
| Code | Yes | Yes |
| Tables | Yes | Yes |
| Task lists | Yes | Yes |

## Mixed content

Here's a list inside a section with a table nearby:

- Item with a [link](https://vpro.sh)
- Item with `code`
- Item with > nested quote attempt

End of formatting sweep. If everything above looks right, markdown rendering is in good shape.
