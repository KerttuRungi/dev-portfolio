import { Link } from 'react-router-dom'
import Hanger from './Hanger'
import Reveal from './Reveal'
import type { Project } from '../../data/content'

type ProjectCardProps = Project & {
  index: number
  delay?: number
}

const MAX_TAGS = 4

export default function ProjectCard({ slug, title, year, description, tech, index, delay = 0 }: ProjectCardProps) {
  const shown = tech.slice(0, MAX_TAGS)
  const hidden = tech.length - shown.length

  return (
    <li className="relative">
      {/* clothes rail the hangers hook onto */}
      <span aria-hidden="true" className="absolute left-[-100vw] top-[0.7rem] h-0.5 w-[200vw] bg-accent-deep" />
      <Reveal direction="up" delay={delay} className="relative h-full">
        <Link
          to={`/projects/${slug}`}
          className="group block h-full rounded-lg focus-visible:outline-offset-8"
        >
          <article className="flex h-full origin-[50%_0.7rem] flex-col motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-swing motion-safe:group-hover:rotate-[1.5deg]">
            <Hanger className="relative mx-auto block h-auto w-36 text-accent transition-colors duration-300 group-hover:text-primary" />
            <div className="-mt-1 flex flex-1 flex-col gap-6 rounded-lg border border-line bg-surface p-6 transition-[border-color,background-color,box-shadow] duration-300 group-hover:border-accent group-hover:bg-raised group-hover:shadow-[0_24px_60px_-30px_rgb(194_120_133/0.45)] sm:p-7">
              <div className="label-text flex items-center justify-between text-muted">
                <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
                <span>{year}</span>
              </div>
              <h3 className="text-[clamp(1.6rem,2.2vw,2rem)] font-black uppercase leading-none tracking-[-0.035em] text-fg transition-colors duration-300 group-hover:text-primary">
                {title}
              </h3>
              <p className="text-[1.0625rem] leading-[1.65] text-muted">{description}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Tech used">
                {shown.map((t) => (
                  <li key={t} className="label-text rounded-full border border-line px-2.5 py-1 text-[0.7rem] text-fg">
                    {t}
                  </li>
                ))}
                {hidden > 0 && (
                  <li className="label-text rounded-full px-2.5 py-1 text-[0.7rem] text-muted">
                    +{hidden} more
                  </li>
                )}
              </ul>
              <span className="flex items-center justify-between border-t border-line pt-5 text-sm font-semibold text-fg">
                View project
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-500 ease-out-quart group-hover:-rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-canvas"
                >
                  →
                </span>
              </span>
            </div>
          </article>
        </Link>
      </Reveal>
    </li>
  )
}
