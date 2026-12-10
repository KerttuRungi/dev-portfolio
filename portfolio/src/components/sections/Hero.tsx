import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import { about } from '../../data/content'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex flex-1 flex-col overflow-hidden">
      <div className="page-x flex flex-1 flex-col justify-between gap-12 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-20">
        <Reveal direction="none">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="label-text text-muted">Portfolio · Kerttu Rungi</p>
            <p className="label-text flex items-center gap-2.5 text-fg">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent motion-safe:animate-pulse-dot" />
              Open to new projects and roles
            </p>
          </div>
        </Reveal>

        <div className="relative">
          {/* outlined name, layered behind the headline on wide screens */}
          <div className="pointer-events-none absolute -top-[0.2em] left-0 hidden lg:block" aria-hidden="true">
            <Reveal direction="left" delay={350}>
              <span className="display-text block whitespace-nowrap text-[clamp(3rem,5vw,5.5rem)] text-transparent [-webkit-text-stroke:1px_var(--color-accent-deep)]">
                Kerttu
                <br />
                Rungi
              </span>
            </Reveal>
          </div>
          <Reveal direction="right">
            <h1
              id="hero-title"
              className="display-text md:text-right text-[clamp(3.25rem,11.5vw,12.5rem)] text-primary"
            >
              <span className="sr-only">Kerttu Rungi, </span>
              Full-stack
              <br />
              <span className="text-fg">web developer</span>
            </h1>
          </Reveal>
        </div>

        <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <Reveal direction="up" delay={200}>
            <p className="max-w-[38rem] text-lg leading-[1.6] text-muted sm:text-xl">{about}</p>
          </Reveal>
          <Reveal direction="up" delay={300}>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/#work"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-[0.95rem] font-semibold text-canvas transition-colors duration-300 hover:bg-fg"
              >
                See my work
                <span aria-hidden="true" className="transition-transform duration-300 ease-out-quart group-hover:translate-y-0.5">
                  ↓
                </span>
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center rounded-full border border-line px-6 py-3.5 text-[0.95rem] font-semibold text-fg transition-colors duration-300 hover:border-accent hover:text-primary"
              >
                Get in touch
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
