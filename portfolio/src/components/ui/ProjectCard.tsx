import hanger from '../../assets/hanger.svg'
import Reveal from './Reveal'

type ProjectCardProps = {
  title: string
  year: string
  delay?: number
  direction?: 'left' | 'right'
}

export default function ProjectCard({ title, year, delay = 0, direction = 'left' }: ProjectCardProps) {
  return (
    <li>
      <Reveal direction={direction} delay={delay} className="relative">
        <span
          aria-hidden="true"
          className="absolute left-[-1.75rem] top-[16.7px] h-[2.4px] w-[calc(100%+3.5rem)] bg-woodsmoke"
        />
        <article className="relative">
          <img src={hanger} alt="" className="relative block h-auto w-full" />
          <div className="aspect-square rounded-[19px] border-[2.4px] border-woodsmoke bg-ecru-white" />
          <footer className="flex items-center justify-between pt-3">
            <h3 className="text-[19px] font-semibold">{title}</h3>
            <span className="text-sm uppercase tracking-[0.08em] text-soya-bean">{year}</span>
          </footer>
        </article>
      </Reveal>
    </li>
  )
}
