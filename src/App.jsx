import { Canvas } from '@react-three/fiber'
import Scene from './scenes/Scene.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import ZonePanel from './components/ZonePanel.jsx'
import Hud from './components/Hud.jsx'
import { PerfOverlay } from './components/PerfPanel.jsx'
import { LabelsOverlay } from './components/Labels.jsx'
import useKeyboardInput from './hooks/useKeyboardInput.js'
import { useStore } from './store/useStore.js'

export default function App() {
  const entered = useStore((s) => s.entered)
  const sceneReady = useStore((s) => s.sceneReady)
  const activeId = useStore((s) => s.activeId)
  const setEntered = useStore((s) => s.setEntered)
  const setActive = useStore((s) => s.setActive)
  const closePanel = useStore((s) => s.closePanel)
  useKeyboardInput()

  return (
    <>
      <Canvas
        shadows="percentage"
        camera={{ position: [15, 10.5, 15], fov: 50, near: 0.1, far: 400 }}
        dpr={[1, 2]}
        onPointerMissed={closePanel}
      >
        <Scene />
      </Canvas>
      <LabelsOverlay activeId={activeId} onSelect={setActive} />
      <Hud />
      <PerfOverlay />
      <ZonePanel zoneId={activeId} onClose={closePanel} />
      <LoadingScreen sceneReady={sceneReady} entered={entered} onEnter={setEntered} />
    </>
  )
}