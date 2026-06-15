export const siteConfig = {
  domain: 'vpro.sh',
  title: 'vpro.sh',
  description: 'A dual-mode blog — GUI by default, vim reader on desktop',
  author: {
    name: 'vpro',
    username: 'vpro',
    discord: 'vpro',
    bio: 'Hoping to be the world\'s first full-stack engineer. Silicon to Distributed Systems',
    location: 'Toronto',
  },
  prompt: {
    username: 'visitor',
    hostname: 'vpro.sh',
  },
  social: {
    twitter: 'https://twitter.com/vpro8725',
  },
  about: {
    summary:
      'Welcome to vpro.sh — my personal pseudo-anonymous blog where I yap. I write about engineering, cheddar broccoli soup, and my insights on the world.',
    skills: ['IC Design', 'Compilers', 'Machine Intelligence', 'Neuromorphics', 'Robotics'],
  },
  projects: [
    {
      name: 'vpro.sh',
      description: 'This dual-mode blog you are browsing right now (GUI + vim reader).',
      url: 'https://vpro.sh',
      tech: ['Next.js', 'TypeScript', 'Tailwind'],
    },
  ],
} as const;

export type Project = (typeof siteConfig.projects)[number];
