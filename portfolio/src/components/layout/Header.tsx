import NavLink from '../ui/NavLink'
import { navLinks } from '../../data/content'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-coral-reef bg-woodsmoke">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-4">
        <a href="#" className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-au-chico">
          Kerttu Rungi
        </a>
        <nav className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {navLinks.map((link) => (
            <NavLink key={link.label} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
