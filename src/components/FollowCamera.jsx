import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useRapier } from '@react-three/rapier'
import * as THREE from 'three'
import { player } from '../store/player.js'
import { useStore } from '../store/useStore.js'
import { CAMERA_RAY_GROUPS } from './WorldColliders.jsx'

const MIN_DIST = 4
const MAX_DIST = 16
const HEAD = 1.5 // altura a la que mira la cámara sobre los pies
const MIN_PITCH = 0.12
const MAX_PITCH = 1.2
const GAP = 0.35 // separación respecto a lo que bloquea la cámara

// Cámara en tercera persona (HU-13): mantiene distancia y ángulo relativos al personaje,
// se orbita arrastrando, se acerca con la rueda y se acorta si algo se interpone (HU-13: no atraviesa geometría).
export default function FollowCamera() {
  const { camera, gl, controls } = useThree()
  const { world, rapier } = useRapier()
  const orbit = useRef({ yaw: 0, pitch: 0.42, dist: 9 })
  const target = useRef(new THREE.Vector3())
  const desired = useRef(new THREE.Vector3())
  const dir = useRef(new THREE.Vector3())
  const ray = useRef(null)
  const settle = useRef(0)

  useEffect(() => {
    const el = gl.domElement
    let dragging = false
    let last = { x: 0, y: 0 }

    const onDown = (e) => {
      if (useStore.getState().mode !== 'explore') return
      dragging = true
      last = { x: e.clientX, y: e.clientY }
    }
    const onMove = (e) => {
      if (!dragging) return
      const o = orbit.current
      o.yaw -= (e.clientX - last.x) * 0.006
      o.pitch = THREE.MathUtils.clamp(o.pitch + (e.clientY - last.y) * 0.005, MIN_PITCH, MAX_PITCH)
      last = { x: e.clientX, y: e.clientY }
    }
    const onUp = () => {
      dragging = false
    }
    const onWheel = (e) => {
      if (useStore.getState().mode !== 'explore') return
      const o = orbit.current
      o.dist = THREE.MathUtils.clamp(o.dist + e.deltaY * 0.01, MIN_DIST, MAX_DIST)
    }

    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    el.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      el.removeEventListener('wheel', onWheel)
    }
  }, [gl])

  // Al volver a explorar la cámara arranca detrás del personaje, desde donde esté ahora
  useEffect(
    () =>
      useStore.subscribe((s, prev) => {
        if (s.mode === 'explore' && prev.mode !== 'explore') {
          const o = orbit.current
          const toCam = camera.position.clone().sub(player.position)
          o.yaw = Math.atan2(toCam.x, toCam.z)
          settle.current = 0
        }
      }),
    [camera],
  )

  useFrame((_, rawDt) => {
    if (useStore.getState().mode !== 'explore') return
    const dt = Math.min(rawDt, 0.1)
    const { yaw, pitch, dist } = orbit.current

    target.current.set(player.position.x, player.position.y + HEAD, player.position.z)
    dir.current.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))

    // Si algo se interpone entre el personaje y la cámara, se acerca antes del obstáculo
    let d = dist
    ray.current ??= new rapier.Ray({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 })
    ray.current.origin = target.current
    ray.current.dir = dir.current
    const hit = world.castRay(ray.current, dist + GAP, true, undefined, CAMERA_RAY_GROUPS, undefined, player.body ?? undefined)
    if (hit) d = Math.max((hit.toi ?? hit.timeOfImpact) - GAP, 1.2)

    desired.current.copy(target.current).addScaledVector(dir.current, d)

    // Al entrar a este modo la cámara se acomoda con suavidad; después sigue de cerca
    settle.current += dt
    camera.position.lerp(desired.current, 1 - Math.exp(-dt * (settle.current < 1.2 ? 3 : 10)))
    camera.lookAt(target.current)
    controls?.target.copy(target.current)
  }, 0)

  return null
}
