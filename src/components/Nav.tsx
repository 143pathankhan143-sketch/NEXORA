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
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        className="mx-auto flex max-w-[80rem] items-center justify-between px-[var(--page-gutter)] py-4"
        aria-label="Primary"
      >
        <a href="#hero" className="text-lg font-bold tracking-[0.25em] text-ink">
          NEXORA
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex px-5 py-2 rounded-full bg-cyan text-bg font-semibold text-sm"
        >
          Start a Project
        </a>

        <button
          ref={menuButton}
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-ink"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden>{open ? '✕' : '☰'}</span>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-white/10 bg-bg-elevated/95 backdrop-blur"
        >
          <ul className="flex flex-col px-[var(--page-gutter)] py-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-ink"
                >
                  {l.label}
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
      )}
    </header>
  )
}
