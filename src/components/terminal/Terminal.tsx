'use client';

import { useCallback, useEffect } from 'react';
import { BANNER } from '@/lib/themes';
import { navigateToGui } from '@/lib/navigation';
import type { PostsData } from '@/lib/posts-data';
import { useHistory } from '@/hooks/useHistory';
import { History } from './History';
import { Input } from './Input';

interface TerminalProps {
  postsData: PostsData;
}

export function Terminal({ postsData }: TerminalProps) {
  const { history, addEntry, clearHistory, setInitialOutput, navigateHistory } = useHistory();

  useEffect(() => {
    setInitialOutput(BANNER);
  }, [setInitialOutput]);

  const handleNavigateGui = useCallback(() => {
    navigateToGui();
  }, []);

  return (
    <div className="flex h-dvh flex-col border border-border bg-bg">
      <History entries={history} />
      <Input
        postsData={postsData}
        onSubmit={addEntry}
        onClear={clearHistory}
        navigateHistory={navigateHistory}
        onNavigateGui={handleNavigateGui}
      />
    </div>
  );
}
