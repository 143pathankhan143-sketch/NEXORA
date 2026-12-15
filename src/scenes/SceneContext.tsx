import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SCENE_ORDER, type SceneState } from './choreography'

gsap.registerPlugin(ScrollTrigger)

const SceneCtx = createContext<SceneState>('hero')

export function useSceneState(): SceneState {
  return useContext(SceneCtx)
}

// This is the single scroll-to-scene owner. ScrollTrigger marks section
// boundaries; a passive native-scroll sync also covers quick jumps/hash links.
export function SceneProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<SceneState>('hero')

  useEffect(() => {
    const sections = SCENE_ORDER.flatMap((id) => {
      const element = document.getElementById(id)
      return element ? [{ id, element }] : []
    })
    if (!sections.length) return

    let scheduledFrame = 0
    const syncFromViewport = () => {
      scheduledFrame = 0
      const marker = window.innerHeight * 0.52
      const containing = sections.find(({ element }) => {
        const rect = element.getBoundingClientRect()
        return rect.top <= marker && rect.bottom > marker
      })
      const closest = containing ?? sections.reduce((best, section) => {
        const rect = section.element.getBoundingClientRect()
        const distance = marker < rect.top
          ? rect.top - marker
          : marker > rect.bottom
            ? marker - rect.bottom
            : 0
        const bestRect = best.element.getBoundingClientRect()
        const bestDistance = marker < bestRect.top
          ? bestRect.top - marker
          : marker > bestRect.bottom
            ? marker - bestRect.bottom
            : 0
        return distance < bestDistance ? section : best
      })
      setActive(closest.id)
    }
    const scheduleSync = () => {
      if (!scheduledFrame) scheduledFrame = window.requestAnimationFrame(syncFromViewport)
    }

    const triggers = sections.map(({ element }) =>
      ScrollTrigger.create({
        trigger: element,
        start: 'top 52%',
        end: 'bottom 52%',
        onEnter: scheduleSync,
        onEnterBack: scheduleSync,
      }),
    )

    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync)
    window.addEventListener('hashchange', scheduleSync)
    scheduleSync()
    ScrollTrigger.refresh()

    return () => {
      if (scheduledFrame) window.cancelAnimationFrame(scheduledFrame)
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
      window.removeEventListener('hashchange', scheduleSync)
      triggers.forEach((trigger) => trigger.kill())
    }
  }, [])

  return <SceneCtx.Provider value={active}>{children}</SceneCtx.Provider>
}
