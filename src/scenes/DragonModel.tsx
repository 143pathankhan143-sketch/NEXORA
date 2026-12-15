import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const MODEL_URL = '/models/dragon.glb'

export function DragonModel() {
  const group = useRef<THREE.Group>(null!)
  const { scene, animations } = useGLTF(MODEL_URL)
  const { actions } = useAnimations(animations, group)

  // Play an idle clip by default (graceful fallback to first available clip).
  useEffect(() => {
    const idle =
      actions['Idle Stand'] || actions['Idle Sit'] || Object.values(actions)[0]
    idle?.reset().fadeIn(0.5).play()
    return () => {
      idle?.fadeOut(0.5)
    }
  }, [actions])

  useFrame((state, delta) => {
    if (!group.current) return
    const max = document.documentElement.scrollHeight - window.innerHeight
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0

    // Scroll drives a slow turn; pointer adds a limited parallax (desktop).
    const targetY = p * Math.PI * 1.2 + state.pointer.x * 0.3
    const targetX = state.pointer.y * 0.12
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      4,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      4,
      delta,
    )
    // Gentle idle bob.
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.06
  })

  // Scale/position framing — TUNE on the target laptop (see Phase 4 notes).
  return (
    <group ref={group} scale={1.6} position={[0, -0.8, 0]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(MODEL_URL)
