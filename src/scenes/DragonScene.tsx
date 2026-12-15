import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, Preload, Stats } from '@react-three/drei'
import { Suspense } from 'react'
import { DragonModel } from './DragonModel'
import { SceneLighting } from './SceneLighting'

/**
 * Phase 4 isolated prototype: one canvas, one dragon, basic lighting,
 * scroll-linked rotation + limited pointer parallax, adaptive DPR, FPS stats.
 */
export function DragonScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, 6], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
    >
      <color attach="background" args={['#080914']} />
      <Suspense fallback={null}>
        <SceneLighting />
        <DragonModel />
        <Preload all />
      </Suspense>
      <AdaptiveDpr pixelated={false} />
      <Stats />
    </Canvas>
  )
}
