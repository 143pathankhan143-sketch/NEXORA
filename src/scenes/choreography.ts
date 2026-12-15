export type SceneState = 'hero' | 'about' | 'services' | 'work' | 'process' | 'contact'

export const SCENE_ORDER: SceneState[] = [
  'hero',
  'about',
  'services',
  'work',
  'process',
  'contact',
]

export type SceneTarget = {
  position: [number, number, number]
  rotationY: number
  scale: number
  rimA: string
  rimB: string
  rimAIntensity: number
  rimBIntensity: number
}

// Use the model's existing clips as narrative beats. Avoid the faster Run clip:
// it can feel frantic behind long-form copy and has not been target-device tested.
export const SCENE_ANIMATIONS: Record<SceneState, string> = {
  hero: 'Idle Stand',
  about: 'Walk',
  services: 'Walk',
  work: 'Idle Stand',
  process: 'Fly',
  contact: 'Idle Sit',
}

// Deliberately clearer left/right and scale changes so the single dragon feels
// like a recurring character moving through the story, not a fixed wallpaper.
// These are starting values; mobile framing is reduced in DragonModel.
export const SCENE_TARGETS: Record<SceneState, SceneTarget> = {
  hero: {
    position: [1.25, -0.75, 0],
    rotationY: -0.2,
    scale: 1.55,
    rimA: '#35D9FF',
    rimB: '#F04DCE',
    rimAIntensity: 15,
    rimBIntensity: 12,
  },
  about: {
    position: [1.35, -0.6, 0],
    rotationY: -0.7,
    scale: 1.25,
    rimA: '#456BFF',
    rimB: '#8A4DFF',
    rimAIntensity: 14,
    rimBIntensity: 10,
  },
  services: {
    position: [-1.2, -0.4, 0],
    rotationY: 0.55,
    scale: 1.18,
    rimA: '#35D9FF',
    rimB: '#456BFF',
    rimAIntensity: 15,
    rimBIntensity: 11,
  },
  work: {
    position: [1.1, -1.15, -0.1],
    rotationY: -0.45,
    scale: 0.95,
    rimA: '#8A4DFF',
    rimB: '#F04DCE',
    rimAIntensity: 13,
    rimBIntensity: 12,
  },
  process: {
    position: [-1.05, -0.45, 0],
    rotationY: 0.65,
    scale: 1.12,
    rimA: '#F04DCE',
    rimB: '#FF8757',
    rimAIntensity: 14,
    rimBIntensity: 12,
  },
  contact: {
    position: [0, -0.8, 0],
    rotationY: 0.05,
    scale: 1.45,
    rimA: '#FFD36E',
    rimB: '#35D9FF',
    rimAIntensity: 15,
    rimBIntensity: 12,
  },
}
