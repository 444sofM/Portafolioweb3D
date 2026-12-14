import { useMemo } from 'react'
import { CuboidCollider, CylinderCollider, RigidBody, TrimeshCollider } from '@react-three/rapier'
import { PROJECT_KIOSKS, SCREEN, ZONES, facingCenter } from '../data/layout.js'
import { PALM_SPOTS } from './Palms.jsx'
import { ISLAND_RADIUS, buildCollisionMesh, terrainHeight } from './Terrain.jsx'

// Las paredes invisibles ignoran los rayos de la cámara: solo detienen al personaje.
export const WALL_GROUPS = (0x0002 << 16) | 0xffff
export const CAMERA_RAY_GROUPS = (0xffff << 16) | 0xfffd

const WALL_RADIUS = ISLAND_RADIUS - 0.6
const WALL_SEGMENTS = 36

function Boundary() {
  const walls = useMemo(() => {
    const half = WALL_RADIUS * Math.tan(Math.PI / WALL_SEGMENTS) + 0.15
    return Array.from({ length: WALL_SEGMENTS }, (_, i) => {
      const a = (i / WALL_SEGMENTS) * Math.PI * 2
      return {
        args: [half, 2, 0.3],
        position: [Math.cos(a) * WALL_RADIUS, 1, Math.sin(a) * WALL_RADIUS],
        rotation: [0, -a - Math.PI / 2, 0],
      }
    })
  }, [])
  return walls.map((w, i) => <CuboidCollider key={i} {...w} collisionGroups={WALL_GROUPS} />)
}

function ZoneSolids() {
  const solids = useMemo(() => {
    const zoneSolids = ZONES.flatMap(({ x, z, scale, solids: list }) => {
      const rotY = facingCenter(x, z)
      const cos = Math.cos(rotY)
      const sin = Math.sin(rotY)
      const ground = terrainHeight(x, z)
      return list.map(([ox, oz, hx, hz, hy]) => ({
        args: [hx * scale, hy * scale, hz * scale],
        position: [x + (ox * cos + oz * sin) * scale, ground + hy * scale, z + (-ox * sin + oz * cos) * scale],
        rotation: [0, rotY, 0],
      }))
    })
    // Pantalla de video: dos postes y el panel
    const screen = {
      args: [1.8, 1.6, 0.25],
      position: [SCREEN.x, terrainHeight(SCREEN.x, SCREEN.z) + 1.6, SCREEN.z],
      rotation: [0, facingCenter(SCREEN.x, SCREEN.z), 0],
    }
    return [...zoneSolids, screen]
  }, [])
  return solids.map((s, i) => <CuboidCollider key={i} {...s} />)
}

function PalmTrunks() {
  return PALM_SPOTS.map((p, i) => (
    <CylinderCollider key={i} args={[1.5, 0.35]} position={[p.x, terrainHeight(p.x, p.z) + 1.5, p.z]} />
  ))
}

function ProjectKioskColliders() {
  return PROJECT_KIOSKS.map((item) => (
    <CylinderCollider
      key={item.index}
      args={[0.55, 0.22]}
      position={[item.x, terrainHeight(item.x, item.z) + 0.55, item.z]}
    />
  ))
}

// Colisiones fijas del mundo (HU-11): suelo, borde de la isla, escenas y palmeras.
export default function WorldColliders() {
  const { vertices, indices } = useMemo(buildCollisionMesh, [])
  return (
    <RigidBody type="fixed" colliders={false} friction={0.8}>
      <TrimeshCollider args={[vertices, indices]} />
      <Boundary />
      <ZoneSolids />
      <PalmTrunks />
      <ProjectKioskColliders />
    </RigidBody>
  )
}
