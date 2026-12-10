import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  id?: string
  aside?: ReactNode
}

/** Numbered editorial section heading: "01 / Profile" over a large display title. */
export default function SectionHeading({ index, label, title, id, aside }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <div className="flex flex-col gap-5">
        <Reveal direction="none">
          <p className="label-text flex items-center gap-3 text-accent">
            <span>{index}</span>
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            <span className="text-muted">{label}</span>
          </p>
        </Reveal>
        <Reveal direction="up" delay={80}>
          <h2
            id={id}
            className="display-text text-[clamp(2.75rem,7.5vw,7rem)] text-primary"
          >
            {title}
          </h2>
        </Reveal>
      </div>
      {aside && (
        <Reveal direction="up" delay={160} className="lg:max-w-md lg:pb-2">
          {aside}
        </Reveal>
      )}
    </div>
  )
}
