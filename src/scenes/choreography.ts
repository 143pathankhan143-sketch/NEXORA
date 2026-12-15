export type SceneState = 'hero' | 'about' | 'services' | 'work' | 'process' | 'contact'

export const SCENE_ORDER: SceneState[] = ['hero', 'about', 'services', 'work', 'process', 'contact']

export type SceneTarget = {
  position: [number, number, number]
  rotationY: number
  scale: number
  rimA: string
  rimB: string
  rimAIntensity: number
  rimBIntensity: number
}

// Tuned as safe starting targets; validate framing/performance on owner hardware (Gate 6/7).
export const SCENE_TARGETS: Record<SceneState, SceneTarget> = {
  hero: { position: [0, -0.8, 0], rotationY: 0, scale: 1.6, rimA: '#35D9FF', rimB: '#F04DCE', rimAIntensity: 15, rimBIntensity: 12 },
  about: { position: [1.15, -0.6, 0], rotationY: 0.55, scale: 1.25, rimA: '#456BFF', rimB: '#8A4DFF', rimAIntensity: 14, rimBIntensity: 10 },
  services: { position: [1.3, -0.4, 0], rotationY: -0.4, scale: 1.15, rimA: '#35D9FF', rimB: '#456BFF', rimAIntensity: 15, rimBIntensity: 11 },
  work: { position: [0, -1.25, 0], rotationY: 0.3, scale: 0.95, rimA: '#8A4DFF', rimB: '#F04DCE', rimAIntensity: 13, rimBIntensity: 12 },
  process: { position: [0, -0.5, 0], rotationY: 0.6, scale: 1.1, rimA: '#F04DCE', rimB: '#FF8757', rimAIntensity: 14, rimBIntensity: 12 },
  contact: { position: [0, -0.8, 0], rotationY: 0, scale: 1.5, rimA: '#FFD36E', rimB: '#35D9FF', rimAIntensity: 15, rimBIntensity: 12 },
}
