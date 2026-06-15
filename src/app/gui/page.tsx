import { getAllPosts, getAllTags } from '@/lib/content';
import { PostList } from '@/components/gui/PostList';

export default function GuiPostsPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div>
      <h1 className="mb-2 text-2xl text-accent">Posts</h1>
      <p className="mb-8 text-sm text-muted">Thoughts, notes, and write-ups.</p>
      <PostList posts={posts} tags={tags} />
    </div>
  );
}
