import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { AdaptiveDpr, Preload } from '@react-three/drei'
import { Suspense } from 'react'
import { DragonModel } from './DragonModel'
import { SceneLighting } from './SceneLighting'
import type { SceneState } from './choreography'

/** One canvas and recurring dragon, choreographed by the active content section. */
export function DragonScene({
  sceneState,
  onContextLost,
}: {
  sceneState: SceneState
  onContextLost: () => void
}) {
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches

  return (
    <Canvas
      dpr={[1, coarsePointer ? 1.25 : 1.5]}
      camera={{ position: [0, 0.5, 6], fov: 38 }}
      gl={{ antialias: !coarsePointer, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
    >
      <color attach="background" args={['#080914']} />
      <Suspense fallback={null}>
        <SceneLighting sceneState={sceneState} />
        <DragonModel sceneState={sceneState} />
        <PauseWhenDocumentHidden />
        <ContextLossGuard onContextLost={onContextLost} />
        <Preload all />
      </Suspense>
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  )
}

function PauseWhenDocumentHidden() {
  const setFrameloop = useThree((state) => state.setFrameloop)

  useEffect(() => {
    const update = () => setFrameloop(document.hidden ? 'never' : 'always')
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      document.removeEventListener('visibilitychange', update)
      setFrameloop('always')
    }
  }, [setFrameloop])

  return null
}

function ContextLossGuard({ onContextLost }: { onContextLost: () => void }) {
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    const canvas = gl.domElement
    const handleContextLost = (event: Event) => {
      event.preventDefault()
      onContextLost()
    }
    canvas.addEventListener('webglcontextlost', handleContextLost, false)
    return () => canvas.removeEventListener('webglcontextlost', handleContextLost)
  }, [gl, onContextLost])

  return null
}
