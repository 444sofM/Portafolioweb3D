import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stats } from '@react-three/drei'
import { useStore } from '../store/useStore.js'
import './Hud.css'

// El probe (dentro del Canvas) escribe en este elemento sin pasar por React en cada frame.
let readout = null

const fmt = (n) => n.toLocaleString('es-CO')

// Panel de depuración (HU-19). Se abre con la tecla P o con ?debug en la URL.
export function PerfOverlay() {
  const debug = useStore((s) => s.debug)
  if (!debug) return null
  return (
    <pre className="perf" ref={(el) => (readout = el)} aria-label="Rendimiento">
      Midiendo…
    </pre>
  )
}

// Medición real del renderer (HT-08): FPS, draw calls, triángulos y memoria.
export function PerfProbe() {
  const debug = useStore((s) => s.debug)
  const gl = useThree((s) => s.gl)
  const acc = useRef({ time: 0, frames: 0, calls: 0, triangles: 0 })

  useEffect(() => {
    gl.info.autoReset = !debug
    return () => {
      gl.info.autoReset = true
    }
  }, [gl, debug])

  // El EffectComposer renderiza varias veces por frame: se reinicia antes y se lee después
  useFrame(() => {
    if (debug) gl.info.reset()
  }, -100)

  useFrame((_, dt) => {
    if (!debug) return
    const a = acc.current
    a.time += dt
    a.frames += 1
    a.calls += gl.info.render.calls
    a.triangles += gl.info.render.triangles
    if (a.time < 0.5) return
    if (readout) {
      const heap = performance.memory ? `${Math.round(performance.memory.usedJSHeapSize / 1048576)} MB` : 'n/d'
      readout.textContent = [
        `FPS         ${Math.round(a.frames / a.time)}`,
        `Frame       ${((a.time / a.frames) * 1000).toFixed(1)} ms`,
        `Draw calls  ${fmt(Math.round(a.calls / a.frames))}`,
        `Triángulos  ${fmt(Math.round(a.triangles / a.frames))}`,
        `Geometrías  ${gl.info.memory.geometries}`,
        `Texturas    ${gl.info.memory.textures}`,
        `Memoria JS  ${heap}`,
        `DPR         ${gl.getPixelRatio().toFixed(2)}`,
      ].join('\n')
    }
    acc.current = { time: 0, frames: 0, calls: 0, triangles: 0 }
  }, 2)

  return debug ? <Stats /> : null
}
