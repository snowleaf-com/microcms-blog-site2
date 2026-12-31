import { projects, labs, type Project } from '../lib/works';

function ProjectLink({ href, label, name }: { href: string; label: string; name: string }) {
  const external = href.startsWith('https://');
  return (
    <a
      class="works-link"
      href={href}
      aria-label={`${name} — ${label}${external ? '（新しいタブ）' : ''}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label} <span aria-hidden="true">{external ? '↗' : '→'}</span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article class={`works-card${project.featured ? ' works-card--featured' : ''}`}>
      <div class="works-card__body">
        <div class="works-card__meta">
          <span>{project.category}</span>
          {project.status ? <span class="works-card__status">{project.status}</span> : null}
        </div>
        <h3 class="works-card__title">{project.name}</h3>
        <p class="works-card__description">{project.description}</p>
        <ul class="works-tech" aria-label="使用技術">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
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
