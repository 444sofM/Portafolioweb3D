import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { PROJECT_KIOSKS } from '../data/layout.js'
import { useStore } from '../store/useStore.js'
import { terrainHeight } from './Terrain.jsx'
import { C, Gold, Lp, Neon } from './lowpoly.jsx'

const COLORS = ['#35f0dc', '#ff4fb2', '#ffd166']

function ProjectIcon({ index }) {
  if (index === 0) {
    return (
      <group position-y={1.45}>
        <mesh position-y={0.25} castShadow>
          <icosahedronGeometry args={[0.58, 1]} />
          <Lp color={C.turq} />
        </mesh>
        <mesh position-y={-0.25}>
          <cylinderGeometry args={[0.12, 0.18, 0.85, 6]} />
          <Lp color="#6d3d26" />
        </mesh>
      </group>
    )
  }
  if (index === 1) {
    return (
      <group position-y={1.25}>
        <mesh castShadow rotation={[0.1, 0.35, 0]}>
          <boxGeometry args={[0.85, 0.85, 0.85]} />
          <Lp color={C.hotPink} />
        </mesh>
        <mesh position-y={0.45}>
          <boxGeometry args={[0.9, 0.08, 0.9]} />
          <Gold />
        </mesh>
      </group>
    )
  }
  return (
    <group position-y={1.25}>
      {[-0.45, 0, 0.45].map((x, i) => (
        <mesh key={x} position={[x, (i + 1) * 0.2, 0]} castShadow>
          <boxGeometry args={[0.25, (i + 1) * 0.4, 0.28]} />
          <Neon color={COLORS[i]} intensity={1.8} />
        </mesh>
      ))}
    </group>
  )
}

function Kiosk({ item }) {
  const group = useRef()
  const [hovered, setHovered] = useState(false)
  const activeProject = useStore((s) => s.activeProject)
  const setActiveProject = useStore((s) => s.setActiveProject)
  const active = activeProject === item.index

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  useFrame((_, dt) => {
    const target = hovered || active ? 1.08 : 1
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, target, 8, dt))
  })

  return (
    <group
      ref={group}
      position={[item.x, terrainHeight(item.x, item.z), item.z]}
      onClick={(event) => {
        event.stopPropagation()
        setActiveProject(item.index)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh position-y={0.1} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 1, 0.2, 12]} />
        <Gold />
      </mesh>
      <mesh position-y={0.35} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.5, 8]} />
        <Lp color={C.purple} />
      </mesh>
      <ProjectIcon index={item.index} />
      <mesh position-y={2.4}>
        <boxGeometry args={[1.15, 0.42, 0.08]} />
        <Neon color={COLORS[item.index]} intensity={1.9} />
      </mesh>
      <Text
        position={[0, 2.4, 0.055]}
        fontSize={0.28}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        material-toneMapped={false}
      >
        {String(item.index + 1).padStart(2, '0')}
      </Text>
    </group>
  )
}

export default function ProjectKiosks() {
  return PROJECT_KIOSKS.map((item) => <Kiosk key={item.index} item={item} />)
}
