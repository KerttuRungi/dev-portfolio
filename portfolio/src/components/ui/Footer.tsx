import { Link } from 'react-router-dom'
import CopyEmail from './CopyEmail'
import Reveal from './Reveal'
import { email, navLinks, socials } from '../../data/content'

const headingClass = 'label-text text-canvas/70'
const linkClass =
  'group inline-flex items-center gap-1.5 py-1 text-base font-medium focus-visible:outline-canvas [&>span:first-child]:bg-[linear-gradient(currentColor,currentColor)] [&>span:first-child]:bg-[length:0%_1px] [&>span:first-child]:bg-left-bottom [&>span:first-child]:bg-no-repeat [&>span:first-child]:transition-[background-size] [&>span:first-child]:duration-500 hover:[&>span:first-child]:bg-[length:100%_1px]'

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-accent text-canvas [&_:focus-visible]:outline-canvas">
      <div className="page-x pb-8 pt-16 sm:pt-20">
        <div className="flex items-center gap-4 sm:gap-6" aria-hidden="true">
          <span className="h-px flex-1 bg-canvas/60" />
          <span className="display-text text-[clamp(1.75rem,5vw,3.5rem)]">A Wrap.</span>
          <span className="h-px flex-1 bg-canvas/60" />
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <Reveal direction="up">
            <div className="flex flex-col gap-8">
              <p className="label-text text-canvas/70">04 — Contact</p>
              <h2 id="contact-title" className="display-text text-[clamp(2.75rem,7vw,6.5rem)]">
                Let&rsquo;s
                <br />
                connect
              </h2>
              <p className="max-w-[36ch] text-lg leading-[1.6]">
                Open to new projects and roles. Send me a note and I&rsquo;ll get back to you.
              </p>
              <div className="flex flex-col items-start gap-4">
                <a
                  href={`mailto:${email}`}
                  className="group inline-flex max-w-full items-center gap-3 break-all text-[clamp(1.25rem,3.2vw,2.25rem)] font-bold tracking-[-0.02em]"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-quart group-hover:bg-[length:0%_2px] group-hover:bg-right-bottom">
                    {email}
                  </span>
                  <span aria-hidden="true" className="transition-transform duration-500 ease-out-quart group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </a>
                <CopyEmail email={email} />
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 self-end">
            <div className="flex flex-col gap-4">
              <h3 className={headingClass}>Socials</h3>
              <ul className="flex flex-col gap-1">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} target="_blank" rel="noreferrer" className={linkClass}>
                      <span>{social.label}</span>
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Quick links" className="flex flex-col gap-4">
              <h3 className={headingClass}>Quick links</h3>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className={linkClass}>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-canvas/25 pt-6 lg:mt-28">
          <p className="display-text text-[clamp(2.5rem,9vw,8rem)] leading-[0.85]" aria-hidden="true">
            Kerttu Rungi
          </p>
          <div className="flex w-full flex-wrap items-center justify-between gap-4 text-sm sm:w-auto sm:flex-col sm:items-end">
            <Link
              to="/#top"
              className="group inline-flex items-center gap-2 font-semibold"
            >
              Back to top
              <span aria-hidden="true" className="transition-transform duration-300 ease-out-quart group-hover:-translate-y-1">
                ↑
              </span>
            </Link>
            <p>&copy; {new Date().getFullYear()} Kerttu Rungi. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
