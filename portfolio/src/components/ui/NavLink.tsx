type NavLinkProps = { href: string; children: string }

export default function NavLink({ href, children }: NavLinkProps) {
  return (
    <a
      href={href}
      className="border-b border-transparent pb-1.5 pt-1 text-[12.5px] font-medium uppercase tracking-[0.1em] text-au-chico transition-colors hover:border-au-chico"
    >
      {children}
    </a>
  )
}
