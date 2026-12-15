import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useSceneState } from './scenes/SceneContext'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { ContactForm } from './components/ContactForm'
import { ServiceCard } from './components/ServiceCard'
import { ProjectCard } from './components/ProjectCard'
import { NAV_LINKS, SERVICES, PROCESS, PROJECTS } from './content'

const DragonScene = lazy(() => import('./scenes/DragonScene').then((module) => ({ default: module.DragonScene })))

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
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

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMode(hasWebGL() && !reduced ? '3d' : 'fallback')
  }, [])

  return (
    <div className="relative">
      <a href="#hero" className="skip-link">
        Skip to content
      </a>

      {/* 3D dragon layer (fixed, behind content). Never carries essential text. */}
      {mode === '3d' && (
        <Suspense fallback={null}>
          <DragonScene sceneState={sceneState} />
        </Suspense>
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
          className="relative flex min-h-[94svh] items-center px-[var(--page-gutter)] pb-16 pt-24"
        >
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="hero-panel max-w-3xl rounded-[2rem] border border-white/[0.08] bg-bg/45 px-7 py-9 shadow-2xl shadow-black/20 backdrop-blur-md md:px-12 md:py-12">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/[0.06] px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgba(53,217,255,0.9)]" />
                Independent studio concept
              </p>
              <h1 className="mt-6 text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.91] tracking-[-0.055em] text-ink">
                Beyond Digital.
                <br />
                <span className="text-gradient">Beyond Ordinary.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">
                A dragon-led immersive studio. We design and build websites, products, and
                interactive 3D that feel alive — without losing clarity.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 font-semibold text-bg transition-all hover:-translate-y-0.5 hover:bg-[#69e4ff]"
                >
                  Explore Work <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-ink transition-colors hover:border-cyan/40 hover:bg-white/[0.07]"
                >
                  Start a Project <span aria-hidden="true" className="text-cyan">↗</span>
                </a>
              </div>
            </div>
          </div>
          <a
            href="#about"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[0.6rem] uppercase tracking-[0.24em] text-subtle transition-colors hover:text-cyan sm:inline-flex"
          >
            Scroll to explore <span aria-hidden="true" className="text-base">↓</span>
          </a>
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
            <div className="about-orbit relative flex min-h-[20rem] items-center justify-center overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-[#11162b]/90 via-[#0b0d1b]/80 to-[#17102a]/90 p-8" role="img" aria-label="Abstract orbit illustration: one recurring character connects the experience">
              <div aria-hidden="true" className="about-orbit__ring about-orbit__ring--outer" />
              <div aria-hidden="true" className="about-orbit__ring about-orbit__ring--middle" />
              <div aria-hidden="true" className="about-orbit__ring about-orbit__ring--inner" />
              <span aria-hidden="true" className="about-orbit__node about-orbit__node--one" />
              <span aria-hidden="true" className="about-orbit__node about-orbit__node--two" />
              <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-cyan/25 bg-bg/70 shadow-[0_0_60px_rgba(69,107,255,0.2)]">
                <span className="text-2xl font-bold tracking-[0.2em] text-gradient">N</span>
              </div>
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.2em] text-cyan">One recurring character</p>
                  <p className="mt-1 text-xs text-muted">A thread through the experience</p>
                </div>
                <span className="font-mono text-[0.6rem] tracking-widest text-subtle">N / 01</span>
              </div>
            </div>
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
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </Section>

        {/* WORK */}
        <Section id="work">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Selected work</p>
          <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Work</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-subtle">
            Concept-only explorations with illustrative artwork — no real client work is represented.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </Section>

        {/* PROCESS */}
        <Section id="process">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">How we work</p>
          <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Process</h2>
          <ol className="process-track relative mt-10 grid gap-8 md:grid-cols-5">
            {PROCESS.map((step, index) => (
              <li key={step.n} className="relative">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cyan/35 bg-bg font-mono text-xs font-semibold text-cyan shadow-[0_0_24px_rgba(53,217,255,0.08)]">
                  {String(step.n).padStart(2, '0')}
                </span>
                <p className="mt-5 text-[0.6rem] uppercase tracking-[0.2em] text-subtle">Step {index + 1}</p>
                <h3 className="mt-2 text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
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
