import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import { gsap } from 'gsap'
import * as THREE from 'three'
import { SCENE_TARGETS, type SceneState } from './choreography'

const MODEL_URL = `${import.meta.env.BASE_URL}models/dragon.glb`

type Pose = { x: number; y: number; z: number; rotationY: number; scale: number }

export function DragonModel({ sceneState }: { sceneState: SceneState }) {
  const group = useRef<THREE.Group>(null!)
  const { scene, animations } = useGLTF(MODEL_URL)
  const { actions } = useAnimations(animations, group)
  const pointerEnabled = useRef(false)
  const pose = useRef<Pose>({ x: 0, y: -0.8, z: 0, rotationY: 0, scale: 1.6 })

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => { pointerEnabled.current = media.matches }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const idle = actions['Idle Stand'] || actions['Idle Sit'] || Object.values(actions)[0]
    idle?.reset().fadeIn(0.5).play()
    return () => { idle?.fadeOut(0.5) }
  }, [actions])

  // GSAP eases one dragon between the section poses; no scene/model duplication.
  useEffect(() => {
    const target = SCENE_TARGETS[sceneState]
    const tween = gsap.to(pose.current, {
      x: target.position[0], y: target.position[1], z: target.position[2],
      rotationY: target.rotationY, scale: target.scale,
      duration: 1.25, ease: 'power3.inOut', overwrite: 'auto',
    })
    return () => { tween.kill() }
  }, [sceneState])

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
      pose.current.y + Math.sin(state.clock.elapsedTime * 1.2) * 0.045,
      damping,
      delta,
    )
    model.position.z = THREE.MathUtils.damp(model.position.z, pose.current.z, damping, delta)
    model.rotation.y = THREE.MathUtils.damp(
      model.rotation.y,
      pose.current.rotationY + progress * Math.PI * 0.6 + px * 0.18,
      damping,
      delta,
    )
    model.rotation.x = THREE.MathUtils.damp(model.rotation.x, py * 0.08, damping, delta)
    model.scale.setScalar(THREE.MathUtils.damp(model.scale.x, pose.current.scale, damping, delta))
  })

  return (
    <group ref={group} scale={SCENE_TARGETS.hero.scale} position={SCENE_TARGETS.hero.position}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(MODEL_URL)
