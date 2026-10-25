import { Link } from 'react-router-dom'
import hanger from '../../assets/hanger.svg'
import Reveal from './Reveal'
import type { Project } from '../../data/content'

type ProjectCardProps = Project & {
  delay?: number
  direction?: 'left' | 'right'
}

export default function ProjectCard({
  slug,
  title,
  year,
  description,
  tech,
  delay = 0,
  direction = 'left',
}: ProjectCardProps) {
  return (
    <li className="relative">
      {/* The rail stays put; only the card and hanger slide in */}
      <span
        aria-hidden="true"
        className="absolute left-[-1.75rem] top-[16.7px] h-[2.4px] w-[calc(100%+3.5rem)] bg-woodsmoke"
      />
      <Reveal direction={direction} delay={delay} className="relative">
        <Link to={`/projects/${slug}`} className="block">
          <article className="relative">
            <img src={hanger} alt="" className="relative block h-auto w-full" />
            <div className="flex aspect-square flex-col justify-between gap-3 overflow-hidden rounded-[19px] border-[2.4px] border-woodsmoke bg-ecru-white p-5">
              <p className="text-sm leading-snug">{description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-woodsmoke px-2 py-0.5 text-[11px] font-medium"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <footer className="flex items-center justify-between pt-3">
              <h3 className="text-[19px] font-semibold">{title}</h3>
              <span className="text-sm uppercase tracking-[0.08em] text-soya-bean">{year}</span>
            </footer>
          </article>
        </Link>
      </Reveal>
    </li>
  )
}
