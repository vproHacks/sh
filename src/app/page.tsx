import { getAllPosts, getAllTags, getPostBySlug } from '@/lib/content';
import { buildPostsData } from '@/lib/posts-data';
import { HomeClient } from './HomeClient';

export default function HomePage() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const contents: Record<string, string> = {};

  for (const post of posts) {
    const full = getPostBySlug(post.slug);
    if (full) {
      contents[post.slug] = full.content;
    }
  }

  const postsData = buildPostsData(posts, contents, tags);

  return <HomeClient postsData={postsData} />;
}
