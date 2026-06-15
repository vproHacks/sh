import Link from 'next/link';
import type { PostMeta } from '@/lib/content';

interface PostCardProps {
  post: PostMeta;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="border border-border p-4 transition-colors hover:border-accent">
      <Link href={`/gui/posts/${post.slug}/`} className="block">
        <time className="text-xs text-muted">{post.date.slice(0, 10)}</time>
        <h2 className="mt-1 text-lg text-accent">{post.title}</h2>
        {post.description && <p className="mt-2 text-sm text-muted">{post.description}</p>}
        {post.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="border border-border px-2 py-0.5 text-xs text-accent-2"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </article>
  );
}
