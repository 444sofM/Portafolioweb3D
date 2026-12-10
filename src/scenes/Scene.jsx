import { Suspense, lazy } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls, PerformanceMonitor, Sparkles } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import Island from './Island.jsx'
import Sky, { SKY_HORIZON } from '../components/Sky.jsx'
import Lighting from '../components/Lighting.jsx'
import { LabelProjector } from '../components/Labels.jsx'
import CameraRig from '../components/CameraRig.jsx'
import VideoScreen from '../components/VideoScreen.jsx'
import { PerfProbe } from '../components/PerfPanel.jsx'
import DrakeExtras from '../components/DrakeExtras.jsx'
import Neon444 from '../components/Neon444.jsx'
import { useStore } from '../store/useStore.js'

// Físicas, personaje y cámara de seguimiento llegan en un chunk aparte
const PhysicsWorld = lazy(() => import('../components/PhysicsWorld.jsx'))

// Si los FPS caen baja la resolución de render; si se recuperan la sube (HU-20).
function AdaptiveResolution() {
  const setDpr = useThree((s) => s.setDpr)
  const max = Math.min(2, window.devicePixelRatio)
  return <PerformanceMonitor flipflops={3} onDecline={() => setDpr(1)} onIncline={() => setDpr(max)} onFallback={() => setDpr(1)} />
}

export default function Scene() {
  const activeId = useStore((s) => s.activeId)
  const setActive = useStore((s) => s.setActive)
  const mode = useStore((s) => s.mode)

  return (
    <>
      <fog attach="fog" args={[SKY_HORIZON, 70, 170]} />
      <Sky />

      <Lighting />

      <Island activeId={activeId} onSelect={setActive} />
      <Neon444 />
      <DrakeExtras />
      <VideoScreen />
      <Suspense fallback={null}>
        <PhysicsWorld />
      </Suspense>

      <LabelProjector />
      <CameraRig activeId={activeId} />
      <PerfProbe />
      <AdaptiveResolution />
      <Sparkles count={90} scale={[40, 9, 40]} position-y={5} size={5} speed={0.3} color="#ffd166" />
      <Sparkles count={60} scale={[40, 9, 40]} position-y={5} size={4} speed={0.2} color="#ff9ad0" />

      <OrbitControls
        makeDefault
        enabled={mode === 'overview'}
        target={[0, 1, 0]}
        enablePan={false}
        minDistance={8}
        maxDistance={58}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 - 0.05}
        enableDamping
      />

      <EffectComposer multisampling={4}>
        <Bloom intensity={0.9} luminanceThreshold={0.9} luminanceSmoothing={0.2} mipmapBlur />
      </EffectComposer>
    </>
  )
}