import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { useSceneState } from './scenes/SceneContext'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { ContactForm } from './components/ContactForm'
import { ServiceCard } from './components/ServiceCard'
import { ProjectCard } from './components/ProjectCard'
import { SceneErrorBoundary } from './components/SceneErrorBoundary'
import { NAV_LINKS, SERVICES, PROCESS, PROJECTS } from './content'

const DragonScene = lazy(() => import('./scenes/DragonScene').then((module) => ({ default: module.DragonScene })))

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    if (!window.WebGLRenderingContext) return false
    const context = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null
    if (!context) return false
    // Release the temporary capability-check context immediately.
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

function Section({
  id,
  children,
  className = '',
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 px-[var(--page-gutter)] py-[var(--section-space)] ${className}`}
    >
      <div className="mx-auto max-w-[80rem]">{children}</div>
    </section>
  )
}

export default function App() {
  const [mode, setMode] = useState<'loading' | '3d' | 'fallback'>('loading')
  const sceneState = useSceneState()
  const handleContextLost = useCallback(() => setMode('fallback'), [])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMode = () => {
      setMode(hasWebGL() && !motionPreference.matches ? '3d' : 'fallback')
    }
    updateMode()
    motionPreference.addEventListener('change', updateMode)
    return () => motionPreference.removeEventListener('change', updateMode)
  }, [])

  return (
    <div className="relative">
      <a href="#hero" className="skip-link">
        Skip to content
      </a>

      {/* 3D dragon layer (fixed, behind content). Never carries essential text. */}
      {mode === '3d' && (
        <SceneErrorBoundary
          fallback={
            <div
              className="fixed inset-0"
              style={{ background: 'radial-gradient(120% 120% at 50% 0%, #1B2340 0%, #080914 60%)' }}
              aria-hidden
            />
          }
        >
          <Suspense fallback={null}>
            <DragonScene sceneState={sceneState} onContextLost={handleContextLost} />
          </Suspense>
        </SceneErrorBoundary>
      )}

      {/* Static fallback when WebGL is unavailable or reduced motion is on. */}
      {mode === 'fallback' && (
        <div
          className="fixed inset-0"
          style={{
            background:
              'radial-gradient(120% 120% at 50% 0%, #1B2340 0%, #080914 60%)',
          }}
          aria-hidden
        />
      )}

      {/* Readability vignette: keeps the dragon visible in the centre while
          darkening edges so text panels stay legible. Sits above canvas, below content. */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(120%_120%_at_50%_35%,transparent_35%,rgba(8,9,20,0.82)_100%)]"
        aria-hidden
      />

      <Nav />

      <main className="relative z-10">
        {/* HERO */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center px-[var(--page-gutter)]"
        >
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="max-w-2xl rounded-3xl bg-bg/30 px-8 py-10 backdrop-blur-sm md:px-12 md:py-14">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">NEXORA</p>
              <h1 className="mt-4 text-5xl font-bold leading-[0.98] text-ink md:text-7xl">
                Beyond Digital.
                <br />
                Beyond Ordinary.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">
                A dragon-led immersive studio. We design and build websites, products, and
                interactive 3D that feel alive — without losing clarity.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="rounded-full bg-cyan px-6 py-3 font-semibold text-bg"
                >
                  Explore Work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/25 px-6 py-3 text-ink"
                >
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <Section id="about">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-bg/40 p-8 backdrop-blur-sm md:p-10">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">Who we are</p>
              <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
                A studio built around a creature.
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                NEXORA is a concept creative studio exploring how a single recurring character
                can carry a whole brand world. We pair cinematic 3D with clear, accessible
                product thinking.
              </p>
              <p className="mt-4 text-sm text-subtle">
                Placeholder copy — replace with the owner’s real story (C-03 / C-06).
              </p>
            </div>
            <div aria-hidden className="hidden md:block" />
          </div>
        </Section>

        {/* SERVICES */}
        <Section id="services">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">What we do</p>
              <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Services</h2>
            </div>
            <p className="text-xs text-subtle">Proposed list — confirm with owner (C-03).</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </Section>

        {/* WORK */}
        <Section id="work">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Selected work</p>
          <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Work</h2>
          <p className="mt-3 text-sm text-subtle">
            Concept projects shown for layout only — no real client work yet.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>

        {/* PROCESS */}
        <Section id="process">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">How we work</p>
          <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Process</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-5">
            {PROCESS.map((s) => (
              <li key={s.n}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan/50 font-semibold text-cyan">
                  {s.n}
                </span>
                <h3 className="mt-3 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* CONTACT */}
        <Section id="contact">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">Start a project</p>
              <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Let’s talk</h2>
              <p className="mt-4 max-w-md text-muted">
                Tell us what you’re building. This is a demo form — nothing is sent yet.
              </p>
              <p className="mt-4 text-sm text-subtle">
                Real contact details (email, WhatsApp) to be added by owner (C-06).
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}
