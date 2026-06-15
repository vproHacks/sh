import { siteConfig } from '@/lib/config';

export function Prompt() {
  const { username, hostname } = siteConfig.prompt;
  return (
    <span className="shrink-0 select-none">
      <span className="text-success">{username}</span>
      <span className="text-fg">@</span>
      <span className="text-accent-2">{hostname}</span>
      <span className="text-fg">:~$ </span>
    </span>
  );
}
