import { email, navLinks, socials } from '../../data/content'

const headingClass = 'text-[12.5px] font-semibold uppercase tracking-[0.1em]'
const linkClass =
  'inline-block border-b border-transparent py-0.5 transition-colors hover:border-woodsmoke focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-woodsmoke'

export default function Footer() {
  return (
    <footer id="contact" className="bg-au-chico text-woodsmoke">
      <div className="mx-auto max-w-[1240px] px-4 pb-8 pt-10">
        <div className="flex items-center gap-4 sm:gap-6" aria-hidden="true">
          <span className="h-px flex-1 -rotate-[0.2deg] bg-woodsmoke" />
          <span className="display-text text-[clamp(2rem,6vw,3.585rem)] leading-none tracking-[-0.055em]">
            A Wrap.
          </span>
          <span className="h-px flex-1 -rotate-[0.2deg] bg-woodsmoke" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-16 lg:grid-cols-[1.2fr_1fr_1fr_1.5fr] lg:gap-x-10">
          <p className="display-text col-span-2 text-[clamp(2.5rem,9vw,3.585rem)] leading-[0.92] tracking-[-0.055em] lg:col-span-1">
            Kerttu
            <br />
            Rungi
          </p>

          <div className="flex flex-col gap-6 lg:gap-8">
            <h2 className={headingClass}>Socials</h2>
            <ul className="flex flex-col gap-3 text-base leading-[1.6]">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links" className="flex flex-col gap-6 lg:gap-8">
            <h2 className={headingClass}>Quick links</h2>
            <ul className="flex flex-col gap-3 text-base leading-[1.6]">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 flex flex-col gap-6 lg:col-span-1 lg:gap-8">
            <h2 className={headingClass}>Let&rsquo;s connect</h2>
            <p className="max-w-[40ch] text-base leading-[1.6]">
              Open to new projects and roles. Send me a note and I&rsquo;ll get back to you.
            </p>
            <a
              href={`mailto:${email}`}
              className="break-all rounded-[4px] bg-woodsmoke px-5 py-4 text-base leading-[1.6] text-ecru-white transition-colors hover:bg-soya-bean focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-woodsmoke"
            >
              {email}
            </a>
          </div>
        </div>

        <p className="mt-16 text-xs leading-[1.5] lg:mt-24">
          &copy; {new Date().getFullYear()} Kerttu Rungi. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
