import { Link } from 'react-router-dom'

type NavLinkProps = {
  href: string
  children: string
  active?: boolean
  onClick?: () => void
}

export default function NavLink({ href, children, active = false, onClick }: NavLinkProps) {
  return (
    <Link
      to={href}
      onClick={onClick}
      aria-current={active ? 'location' : undefined}
      className={`group relative py-2 text-sm font-medium transition-colors duration-300 hover:text-fg ${
        active ? 'text-fg' : 'text-muted'
      }`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-quart group-hover:scale-x-100 ${
          active ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </Link>
  )
}
