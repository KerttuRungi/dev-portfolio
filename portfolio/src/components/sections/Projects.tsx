import ProjectCard from '../ui/ProjectCard'
import SectionHeading from '../ui/SectionHeading'
import { projects } from '../../data/content'

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="overflow-hidden border-t border-line">
      <div className="page-x py-24 lg:py-32">
        <SectionHeading
          index="03"
          label="Work"
          title="Projects"
          id="work-title"
          aside={
            <p className="text-lg leading-[1.7] text-muted">
              A selection of things I&rsquo;ve built, from a thesis project to full-stack side projects.
              Pick one off the rail for the details.
            </p>
          }
        />
        <ul className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-x-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} {...project} index={i} delay={i * 120} />
          ))}
        </ul>
      </div>
    </section>
  )
}
