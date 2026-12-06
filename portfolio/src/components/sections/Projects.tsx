import ProjectCard from '../ui/ProjectCard'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/content'

export default function Projects() {
  return (
    <section
      id="work"
      className="overflow-hidden border-b-[3px] border-woodsmoke bg-woodsmoke pb-32 pt-24 text-ecru-white md:pt-[120px]"
    >
      <Reveal direction="left">
        <h2 className="display-text px-6 text-[clamp(56px,7.66vw,147px)] leading-[1.1] tracking-[-0.066em] text-merino md:px-[4.3vw]">
          Projects
        </h2>
      </Reveal>
      <ul className="mt-20 grid grid-cols-1 gap-x-14 gap-y-20 px-6 sm:grid-cols-2 md:px-[4.3vw] lg:grid-cols-4">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            {...project}
            delay={i * 150}
            direction="left"
          />
        ))}
      </ul>
    </section>
  )
}
