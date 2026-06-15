import { MarkdownContent } from '@/components/MarkdownContent';

interface PostContentProps {
  content: string;
}

export function PostContent({ content }: PostContentProps) {
  return <MarkdownContent content={content} variant="gui" />;
}
