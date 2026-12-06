import Reveal from '../ui/Reveal'
import { technicalSkills, technicalSkillsIntro } from '../../data/content'

export default function TechStack() {
  return (
    <section
      id="stack"
      className="relative overflow-hidden border-b-[3px] border-woodsmoke bg-woodsmoke text-ecru-white md:min-h-[961px]"
    >
      {/* page spine: same centre line as the About section */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 hidden w-px bg-timeline-line md:block"
      />

      <div className="grid gap-16 px-6 pt-24 md:grid-cols-2 md:gap-0 md:px-0 md:pt-[61px]">
        <div className="flex flex-col gap-12 md:pl-[4.3vw] md:pr-10 md:pt-[139px]">
          <Reveal direction="left">
            <h2 className="display-text text-[clamp(56px,7.66vw,147px)] leading-[1.1] tracking-[-0.066em] text-merino">
              Technical skills
            </h2>
          </Reveal>
          <Reveal direction="up" delay={200}>
            <p className="max-w-[542px] text-[clamp(20px,1.5vw,28.6px)] leading-[1.5]">
              {technicalSkillsIntro}
            </p>
          </Reveal>
        </div>

        <ul className="grid grid-cols-3 gap-x-[clamp(16px,3vw,64px)] gap-y-[clamp(16px,2.5vw,48px)] self-start sm:grid-cols-4 md:pl-[clamp(24px,3.75vw,72px)] md:pr-[clamp(24px,3vw,64px)]">
          {technicalSkills.map(({ name, icon: Icon }, i) => (
            <li key={name}>
              <Reveal direction="up" delay={i * 60}>
                <div className="group flex aspect-square max-w-[140px] flex-col items-center justify-center gap-3 border border-tuatara transition-colors duration-300 hover:border-au-chico">
                  <Icon
                    aria-hidden="true"
                    className="size-[clamp(28px,2.9vw,52px)] text-ecru-white transition-colors duration-300 group-hover:text-pink-lace"
                  />
                  <span className="px-1 text-center text-[clamp(9px,0.65vw,12.5px)] font-medium uppercase tracking-[0.1em] text-au-chico">
                    {name}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative ml-auto mt-24 flex h-[clamp(160px,16.7vw,320px)] w-3/4 items-center justify-end bg-timeline-line md:absolute md:bottom-0 md:right-0 md:mt-0 md:w-[calc(58.33%-27px)]">
        <span
          aria-hidden="true"
          className="display-text pr-8 text-[clamp(56px,6vw,115px)] leading-none tracking-[-0.055em] text-au-chico md:pr-[2.2vw]"
        >
          03
        </span>
      </div>
    </section>
  )
}
