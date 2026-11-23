import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { techStack } from '../../data/content'

export default function TechStack() {
  return (
    <section id="stack" className="border-b-[3px] border-woodsmoke pb-24 pt-10">
      <SectionHeading>Tech stack</SectionHeading>
      <div className="mx-auto mt-16 grid max-w-[1240px] gap-12 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {techStack.map((group, i) => (
          <Reveal key={group.category} direction="up" delay={i * 150}>
            <h3 className="mb-6 text-[12.5px] font-medium uppercase tracking-[0.1em] text-au-chico">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2 border-t border-coral-reef pt-5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-woodsmoke px-3 py-1 text-sm font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
