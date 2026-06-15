'use client';

import { Header } from '@/components/gui/Header';
import { siteConfig } from '@/lib/config';

export function GuiShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-8">{children}</main>
      <footer className="border-t border-border px-4 py-4 text-center text-xs text-muted md:px-8">
        {siteConfig.domain} &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
