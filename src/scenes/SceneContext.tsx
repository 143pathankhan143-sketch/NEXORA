import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SCENE_ORDER, type SceneState } from './choreography'

gsap.registerPlugin(ScrollTrigger)

const SceneCtx = createContext<SceneState>('hero')

export function useSceneState(): SceneState {
  return useContext(SceneCtx)
}

// One scroll-to-scene coordinator. ScrollTrigger observes sections only; it
// does not replace native scrolling, intercept wheel input, or lock the page.
export function SceneProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<SceneState>('hero')

  useEffect(() => {
    const sections = SCENE_ORDER.flatMap((id) => {
      const element = document.getElementById(id)
      return element ? [{ id, element }] : []
    })
    if (!sections.length) return

    const triggers = sections.map(({ id, element }) =>
      ScrollTrigger.create({
        trigger: element,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => setActive(id),
        onEnterBack: () => setActive(id),
      }),
    )

    // Honor initial browser-restored/deep-linked position.
    const midpoint = window.innerHeight * 0.55
    const current = sections.find(({ element }) => {
      const rect = element.getBoundingClientRect()
      return rect.top <= midpoint && rect.bottom > midpoint
    })
    if (current) setActive(current.id)

    ScrollTrigger.refresh()
    return () => triggers.forEach((trigger) => trigger.kill())
  }, [])

  return <SceneCtx.Provider value={active}>{children}</SceneCtx.Provider>
}
