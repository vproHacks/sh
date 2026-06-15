'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/lib/config';
import { navigateToTerminal } from '@/lib/navigation';
import { useDeviceMode } from '@/hooks/useDeviceMode';
import { ThemeSwitcher } from './ThemeSwitcher';

const navLinks = [
  { href: '/gui/', label: 'Posts' },
  { href: '/gui/about/', label: 'About' },
  { href: '/gui/projects/', label: 'Projects' },
];

export function Header() {
  const pathname = usePathname();
  const { isDesktop } = useDeviceMode();

  return (
    <header className="border-b border-border px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
        <Link href="/gui/" className="text-lg font-bold">
          <span className="text-success">{siteConfig.prompt.username}</span>
          <span className="text-fg">@</span>
          <span className="text-accent-2">{siteConfig.domain}</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/gui/'
                ? pathname === '/gui/' || pathname.startsWith('/gui/posts/')
                : pathname === link.href || pathname.startsWith(`${link.href}`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? 'text-accent' : 'text-muted hover:text-fg'}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeSwitcher />
          {isDesktop && (
            <button
              onClick={navigateToTerminal}
              className="cursor-pointer border border-border px-2 py-1 text-muted hover:border-accent hover:text-accent"
            >
              Terminal
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
