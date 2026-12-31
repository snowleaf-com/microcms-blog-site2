import { projects, labs, type Project } from '../lib/works';

function ProjectLink({ href, label, name }: { href: string; label: string; name: string }) {
  const external = href.startsWith('https://');
  const github = href.startsWith('https://github.com/');
  return (
    <a
      class={`works-link${github ? ' works-link--github' : ''}`}
      href={href}
      aria-label={`${name} — ${label}${external ? '（新しいタブ）' : ''}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {github ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 6a4.4 4.4 0 0 0-.1-3.4s-1-.3-3.4 1.3a12 12 0 0 0-6 0C6.6 2.3 5.6 2.6 5.6 2.6A4.4 4.4 0 0 0 5.5 6a4.7 4.7 0 0 0-1.3 3.6c0 4.7 2.9 5.7 5.6 6A3 3 0 0 0 9 17.9v3.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          {external ? (
            <><path d="M13 5h6v6M19 5l-9 9" /><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></>
          ) : (
            <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 9h16" /></>
          )}
        </svg>
      )}
      <span>{label}</span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article class={`works-card${project.featured ? ' works-card--featured' : ''}${project.preview ? ' works-card--preview' : ''}`}>
      <div class="works-card__content">
        <div class="works-card__body">
          <div class="works-card__meta">
            <span>{project.category}</span>
            {project.status ? <span class="works-card__status">{project.status}</span> : null}
          </div>
          <h3 class="works-card__title">{project.name}</h3>
          <p class="works-card__description">{project.description}</p>
          <p class="works-tech__label">使用技術</p>
          <ul class="works-tech" aria-label="使用技術">
            {project.technologies.map((technology) => <li key={technology} data-technology={technology}>{technology}</li>)}
          </ul>
        </div>
        <div class="works-card__links">
          {project.site ? (
            <ProjectLink href={project.site} label={project.siteLabel ?? 'サイトを見る'} name={project.name} />
          ) : null}
          {project.repo ? (
            <ProjectLink href={`https://github.com/snowleaf-com/${project.repo}`} label="GitHub" name={project.name} />
          ) : (
            <span class="works-card__private">ソース非公開</span>
          )}
        </div>
      </div>
      {project.preview ? (
        <figure class="works-preview">
          <img
            src={`/works/${project.preview.file}`}
            alt={`${project.name} の画面`}
            width={1200}
            height={646}
            loading={project.featured ? 'eager' : 'lazy'}
            decoding="async"
          />
          {project.preview.caption ? <figcaption>{project.preview.caption}</figcaption> : null}
        </figure>
      ) : null}
    </article>
  );
}

export function WorksPage() {
  return (
    <main class="l-main works-page">
      <header class="works-header">
        <div>
          <h1>制作物</h1>
          <p>個人で開発・運営している Web サービスやツール、技術検証を紹介します。</p>
        </div>
        <ProjectLink href="https://github.com/snowleaf-com" name="SnowLeaf" label="GitHub プロフィール" />
      </header>

      <section class="works-section" aria-labelledby="works-projects">
        <h2 id="works-projects">Projects</h2>
        <div class="works-grid">
          {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </section>

      <section class="works-section" aria-labelledby="works-labs">
        <h2 id="works-labs">Engineering Labs</h2>
        <div class="works-grid">
          {labs.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </section>
    </main>
  );
}
