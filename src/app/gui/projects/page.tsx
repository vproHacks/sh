import { siteConfig } from '@/lib/config';

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl text-accent">Projects</h1>
      <p className="mb-8 text-sm text-muted">Things I&apos;ve built and contributed to.</p>

      <div className="grid gap-4">
        {siteConfig.projects.map((project) => (
          <article
            key={project.name}
            className="border border-border p-4 transition-colors hover:border-accent"
          >
            <h2 className="text-lg text-accent">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {project.name}
              </a>
            </h2>
            <p className="mt-2 text-sm text-muted">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="border border-border px-2 py-0.5 text-xs text-accent-2"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
