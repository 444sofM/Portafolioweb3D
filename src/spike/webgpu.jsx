import { StrictMode, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas, extend } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three/webgpu'
import { color, float, mix, normalView, positionLocal, positionViewDirection, sin, time, vec3 } from 'three/tsl'

// Spike HT-10 / HU-21: renderer WebGPU + materiales escritos con TSL, aislados de la escena principal.
// WebGPURenderer usa WebGPU si el navegador lo soporta y cae solo a WebGL 2 si no (o con ?webgl en la URL).
extend(THREE)

const forceWebGL = new URLSearchParams(window.location.search).has('webgl')

async function createRenderer(props) {
  const renderer = new THREE.WebGPURenderer({ ...props, forceWebGL })
  await renderer.init()
  return renderer
}

// Agua de la isla: las olas desplazan los vértices y el color cambia de turquesa a rosa con la altura.
function useWaterMaterial() {
  return useMemo(() => {
    const material = new THREE.MeshStandardNodeMaterial({ roughness: 0.35 })
    const wave = sin(positionLocal.x.mul(1.1).add(time)).mul(sin(positionLocal.y.mul(1.3).add(time.mul(0.8)))).mul(0.3)
    material.positionNode = positionLocal.add(vec3(0, 0, wave))
    material.colorNode = mix(color('#1fb9c9'), color('#ff77c8'), wave.mul(1.6).add(0.5))
    return material
  }, [])
}

// Esfera neón: el borde brilla (fresnel) y pulsa con el tiempo.
function useNeonMaterial() {
  return useMemo(() => {
    const material = new THREE.MeshStandardNodeMaterial({ roughness: 0.4 })
    const rim = float(1).sub(normalView.dot(positionViewDirection).saturate()).pow(3)
    const pulse = sin(time.mul(2)).mul(0.5).add(1)
    material.colorNode = color('#3a1650')
    material.emissiveNode = color('#ffd166').mul(rim).mul(pulse).mul(2)
    return material
  }, [])
}

function Demo() {
  const water = useWaterMaterial()
  const neon = useNeonMaterial()
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 8, 4]} intensity={2.2} color="#ffb08a" />
      <mesh rotation-x={-Math.PI / 2} material={water}>
        <planeGeometry args={[14, 14, 96, 96]} />
      </mesh>
      <mesh position={[0, 1.6, 0]} material={neon}>
        <icosahedronGeometry args={[1, 4]} />
      </mesh>
      <OrbitControls target={[0, 1, 0]} maxPolarAngle={Math.PI / 2 - 0.05} />
    </>
  )
}

function SpikeApp() {
  const [backend, setBackend] = useState('iniciando…')
  return (
    <>
      <Canvas
        gl={createRenderer}
        camera={{ position: [7, 5, 7], fov: 50 }}
        onCreated={({ gl }) => setBackend(gl.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL 2 (fallback)')}
      >
        <color attach="background" args={['#2a0f3a']} />
        <Demo />
      </Canvas>
      <p
        style={{
          position: 'fixed', top: 12, left: 12, margin: 0, padding: '6px 12px', borderRadius: 999,
          background: 'rgba(0,0,0,0.6)', color: '#7dffb8', font: '13px ui-monospace, Consolas, monospace',
        }}
      >
        Renderer: {backend} · TSL: agua con olas + esfera con fresnel
      </p>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SpikeApp />
  </StrictMode>,
)
