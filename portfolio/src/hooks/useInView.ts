import { useEffect, useRef, useState } from 'react'

/**
 * Becomes true the first time the element enters the viewport (or is already scrolled past)
 * and stays true, so scroll animations play once, only when scrolling down.
 */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Above the viewport counts as seen too, e.g. after a reload mid-page
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}
