import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/ui/Reveal'
import { projects } from '../data/content'

const backLinkClass =
  'group label-text inline-flex items-center gap-2 text-muted transition-colors hover:text-fg'

function BackLink() {
  return (
    <Link to="/#work" className={backLinkClass}>
      <span aria-hidden="true" className="transition-transform duration-300 ease-out-quart group-hover:-translate-x-1">
        ←
      </span>
      Back to projects
    </Link>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    document.title = project
      ? `${project.title} | Kerttu Rungi`
      : 'Project not found | Kerttu Rungi'
    return () => {
      document.title = 'Kerttu Rungi | Full-stack web developer'
    }
  }, [project])

  if (!project) {
    return (
      <main id="main" className="page-x flex min-h-[70svh] flex-col justify-center gap-8 py-24">
        <p className="label-text text-accent">404</p>
        <h1 className="display-text text-[clamp(2.75rem,8vw,7rem)] text-primary">Project not found</h1>
        <p className="max-w-[40ch] text-lg text-muted">
          That project doesn&rsquo;t exist or has moved. The full list is on the home page.
        </p>
        <BackLink />
      </main>
    )
  }

  const next = projects[(index + 1) % projects.length]

  return (
    <main id="main">
      <article>
        <header className="page-x pb-16 pt-12 sm:pt-16 lg:pb-20">
          <BackLink />
          <Reveal direction="none">
            <p className="label-text mt-14 flex items-center gap-3 text-accent">
              <span>Project {String(index + 1).padStart(2, '0')}</span>
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              <span className="text-muted">{project.year}</span>
            </p>
          </Reveal>
          <Reveal direction="up" delay={80}>
            <h1 className="display-text mt-6 max-w-[14ch] text-[clamp(2.75rem,8.5vw,8rem)] text-primary">
              {project.title}
            </h1>
          </Reveal>
          <Reveal direction="up" delay={160}>
            <p className="mt-10 max-w-[44rem] text-xl leading-[1.6] text-fg sm:text-2xl">
              {project.description}
            </p>
          </Reveal>
        </header>

        <div className="border-y border-line bg-surface">
          <div className="page-x grid gap-14 py-16 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-20 lg:py-24">
            <section aria-labelledby="details-title">
              <h2 id="details-title" className="label-text text-muted">
                What it does
              </h2>
              <ol className="mt-6">
                {project.details.map((d, i) => (
                  <li key={d}>
                    <Reveal direction="up" delay={i * 80}>
                      <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2 border-t border-line py-6 text-lg leading-[1.65] text-fg">
                        <span className="label-text pt-1.5 text-accent">{String(i + 1).padStart(2, '0')}</span>
                        <p>{d}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
              <dl className="flex flex-col gap-8">
                <div className="flex flex-col gap-2 border-t border-line pt-6">
                  <dt className="label-text text-muted">Year</dt>
                  <dd className="text-lg font-semibold">{project.year}</dd>
                </div>
                <div className="flex flex-col gap-3 border-t border-line pt-6">
                  <dt className="label-text text-muted">Tech used</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <li key={t} className="rounded-full border border-line bg-canvas px-3 py-1.5 text-sm font-medium">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-between gap-4 rounded-full bg-primary px-6 py-4 font-semibold text-canvas transition-colors duration-300 hover:bg-fg"
              >
                View on GitHub
                <span aria-hidden="true" className="transition-transform duration-300 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </aside>
          </div>
        </div>

        {next !== project && (
          <nav aria-label="Next project" className="page-x py-16 lg:py-24">
            <Link to={`/projects/${next.slug}`} className="group flex flex-col gap-4">
              <span className="label-text text-muted">Next project</span>
              <span className="flex items-center justify-between gap-6 border-b border-line pb-8 transition-colors duration-300 group-hover:border-accent">
                <span className="display-text text-[clamp(2rem,6vw,5rem)] text-fg transition-colors duration-300 group-hover:text-primary">
                  {next.title}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-full border border-line text-xl transition-[transform,background-color,border-color,color] duration-500 ease-out-quart group-hover:-rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-canvas"
                >
                  →
                </span>
              </span>
            </Link>
          </nav>
        )}
      </article>
    </main>
  )
}
