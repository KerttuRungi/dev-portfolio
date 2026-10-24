import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { about, career } from '../../data/content'

export default function About() {
  return (
    <section id="profile" className="border-b-[3px] border-woodsmoke pb-24 pt-10">
      <SectionHeading>About me</SectionHeading>
      <div className="mx-auto mt-16 grid max-w-[1240px] gap-16 px-4 md:grid-cols-2">
        <Reveal direction="up">
          <p className="max-w-[34rem] text-[17px] leading-[1.62]">{about}</p>
        </Reveal>
        <Reveal direction="up" delay={150}>
          <h3 className="mb-6 text-[12.5px] font-medium uppercase tracking-[0.1em] text-au-chico">
            Career
          </h3>
          <ol className="border-t border-coral-reef">
            {career.map((job) => (
              <li
                key={`${job.role}-${job.period}`}
                className="flex items-baseline justify-between gap-6 border-b border-coral-reef py-5"
              >
                <div>
                  <p className="text-[19px] font-semibold">{job.role}</p>
                  <p className="text-[15px] text-soya-bean">{job.company}</p>
                </div>
                <span className="shrink-0 text-sm uppercase tracking-[0.08em] text-soya-bean">
                  {job.period}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
