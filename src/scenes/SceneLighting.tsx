import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import * as THREE from 'three'

/**
 * Basic lighting + an offline image-based environment (RoomEnvironment, bundled
 * with three) so the dragon's PBR materials read correctly without fetching an
 * external HDR. Colored rim lights echo the brand palette.
 */
export function SceneLighting() {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => {
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.0} />
      <pointLight position={[-4, 2, 3]} intensity={15} color="#35D9FF" distance={25} />
      <pointLight position={[4, -1, -3]} intensity={12} color="#F04DCE" distance={25} />
    </>
  )
}
