import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups, technicalSkills, technicalSkillsIntro } from '../../data/content'

export default function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-line bg-surface">
      <div className="page-x py-24 lg:py-32">
        <SectionHeading
          index="02"
          label="Stack"
          title="Technical skills"
          id="stack-title"
          aside={<p className="text-lg leading-[1.7] text-muted">{technicalSkillsIntro}</p>}
        />

        <div className="mt-16 flex flex-col lg:mt-24">
          {skillGroups.map((group, g) => {
            const skills = technicalSkills.filter((s) => s.group === group)
            return (
              <div
                key={group}
                className="grid gap-5 border-t border-line py-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10"
              >
                <Reveal direction="none">
                  <h3 className="label-text flex items-center gap-3 pt-1 text-muted lg:pt-4">
                    <span className="text-accent">{String(g + 1).padStart(2, '0')}</span>
                    {group}
                  </h3>
                </Reveal>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5">
                  {skills.map(({ name, icon: Icon }, i) => (
                    <li key={name}>
                      <Reveal direction="up" delay={i * 60}>
                        <div className="group flex items-center gap-3.5 rounded-md border border-line bg-canvas px-4 py-3.5 transition-[border-color,transform,background-color] duration-300 ease-out-quart hover:-translate-y-0.5 hover:border-accent hover:bg-raised">
                          <Icon
                            aria-hidden="true"
                            className="size-6 shrink-0 text-muted transition-colors duration-300 group-hover:text-primary"
                          />
                          <span className="text-[0.95rem] font-medium text-fg">{name}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
