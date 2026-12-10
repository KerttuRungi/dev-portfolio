import Reveal from '../ui/Reveal'
import StatItem from '../ui/StatItem'
import { projectStats } from '../../data/content'

export default function ProjectStats() {
  return (
    <section aria-label="At a glance" className="page-x pb-16 sm:pb-20">
      <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-4 lg:gap-x-10">
        {projectStats.map((stat, i) => (
          <li key={stat.label}>
            <Reveal direction="up" delay={i * 100} className="h-full">
              <StatItem {...stat} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
