import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { CapsuleCollider, RigidBody } from '@react-three/rapier'
import * as THREE from 'three'
import ModelAsset, { hasModel } from './ModelAsset.jsx'
import CharacterModel from './CharacterModel.jsx'
import { ISLAND_RADIUS, terrainHeight } from './Terrain.jsx'
import { INTERACT_RADIUS, ZONES } from '../data/layout.js'
import { SPAWN, input, player } from '../store/player.js'
import { useStore } from '../store/useStore.js'

const WALK_SPEED = 4
const RUN_SPEED = 7.5
const HALF_HEIGHT = 0.4
const RADIUS = 0.35
const FEET = HALF_HEIGHT + RADIUS // del centro de la cápsula a los pies
const LIMIT = ISLAND_RADIUS + 1

const fwd = new THREE.Vector3()

const damp = (current, target, rate, dt) => current + (target - current) * (1 - Math.exp(-rate * dt))
const dampAngle = (current, target, rate, dt) => {
  const diff = THREE.MathUtils.euclideanModulo(target - current + Math.PI, Math.PI * 2) - Math.PI
  return current + diff * (1 - Math.exp(-rate * dt))
}

// Personaje de la desarrolladora (HU-06, HU-10, HU-11): cuerpo dinámico con cápsula que
// camina con WASD relativo a la cámara y colisiona con el mundo. Usa `character.glb` si existe
// (animaciones "idle" y "walk"); si no, un personaje low poly provisional.
export default function Character() {
  const camera = useThree((s) => s.camera)
  const bodyRef = useRef()
  const facing = useRef()
  const [walking, setWalking] = useState(false)
  const [x, z] = SPAWN
  const spawn = [x, terrainHeight(x, z) + FEET + 0.1, z]

  useEffect(() => {
    player.body = bodyRef.current
    return () => {
      player.body = null
    }
  }, [])

  useFrame((_, rawDt) => {
    const body = bodyRef.current
    if (!body) return
    const dt = Math.min(rawDt, 0.1)
    const { entered, mode, setNear } = useStore.getState()

    let tx = 0
    let tz = 0
    let heading = null
    if (entered && mode === 'explore') {
      const f = (input.forward ? 1 : 0) - (input.back ? 1 : 0)
      const r = (input.right ? 1 : 0) - (input.left ? 1 : 0)
      if (f || r) {
        camera.getWorldDirection(fwd)
        fwd.y = 0
        fwd.normalize()
        const dx = fwd.x * f - fwd.z * r
        const dz = fwd.z * f + fwd.x * r
        const len = Math.hypot(dx, dz)
        const speed = input.run ? RUN_SPEED : WALK_SPEED
        tx = (dx / len) * speed
        tz = (dz / len) * speed
        heading = Math.atan2(dx, dz)
      }
    }

    const v = body.linvel()
    body.setLinvel({ x: damp(v.x, tx, 14, dt), y: v.y, z: damp(v.z, tz, 14, dt) }, true)

    const t = body.translation()
    // Red de seguridad si un salto de frames atraviesa un colisionador
    if (t.y < -3 || Math.hypot(t.x, t.z) > LIMIT) {
      body.setTranslation({ x: spawn[0], y: spawn[1], z: spawn[2] }, true)
      body.setLinvel({ x: 0, y: 0, z: 0 }, true)
    }

    const moving = tx !== 0 || tz !== 0
    player.position.set(t.x, t.y - FEET, t.z)
    player.moving = moving
    player.running = moving && input.run
    if (heading !== null) facing.current.rotation.y = dampAngle(facing.current.rotation.y, heading, 12, dt)
    if (moving !== walking) setWalking(moving)

    // Escena más cercana dentro del radio de interacción (HU-12)
    let nearest = null
    let best = INTERACT_RADIUS
    for (const zone of ZONES) {
      const d = Math.hypot(t.x - zone.x, t.z - zone.z)
      if (d < best) {
        best = d
        nearest = zone.id
      }
    }
    setNear(entered && mode === 'explore' ? nearest : null)
  }, -10)

  return (
    <RigidBody
      ref={bodyRef}
      position={spawn}
      colliders={false}
      lockRotations
      friction={0}
      linearDamping={0.5}
      ccd
    >
      <CapsuleCollider args={[HALF_HEIGHT, RADIUS]} friction={0} />
      <group ref={facing} position-y={-FEET}>
        {hasModel('character') ? (
          <ModelAsset name="character" animation={walking ? 'walk' : 'idle'} />
        ) : (
          <CharacterModel />
        )}
      </group>
    </RigidBody>
  )
}
