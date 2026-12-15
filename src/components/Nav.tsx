import { useState } from 'react'
import { NAV_LINKS } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-bg/65 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-[80rem] items-center justify-between px-[var(--page-gutter)] py-3"
        aria-label="Primary"
      >
        <a href="#hero" className="group inline-flex items-center gap-3 text-ink">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/20 to-violet/25 text-sm font-black text-cyan ring-1 ring-white/10 transition-transform group-hover:rotate-6"
          >
            N
          </span>
          <span className="text-base font-bold tracking-[0.22em]">NEXORA</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-semibold text-cyan transition-all hover:border-cyan/60 hover:bg-cyan/15 md:inline-flex"
        >
          Start a Project <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-ink transition-colors hover:border-cyan/40 hover:bg-white/[0.08] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" className="text-lg leading-none">
            {open ? '×' : '☰'}
          </span>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/[0.06] bg-bg/95 shadow-2xl shadow-black/30 backdrop-blur-xl md:hidden"
        >
          <ul className="mx-auto flex max-w-[80rem] flex-col px-[var(--page-gutter)] py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-ink transition-colors hover:bg-white/[0.05] hover:text-cyan"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-white/10 pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 font-semibold text-cyan transition-colors hover:bg-cyan/10"
              >
                Start a Project <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
