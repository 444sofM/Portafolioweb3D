import { useEffect } from 'react'
import { Physics } from '@react-three/rapier'
import Character from './Character.jsx'
import FollowCamera from './FollowCamera.jsx'
import WorldColliders from './WorldColliders.jsx'
import { useStore } from '../store/useStore.js'

// Avisa a la pantalla de carga cuando el motor de físicas ya está listo.
function ReadySignal() {
  const setSceneReady = useStore((s) => s.setSceneReady)
  useEffect(() => setSceneReady(), [setSceneReady])
  return null
}

// Todo lo que depende del motor de físicas (HT-05). Se carga aparte (React.lazy) para que la isla
// aparezca sin esperar el WASM de Rapier (HU-20).
export default function PhysicsWorld() {
  const debug = useStore((s) => s.debug)
  return (
    <Physics timeStep="vary" gravity={[0, -18, 0]} debug={debug} updatePriority={-50}>
      <WorldColliders />
      <Character />
      <FollowCamera />
      <ReadySignal />
    </Physics>
  )
}
