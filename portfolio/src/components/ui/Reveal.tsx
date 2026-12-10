import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type Direction = 'left' | 'right' | 'up' | 'none'

type RevealProps = {
  children: ReactNode
  direction?: Direction
  /** Delay in ms, handy for staggering siblings */
  delay?: number
  className?: string
}

const hidden: Record<Direction, string> = {
  left: 'opacity-0 motion-safe:-translate-x-10',
  right: 'opacity-0 motion-safe:translate-x-10',
  up: 'opacity-0 motion-safe:translate-y-8',
  none: 'opacity-0',
}

export default function Reveal({ children, direction = 'up', delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)

  return (
    // The outer wrapper never moves, so the observer isn't affected by the animated offset
    <div ref={ref} className={className}>
      <div
        style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
        className={`h-full transition-[opacity,translate] duration-300 motion-safe:duration-800 motion-safe:ease-out-quart ${
          inView ? 'translate-x-0 translate-y-0 opacity-100' : hidden[direction]
        }`}
      >
        {children}
      </div>
    </div>
  )
}
