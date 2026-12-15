import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, Preload } from '@react-three/drei'
import { Suspense } from 'react'
import { DragonModel } from './DragonModel'
import { SceneLighting } from './SceneLighting'
import type { SceneState } from './choreography'

/** One canvas and recurring dragon, choreographed by the active content section. */
export function DragonScene({ sceneState }: { sceneState: SceneState }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, 6], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
    >
      <color attach="background" args={['#080914']} />
      <Suspense fallback={null}>
        <SceneLighting sceneState={sceneState} />
        <DragonModel sceneState={sceneState} />
        <Preload all />
      </Suspense>
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  )
}
