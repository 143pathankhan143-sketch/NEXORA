import { useEffect, useState } from 'react'
import { DragonScene } from './scenes/DragonScene'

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

export default function App() {
  const [mode, setMode] = useState<'loading' | '3d' | 'fallback'>('loading')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMode(hasWebGL() && !reduced ? '3d' : 'fallback')
  }, [])

  return (
    <div className="relative">
      {mode === '3d' && <DragonScene />}

      {/* Static fallback background when WebGL is unavailable or reduced motion is on.
          NOTE: replace the gradient with a rendered poster image of the dragon (public/models/dragon-poster.webp). */}
      {mode === 'fallback' && (
        <div
          className="fixed inset-0 -z-10"
          style={{
            background:
              'radial-gradient(120% 120% at 50% 0%, #1B2340 0%, #080914 60%)',
          }}
        />
      )}

      {/* Semantic HTML content layer — owns all text, nav, and CTAs (never the canvas). */}
      <main className="relative z-10">
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <p className="text-cyan text-sm tracking-[0.3em] uppercase">NEXORA</p>
          <h1 className="text-5xl md:text-7xl font-bold mt-4 max-w-3xl leading-tight">
            Beyond Digital.
            <br />
            Beyond Ordinary.
          </h1>
          <p className="text-muted mt-6 max-w-xl">
            A dragon-led, immersive digital experience for a creative agency.
            Scroll to watch the creature turn.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a href="#work" className="px-6 py-3 rounded-full bg-cyan text-bg font-semibold">
              Explore Work
            </a>
            <a href="#contact" className="px-6 py-3 rounded-full border border-white/20">
              Start a Project
            </a>
          </div>
        </section>

        <section id="work" className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-2xl text-center">
            <h2 className="text-3xl font-bold">Selected Work</h2>
            <p className="text-muted mt-4">
              Real projects only, or clearly labeled concept work.
            </p>
          </div>
        </section>

        <section id="contact" className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-xl text-center">
            <h2 className="text-3xl font-bold">Start a project</h2>
            <p className="text-muted mt-4">Tell us what you&apos;re building.</p>
          </div>
        </section>
      </main>
    </div>
  )
}
