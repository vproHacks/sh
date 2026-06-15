'use client';

import { useEffect } from 'react';
import { Terminal } from '@/components/terminal/Terminal';
import { useDeviceMode } from '@/hooks/useDeviceMode';
import { navigateToGui } from '@/lib/navigation';
import type { PostsData } from '@/lib/posts-data';

interface HomeClientProps {
  postsData: PostsData;
}

export function HomeClient({ postsData }: HomeClientProps) {
  const { mode, isReady } = useDeviceMode();

  useEffect(() => {
    if (isReady && mode === 'gui') {
      navigateToGui();
    }
  }, [isReady, mode]);

  if (!isReady) {
    return (
      <div className="flex h-dvh items-center justify-center text-muted">
        <span className="cursor-blink">Loading vpro.sh</span>
      </div>
    );
  }

  if (mode === 'gui') {
    return (
      <div className="flex h-dvh items-center justify-center text-muted">
        <span>Opening blog view...</span>
      </div>
    );
  }

  return <Terminal postsData={postsData} />;
}
