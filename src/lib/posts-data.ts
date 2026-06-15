import type { PostMeta } from '@/lib/content';

export interface PostsData {
  posts: PostMeta[];
  contents: Record<string, string>;
  tags: { tag: string; count: number }[];
}

export function buildPostsData(
  posts: PostMeta[],
  contents: Record<string, string>,
  tags: { tag: string; count: number }[],
): PostsData {
  return { posts, contents, tags };
}
