import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className="mx-auto flex max-w-[80rem] items-center justify-between px-[var(--page-gutter)] py-4"
        aria-label="Primary"
      >
        <a href="#hero" className="text-lg font-bold tracking-[0.25em] text-ink">
          NEXORA
        </a>

        <ul className="hidden items-center gap-8 text-sm md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-muted transition-colors hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-cyan px-5 py-2 text-sm font-semibold text-bg md:inline-flex"
        >
          Start a Project
        </a>

        <button
          ref={menuButton}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-white/10 bg-bg-elevated/95 backdrop-blur md:hidden"
      >
        <ul className="flex flex-col px-[var(--page-gutter)] py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block py-3 font-semibold text-cyan"
            >
              Start a Project
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
