import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import { gsap } from 'gsap'
import * as THREE from 'three'
import { SCENE_ANIMATIONS, SCENE_TARGETS, type SceneState } from './choreography'

const MODEL_URL = `${import.meta.env.BASE_URL}models/dragon.glb`
const CLIP_CROSSFADE_SECONDS = 0.85

type Pose = { x: number; y: number; z: number; rotationY: number; scale: number }

export function DragonModel({ sceneState }: { sceneState: SceneState }) {
  const group = useRef<THREE.Group>(null!)
  const { scene, animations } = useGLTF(MODEL_URL)
  const { actions } = useAnimations(animations, group)
  const activeAction = useRef<THREE.AnimationAction | null>(null)
  const pointerEnabled = useRef(false)
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const pose = useRef<Pose>({
    x: SCENE_TARGETS.hero.position[0],
    y: SCENE_TARGETS.hero.position[1],
    z: SCENE_TARGETS.hero.position[2],
    rotationY: SCENE_TARGETS.hero.rotationY,
    scale: SCENE_TARGETS.hero.scale,
  })

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => {
      pointerEnabled.current = media.matches
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const update = () => setCompact(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  // Crossfade between the source model's existing full-body clips per section.
  // Keep one action playing at once to avoid layered skeleton motion.
  useEffect(() => {
    const clipName = SCENE_ANIMATIONS[sceneState]
    const nextAction = actions[clipName] || actions['Idle Stand'] || Object.values(actions)[0]
    if (!nextAction || nextAction === activeAction.current) return

    const previousAction = activeAction.current
    nextAction.reset().play()
    if (previousAction) {
      previousAction.crossFadeTo(nextAction, CLIP_CROSSFADE_SECONDS, false)
    } else {
      nextAction.fadeIn(0.45)
    }
    activeAction.current = nextAction
  }, [actions, sceneState])

  useEffect(() => {
    return () => {
      Object.values(actions).forEach((action) => action?.stop())
      activeAction.current = null
    }
  }, [actions])

  // GSAP moves the single dragon between framing targets as the active section changes.
  useEffect(() => {
    const target = SCENE_TARGETS[sceneState]
    const compactScale = compact ? 0.74 : 1
    const compactX = compact ? 0.3 : 1
    const tween = gsap.to(pose.current, {
      x: target.position[0] * compactX,
      y: target.position[1],
      z: target.position[2],
      rotationY: target.rotationY,
      scale: target.scale * compactScale,
      duration: 1.15,
      ease: 'power3.inOut',
      overwrite: 'auto',
    })
    return () => {
      tween.kill()
    }
  }, [sceneState, compact])

  useFrame((state, delta) => {
    const model = group.current
    if (!model) return
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
    const px = pointerEnabled.current ? state.pointer.x : 0
    const py = pointerEnabled.current ? state.pointer.y : 0
    const damping = 4

    model.position.x = THREE.MathUtils.damp(model.position.x, pose.current.x, damping, delta)
    model.position.y = THREE.MathUtils.damp(
      model.position.y,
      pose.current.y + Math.sin(state.clock.elapsedTime * 1.2) * 0.055,
      damping,
      delta,
    )
    model.position.z = THREE.MathUtils.damp(model.position.z, pose.current.z, damping, delta)
    model.rotation.y = THREE.MathUtils.damp(
      model.rotation.y,
      pose.current.rotationY + progress * Math.PI * 0.25 + px * 0.18,
      damping,
      delta,
    )
    model.rotation.x = THREE.MathUtils.damp(model.rotation.x, py * 0.08, damping, delta)
    model.scale.setScalar(THREE.MathUtils.damp(model.scale.x, pose.current.scale, damping, delta))
  })

  const heroScale = SCENE_TARGETS.hero.scale * (compact ? 0.74 : 1)
  const heroX = SCENE_TARGETS.hero.position[0] * (compact ? 0.3 : 1)

  return (
    <group ref={group} scale={heroScale} position={[heroX, SCENE_TARGETS.hero.position[1], 0]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(MODEL_URL)
