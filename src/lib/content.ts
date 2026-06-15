import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
}

export interface Post extends PostMeta {
  content: string;
}

function parsePost(slug: string, fileContents: string): Post {
  const { data, content } = matter(fileContents);
  return {
    slug,
    title: (data.title as string) ?? slug,
    date: (data.date as string) ?? '',
    tags: (data.tags as string[]) ?? [],
    description: (data.description as string) ?? '',
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const post = parsePost(slug, fileContents);
    const { content: _, ...meta } = post;
    return meta;
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  return parsePost(slug, fileContents);
}

export function getAllTags(): { tag: string; count: number }[] {
  const tagCounts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(tagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function searchPosts(query: string): PostMeta[] {
  const q = query.toLowerCase();
  return getAllPosts().filter((post) => {
    const postContent = getPostBySlug(post.slug);
    const inTitle = post.title.toLowerCase().includes(q);
    const inDesc = post.description.toLowerCase().includes(q);
    const inContent = postContent?.content.toLowerCase().includes(q) ?? false;
    const inTags = post.tags.some((t) => t.toLowerCase().includes(q));
    return inTitle || inDesc || inContent || inTags;
  });
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}
