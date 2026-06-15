'use client';

import { createContext, useContext } from 'react';
import type { PostsData } from '@/lib/posts-data';

const PostsContext = createContext<PostsData | null>(null);

export function PostsProvider({
  data,
  children,
}: {
  data: PostsData;
  children: React.ReactNode;
}) {
  return <PostsContext.Provider value={data}>{children}</PostsContext.Provider>;
}

export function usePosts(): PostsData {
  const ctx = useContext(PostsContext);
  if (!ctx) {
    throw new Error('usePosts must be used within PostsProvider');
  }
  return ctx;
}
