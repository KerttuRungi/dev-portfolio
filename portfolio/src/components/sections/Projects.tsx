import ProjectCard from '../ui/ProjectCard'
import SectionHeading from '../ui/SectionHeading'
import { projects } from '../../data/content'

export default function Projects() {
  return (
    <section id="work" className="overflow-hidden pb-24 pt-10">
      <SectionHeading>Projects</SectionHeading>
      <ul className="mt-16 grid grid-cols-1 gap-x-14 gap-y-16 px-10 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            {...project}
            delay={i * 150}
            direction={i % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </ul>
    </section>
  )
}
