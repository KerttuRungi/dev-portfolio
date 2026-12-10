import Reveal from '../ui/Reveal'
import { aboutPerspective, aboutTimeline } from '../../data/content'

function Title({ lines }: { lines: string[] }) {
  return (
    <h3 className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.04em] text-fg">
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
    <div className="flex flex-col gap-4 text-[1.0625rem] leading-[1.7] text-muted">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section id="profile" aria-labelledby="profile-title" className="relative overflow-hidden border-t border-line">
      {/* pink band with the rotated "About me", the signature element of the page */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 hidden w-[clamp(5rem,9vw,9.5rem)] bg-primary md:block"
      >
        <span className="display-text absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 whitespace-nowrap text-[clamp(4rem,7.6vw,8rem)] tracking-[-0.06em] text-canvas [writing-mode:vertical-rl]">
          About me
        </span>
      </div>

      <div className="page-x py-24 md:pl-[calc(clamp(5rem,9vw,9.5rem)+2.5rem)] lg:py-32 lg:pl-[calc(clamp(5rem,9vw,9.5rem)+4rem)]">
        {/* the pink band already reads "About me" on wider screens, so the big title only shows on phones */}
        <Reveal direction="none">
          <p className="label-text flex items-center gap-3 text-accent">
            <span>01</span>
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            <span className="text-muted">Profile</span>
          </p>
        </Reveal>
        <h2 id="profile-title" className="display-text mt-5 text-[clamp(2.75rem,7.5vw,7rem)] text-primary md:sr-only">
          About me
        </h2>

        <div className="mt-14 grid gap-16 md:mt-12 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal direction="up">
            <div className="flex max-w-[34rem] flex-col gap-6 lg:sticky lg:top-28">
              <Title lines={aboutPerspective.title} />
              <span aria-hidden="true" className="h-0.5 w-12 bg-accent" />
              <div className="text-lg leading-[1.7] text-fg [&_p+p]:mt-4 [&_p+p]:text-muted">
                {aboutPerspective.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <ol className="relative grid gap-14 sm:grid-cols-2 sm:gap-10 lg:gap-14">
            {/* horizontal rail on wider screens, vertical on phones */}
            <span aria-hidden="true" className="absolute inset-x-0 top-[2.6rem] hidden h-px bg-line sm:block" />
            <span aria-hidden="true" className="absolute bottom-0 left-[0.4375rem] top-2 w-px bg-line sm:hidden" />
            {aboutTimeline.map((item, i) => (
              <li key={item.year} className="group relative pl-10 sm:pl-0">
                <Reveal direction="up" delay={150 * (i + 1)}>
                  <div className="mb-8 flex items-center gap-4 sm:mb-10 sm:flex-col sm:items-start sm:gap-3">
                    <span
                      aria-hidden="true"
                      className="absolute -left-10 top-1.5 size-3.5 rounded-full border-2 border-canvas bg-primary ring-1 ring-accent transition-transform duration-500 ease-swing group-hover:scale-125 sm:static sm:order-2"
                    />
                    <p className="label-text text-base! tracking-[0.08em]! text-fg sm:order-1">{item.year}</p>
                  </div>
                  <div className="flex flex-col gap-5">
                    <Title lines={item.title} />
                    <Copy paragraphs={item.paragraphs} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
