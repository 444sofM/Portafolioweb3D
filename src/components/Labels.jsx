import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ZONES } from '../data/layout.js'
import { terrainHeight } from './Terrain.jsx'
import { localizedZones } from '../data/content.js'
import { ui } from '../data/i18n.jsx'
import { useStore } from '../store/useStore.js'

const anchors = ZONES.map((it) => ({
  id: it.id,
  position: new THREE.Vector3(it.x, terrainHeight(it.x, it.z) + it.labelY * it.scale, it.z),
}))

// Elementos DOM de las etiquetas, registrados por LabelsOverlay y movidos por LabelProjector.
const elements = new Map()

// Parte DOM: botones flotantes sobre cada objeto.
export function LabelsOverlay({ activeId, onSelect }) {
  const language = useStore((s) => s.language)
  const zones = localizedZones[language]

  return (
    <div className="labels" aria-label={ui[language].zones}>
      {anchors.map(({ id }) => (
        <button
          key={id}
          ref={(el) => (el ? elements.set(id, el) : elements.delete(id))}
          type="button"
          className={`chip ${activeId === id ? 'chip--active' : ''}`}
          onClick={() => onSelect(id)}
        >
          {zones[id].icon} {zones[id].label}
        </button>
      ))}
    </div>
  )
}

// Parte 3D: proyecta cada ancla a pantalla en cada frame.
export function LabelProjector() {
  const v = useRef(new THREE.Vector3())
  const placed = useRef([])
  useEffect(() => () => elements.clear(), [])

  useFrame(({ camera, size }) => {
    placed.current.length = 0
    const candidates = []
    for (const { id, position } of anchors) {
      const el = elements.get(id)
      if (!el) continue
      v.current.copy(position).project(camera)
      const visible = v.current.z < 1 && v.current.x > -1.3 && v.current.x < 1.3 && v.current.y > -1.2 && v.current.y < 1.2
      el.style.visibility = visible ? 'visible' : 'hidden'
      if (!visible) continue
      candidates.push({
        el,
        x: THREE.MathUtils.clamp((v.current.x * 0.5 + 0.5) * size.width, 58, size.width - 58),
        y: THREE.MathUtils.clamp((-v.current.y * 0.5 + 0.5) * size.height, 28, size.height - 28),
        width: el.offsetWidth,
        height: el.offsetHeight,
      })
    }

    candidates.sort((a, b) => a.y - b.y)
    for (const item of candidates) {
      let { x, y } = item
      const gap = 8
      for (let attempt = 0; attempt < 8; attempt += 1) {
        const collision = placed.current.find(
          (other) =>
            Math.abs(x - other.x) < (item.width + other.width) / 2 + gap &&
            Math.abs(y - other.y) < (item.height + other.height) / 2 + gap,
        )
        if (!collision) break
        y = collision.y + (collision.height + item.height) / 2 + gap
        if (y > size.height - item.height / 2 - 12) {
          x = collision.x + (collision.width + item.width) / 2 + gap
          y = item.y
        }
      }
      x = THREE.MathUtils.clamp(x, item.width / 2 + 8, size.width - item.width / 2 - 8)
      y = THREE.MathUtils.clamp(y, item.height / 2 + 8, size.height - item.height / 2 - 8)
      x = Math.round(x)
      y = Math.round(y)
      item.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      placed.current.push({ ...item, x, y })
    }
  })
  return null
}