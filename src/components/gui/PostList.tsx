'use client';

import { useMemo, useState } from 'react';
import type { PostMeta } from '@/lib/content';
import { PostCard } from './PostCard';

interface PostListProps {
  posts: PostMeta[];
  tags: { tag: string; count: number }[];
}

export function PostList({ posts, tags }: PostListProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!activeTag) return posts;
    return posts.filter((p) => p.tags.includes(activeTag));
  }, [posts, activeTag]);

  return (
    <div>
      {tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`cursor-pointer border px-3 py-1 text-xs ${
              activeTag === null
                ? 'border-accent text-accent'
                : 'border-border text-muted hover:border-accent-2'
            }`}
          >
            All ({posts.length})
          </button>
          {tags.map(({ tag, count }) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`cursor-pointer border px-3 py-1 text-xs ${
                activeTag === tag
                  ? 'border-accent text-accent'
                  : 'border-border text-muted hover:border-accent-2'
              }`}
            >
              {tag} ({count})
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <p className="text-muted">No posts found.</p>
        ) : (
          filtered.map((post) => <PostCard key={post.slug} post={post} />)
        )}
      </div>
    </div>
  );
}
