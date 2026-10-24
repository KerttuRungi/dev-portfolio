import Reveal from '../ui/Reveal'
import StatItem from '../ui/StatItem'
import { projectStats } from '../../data/content'

export default function ProjectStats() {
  return (
    <section className="border-y-[3px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {projectStats.map((stat, i) => (
          <Reveal key={i} direction="up" delay={i * 120}>
            <StatItem {...stat} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
