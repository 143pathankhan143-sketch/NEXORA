import { NAV_LINKS } from '../content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-white/10 bg-bg-elevated/80 backdrop-blur">
      <div className="mx-auto grid max-w-[80rem] gap-8 px-[var(--page-gutter)] py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold tracking-[0.25em] text-ink">NEXORA</p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Beyond Digital. Beyond Ordinary. A dragon-led immersive studio concept.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-widest text-subtle">Navigate</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-widest text-subtle">Contact</p>
          <p className="mt-3 text-sm text-muted">Email &amp; WhatsApp: to be added (owner input).</p>
          <p className="mt-1 text-sm text-muted">Social: none yet (owner to provide real links).</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[80rem] flex-col gap-2 px-[var(--page-gutter)] py-6 border-t border-white/10 text-xs text-subtle">
        <p>© {year} NEXORA. All rights reserved.</p>
        <p>
          Dragon model:{' '}
          <a
            href="https://sketchfab.com/3d-models/european-dragon-82f393a2e6c048ad80c171ce3b3a7b87"
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted underline hover:text-ink"
          >
            “European Dragon” by Nonexistent 101
          </a>
          , licensed under{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted underline hover:text-ink"
          >
            CC BY 4.0
          </a>
          . Web-optimized: geometry and animation data quantized; embedded textures/materials unchanged.
        </p>
      </div>
    </footer>
  )
}
