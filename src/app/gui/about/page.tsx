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
          Discord:{' '}
          <span className="text-accent-2">@{author.discord}</span>
        </p>
        <p>Location: {author.location}</p>

        <h2>Links</h2>
        <ul>
          <li>
            <a href={social.twitter} target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
