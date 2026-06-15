export const siteConfig = {
  domain: 'vpro.sh',
  title: 'vpro.sh',
  description: 'A terminal-style blog by Vraj',
  author: {
    name: 'Vraj',
    username: 'vraj',
    email: 'hello@vpro.sh',
    bio: 'Developer, writer, and terminal enthusiast. Building things at the intersection of code and creativity.',
    location: 'Earth',
  },
  prompt: {
    username: 'visitor',
    hostname: 'vpro.sh',
  },
  social: {
    github: 'https://github.com/vraj',
    twitter: 'https://twitter.com/vraj',
    linkedin: 'https://linkedin.com/in/vraj',
  },
  about: {
    summary:
      'Welcome to vpro.sh — my personal blog and digital home. I write about software, systems, and the craft of building things.',
    skills: ['TypeScript', 'React', 'Node.js', 'Systems', 'Writing'],
  },
  projects: [
    {
      name: 'vpro.sh',
      description: 'This terminal-style blog you are browsing right now.',
      url: 'https://vpro.sh',
      tech: ['Next.js', 'TypeScript', 'Tailwind'],
    },
    {
      name: 'Project Alpha',
      description: 'A distributed systems toolkit for building resilient microservices.',
      url: 'https://github.com/vraj/project-alpha',
      tech: ['Go', 'gRPC', 'Kubernetes'],
    },
    {
      name: 'Project Beta',
      description: 'An open-source CLI for managing development environments.',
      url: 'https://github.com/vraj/project-beta',
      tech: ['Rust', 'CLI'],
    },
  ],
} as const;

export type Project = (typeof siteConfig.projects)[number];
