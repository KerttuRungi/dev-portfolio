import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import NavLink from '../ui/NavLink'
import { navLinks } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'

const sectionIds = navLinks.map((link) => link.href.split('#')[1])
const primaryLinks = navLinks.slice(0, -1)
const ctaLink = navLinks[navLinks.length - 1]

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds, pathname === '/')

  // close the mobile menu on Escape and when switching to the desktop layout
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [open])

  const close = () => setOpen(false)
  const isActive = (href: string) => active === href.split('#')[1]

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? 'border-line bg-canvas/85 backdrop-blur-md'
          : 'border-transparent bg-canvas'
      }`}
    >
      <div className="page-x flex h-16 items-center justify-between gap-6">
        <Link
          to="/#top"
          onClick={close}
          className="group flex items-center gap-3"
          aria-label="Kerttu Rungi, back to top"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full border border-accent text-[0.8rem] font-black tracking-[-0.04em] text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-canvas"
          >
            KR
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-fg">
            Kerttu Rungi
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {primaryLinks.map((link) => (
            <NavLink key={link.label} href={link.href} active={isActive(link.href)}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to={ctaLink.href}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-canvas transition-colors duration-300 hover:bg-fg"
          >
            {ctaLink.label}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </nav>

        <button
          type="button"
          className="relative -mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            aria-hidden="true"
            className={`absolute h-px w-6 bg-fg transition-transform duration-300 ease-out-quart ${
              open ? 'rotate-45' : '-translate-y-1'
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-px w-6 bg-fg transition-transform duration-300 ease-out-quart ${
              open ? '-rotate-45' : 'translate-y-1'
            }`}
          />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="border-t border-line md:hidden"
      >
        <ul className="page-x flex flex-col py-4">
          {navLinks.map((link, i) => (
            <li
              key={link.label}
              className="motion-safe:animate-[menu-in_400ms_var(--ease-out-quart)_both]"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <Link
                to={link.href}
                onClick={close}
                aria-current={isActive(link.href) ? 'location' : undefined}
                className="flex items-baseline justify-between border-b border-line py-4 text-2xl font-bold uppercase tracking-[-0.03em] text-fg transition-colors hover:text-primary aria-[current]:text-primary"
              >
                {link.label}
                <span className="label-text text-accent">{String(i + 1).padStart(2, '0')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
