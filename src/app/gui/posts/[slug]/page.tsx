import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllSlugs, getPostBySlug } from '@/lib/content';
import { PostContent } from '@/components/gui/PostContent';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | vpro.sh`,
    description: post.description,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <Link href="/gui/" className="text-sm text-muted hover:text-accent-2">
        &larr; Back to posts
      </Link>
      <header className="mt-4 mb-8">
        <time className="text-xs text-muted">{post.date.slice(0, 10)}</time>
        <h1 className="mt-1 text-2xl text-accent">{post.title}</h1>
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
      </header>
      <PostContent content={post.content} />
    </article>
  );
}
