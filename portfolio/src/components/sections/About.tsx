import Reveal from '../ui/Reveal'
import timelinePoint from '../../assets/timeline-point.svg'
import { aboutPerspective, aboutTimeline } from '../../data/content'

function Title({ lines }: { lines: string[] }) {
  return (
    <h3 className="text-[clamp(34px,3.4vw,48px)] font-extrabold uppercase leading-none tracking-[-0.04em] text-pink-lace">
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h3>
  )
}

function Copy({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="flex flex-col gap-[18px] text-[17px] leading-[1.5] text-ecru-white lg:text-[20.8px]">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section
      id="profile"
      className="relative min-h-[1024px] border-b-[3px] border-woodsmoke bg-woodsmoke text-ecru-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[clamp(64px,11.5vw,220px)] overflow-hidden bg-pink-lace"
      >
        <span className="display-text absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 whitespace-nowrap text-[clamp(56px,9.5vw,183px)] leading-[1.1] tracking-[-0.066em] text-woodsmoke [writing-mode:vertical-rl]">
          About me
        </span>
      </div>

      {/* page spine: sits exactly in the middle of the page */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 hidden w-px bg-timeline-line md:block"
      />

      <div className="grid content-start gap-16 pb-32 pl-[calc(clamp(64px,11.5vw,220px)+24px)] pr-6 pt-[197px] md:grid-cols-2 md:gap-0 md:px-0">
        <Reveal direction="up">
          <div className="flex max-w-[394px] flex-col gap-7 md:pl-[calc(clamp(64px,11.5vw,220px)+6vw)]">
            <Title lines={aboutPerspective.title} />
            <Copy paragraphs={aboutPerspective.paragraphs} />
          </div>
        </Reveal>

        <div className="relative md:pl-[34px]">
          <ol className="grid gap-16 md:grid-cols-2 md:gap-[82px]">
            {aboutTimeline.map((item, i) => (
              <li key={item.year} className="relative max-w-[394px]">
                <Reveal direction="up" delay={150 * (i + 1)}>
                  <div className="relative mb-20 hidden h-7 md:block">
                    <p className="absolute -top-[4px] left-0 text-[24.65px] font-black uppercase leading-none tracking-[-0.03em] text-white">
                      {item.year}
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[13px] h-px w-[calc(100%+82px)] bg-au-chico"
                    />
                    <img
                      src={timelinePoint}
                      alt=""
                      className="absolute left-0 top-[28px] size-7 -translate-y-1/2"
                    />
                  </div>
                  <p className="mb-4 text-[24.65px] font-black leading-none tracking-[-0.03em] text-white md:hidden">
                    {item.year}
                  </p>
                  <div className="flex flex-col gap-7">
                    <Title lines={item.title} />
                    <span aria-hidden="true" className="h-[2px] w-[52px] bg-au-chico" />
                    <Copy paragraphs={item.paragraphs} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="display-text absolute bottom-10 right-8 text-[clamp(56px,6vw,115px)] leading-none tracking-[-0.055em] text-au-chico md:right-[8.5vw]"
      >
        01
      </span>
    </section>
  )
}
