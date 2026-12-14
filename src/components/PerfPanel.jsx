import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stats } from '@react-three/drei'
import { useStore } from '../store/useStore.js'
import { ui } from '../data/i18n.jsx'
import './Hud.css'

// El probe (dentro del Canvas) escribe en este elemento sin pasar por React en cada frame.
let readout = null

const fmt = (n) => n.toLocaleString('es-CO')

// Panel de depuración (HU-19). Se abre con la tecla P o con ?debug en la URL.
export function PerfOverlay() {
  const debug = useStore((s) => s.debug)
  const language = useStore((s) => s.language)
  if (!debug) return null
  return (
    <pre className="perf" ref={(el) => (readout = el)} aria-label={ui[language].performance}>
      {ui[language].measuring}
    </pre>
  )
}

// Medición real del renderer (HT-08): FPS, draw calls, triángulos y memoria.
export function PerfProbe() {
  const debug = useStore((s) => s.debug)
  const language = useStore((s) => s.language)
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
      const labels = language === 'en'
        ? ['Frame', 'Draw calls', 'Triangles', 'Geometries', 'Textures', 'JS memory']
        : ['Frame', 'Draw calls', 'Triángulos', 'Geometrías', 'Texturas', 'Memoria JS']
      readout.textContent = [
        `FPS         ${Math.round(a.frames / a.time)}`,
        `${labels[0].padEnd(12)}${((a.time / a.frames) * 1000).toFixed(1)} ms`,
        `${labels[1].padEnd(12)}${fmt(Math.round(a.calls / a.frames))}`,
        `${labels[2].padEnd(12)}${fmt(Math.round(a.triangles / a.frames))}`,
        `${labels[3].padEnd(12)}${gl.info.memory.geometries}`,
        `${labels[4].padEnd(12)}${gl.info.memory.textures}`,
        `${labels[5].padEnd(12)}${heap}`,
        `DPR         ${gl.getPixelRatio().toFixed(2)}`,
      ].join('\n')
    }
    acc.current = { time: 0, frames: 0, calls: 0, triangles: 0 }
  }, 2)

  return debug ? <Stats /> : null
}
