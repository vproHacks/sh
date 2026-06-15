import { siteConfig } from '@/lib/config';

export default function AboutPage() {
  const { author, about, social } = siteConfig;

  return (
    <div>
      <h1 className="mb-2 text-2xl text-accent">About</h1>
      <p className="mb-6 text-sm text-muted">{author.name}</p>

      <div className="prose-gui">
        <p>{about.summary}</p>

        <h2>Skills</h2>
        <ul>
          {about.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <h2>Contact</h2>
        <p>
          Email:{' '}
          <a href={`mailto:${author.email}`} className="text-accent-2 underline">
            {author.email}
          </a>
        </p>
        <p>Location: {author.location}</p>

        <h2>Links</h2>
        <ul>
          <li>
            <a href={social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={social.twitter} target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          </li>
          <li>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
