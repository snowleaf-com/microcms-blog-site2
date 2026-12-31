import { projects, labs, type Project } from '../lib/works';

function ProjectLink({ href, label, name }: { href: string; label: string; name: string }) {
  const external = href.startsWith('https://');
  const github = href.startsWith('https://github.com/');
  return (
    <a
      class={`works-link${github ? ' works-link--github' : ''}`}
      href={href}
      aria-label={`${name} — ${label}${external ? '（新しいタブ）' : ''}`}
      title={github ? `${name} の GitHub リポジトリ` : undefined}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {github ? (
        <img src="/works/github-invertocat.webp" width={24} height={24} alt="" aria-hidden="true" />
      ) : (
        <>
          <span>{label}</span>
          <svg viewBox="3 3 14 14" fill="currentColor" aria-hidden="true">
            <path d="M14.93,9.36a.38.38,0,0,0-.37.38V13a.76.76,0,0,1-.75.75H6.19A.76.76,0,0,1,5.44,13V6.89a.75.75,0,0,1,.75-.74h3.94a.38.38,0,0,0,.38-.38.37.37,0,0,0-.38-.37H6.19a1.5,1.5,0,0,0-1.5,1.49V13a1.51,1.51,0,0,0,1.5,1.5h7.62a1.51,1.51,0,0,0,1.5-1.5V9.74A.38.38,0,0,0,14.93,9.36Z" />
            <path d="M12.06,6.18H14L9.61,9.81a.38.38,0,0,0,.24.67.38.38,0,0,0,.24-.09l4.45-3.7,0,1.56a.38.38,0,0,0,.37.37h0a.38.38,0,0,0,.38-.38l0-2.42a.37.37,0,0,0-.37-.37l-2.85,0h0a.38.38,0,0,0,0,.75Z" />
          </svg>
        </>
      )}
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article class={`works-card${project.preview ? ' works-card--preview' : ''}`}>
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
