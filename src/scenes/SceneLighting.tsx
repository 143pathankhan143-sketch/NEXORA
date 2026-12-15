import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { gsap } from 'gsap'
import * as THREE from 'three'
import { SCENE_TARGETS, type SceneState } from './choreography'

type LightTarget = { r: number; g: number; b: number; intensity: number }

function makeTarget(hex: string, intensity: number): LightTarget {
  const color = new THREE.Color(hex)
  return { r: color.r, g: color.g, b: color.b, intensity }
}

/** Section-aware rim lighting; model materials stay untouched and attribution intact. */
export function SceneLighting({ sceneState }: { sceneState: SceneState }) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const lightA = useRef<THREE.PointLight>(null!)
  const lightB = useRef<THREE.PointLight>(null!)
  const targetA = useRef(makeTarget(SCENE_TARGETS.hero.rimA, SCENE_TARGETS.hero.rimAIntensity))
  const targetB = useRef(makeTarget(SCENE_TARGETS.hero.rimB, SCENE_TARGETS.hero.rimBIntensity))
  const scratchA = useRef(new THREE.Color())
  const scratchB = useRef(new THREE.Color())

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  useEffect(() => {
    const target = SCENE_TARGETS[sceneState]
    const tweenA = gsapTarget(targetA.current, target.rimA, target.rimAIntensity)
    const tweenB = gsapTarget(targetB.current, target.rimB, target.rimBIntensity)
    return () => { tweenA.kill(); tweenB.kill() }
  }, [sceneState])

  useFrame((_, delta) => {
    const blend = 1 - Math.exp(-4 * delta)
    if (lightA.current) {
      scratchA.current.setRGB(targetA.current.r, targetA.current.g, targetA.current.b)
      lightA.current.color.lerp(scratchA.current, blend)
      lightA.current.intensity = THREE.MathUtils.damp(lightA.current.intensity, targetA.current.intensity, 4, delta)
    }
    if (lightB.current) {
      scratchB.current.setRGB(targetB.current.r, targetB.current.g, targetB.current.b)
      lightB.current.color.lerp(scratchB.current, blend)
      lightB.current.intensity = THREE.MathUtils.damp(lightB.current.intensity, targetB.current.intensity, 4, delta)
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1} />
      <pointLight ref={lightA} position={[-4, 2, 3]} intensity={15} color={SCENE_TARGETS.hero.rimA} distance={25} />
      <pointLight ref={lightB} position={[4, -1, -3]} intensity={12} color={SCENE_TARGETS.hero.rimB} distance={25} />
    </>
  )
}

function gsapTarget(current: LightTarget, hex: string, intensity: number) {
  const target = makeTarget(hex, intensity)
  return gsap.to(current, { ...target, duration: 1.3, ease: 'power2.inOut', overwrite: 'auto' })
}
