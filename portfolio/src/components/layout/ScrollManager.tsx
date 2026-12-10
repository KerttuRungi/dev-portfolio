import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * BrowserRouter doesn't scroll on navigation by itself: jump to the #hash
 * target when there is one, otherwise start new pages at the top.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}
