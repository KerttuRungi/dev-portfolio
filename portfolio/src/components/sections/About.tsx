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
        className="absolute inset-y-0 left-1/2 hidden w-px bg-timeline-line lg:block"
      />

      <div className="grid content-start gap-16 pb-32 pl-[calc(clamp(64px,11.5vw,220px)+24px)] pr-6 pt-[clamp(120px,10.3vw,197px)] lg:grid-cols-2 lg:gap-0 lg:px-0">
        {/* padding lives on the wrapper and the width cap on the content, so the copy keeps its width on wide screens */}
        <div className="lg:pl-[calc(clamp(64px,11.5vw,220px)+4vw)] lg:pr-[4vw]">
          <Reveal direction="up">
            <div className="flex max-w-[clamp(394px,24vw,520px)] flex-col gap-7">
              <Title lines={aboutPerspective.title} />
              <Copy paragraphs={aboutPerspective.paragraphs} />
            </div>
          </Reveal>
        </div>

        <div className="relative lg:pl-[clamp(34px,2.6vw,56px)] lg:pr-[4vw]">
          {/* one continuous line from the spine to the page edge, so the points always connect */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[48px] hidden h-px bg-au-chico lg:block"
          />
          <ol className="relative grid gap-16 lg:grid-cols-2 lg:gap-[clamp(48px,4.3vw,96px)]">
            {/* below lg the timeline runs vertically down the left, through each point */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[13.5px] top-[14px] w-px bg-au-chico lg:hidden"
            />
            {aboutTimeline.map((item, i) => (
              <li key={item.year} className="relative max-w-[clamp(394px,24vw,520px)] pl-12 lg:pl-0">
                <Reveal direction="up" delay={150 * (i + 1)}>
                  <div className="relative mb-16 hidden h-[62px] lg:block">
                    <p className="text-[24.65px] font-black uppercase leading-none tracking-[-0.03em] text-white">
                      {item.year}
                    </p>
                    <img
                      src={timelinePoint}
                      alt=""
                      className="absolute left-0 top-[48px] size-7 -translate-y-1/2"
                    />
                  </div>
                  <div className="relative mb-6 lg:hidden">
                    <img
                      src={timelinePoint}
                      alt=""
                      className="absolute -left-12 top-1/2 size-7 -translate-y-1/2"
                    />
                    <p className="text-[24.65px] font-black uppercase leading-none tracking-[-0.03em] text-white">
                      {item.year}
                    </p>
                  </div>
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
