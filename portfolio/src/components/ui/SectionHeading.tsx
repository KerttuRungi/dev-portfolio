import Reveal from './Reveal'

type SectionHeadingProps = { children: string }

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <Reveal direction="left">
      <h2 className="display-text px-7 text-[clamp(56px,10vw,192px)] leading-[0.92] tracking-[-0.055em]">
        {children}
      </h2>
    </Reveal>
  )
}
