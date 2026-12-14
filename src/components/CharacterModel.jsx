import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { C } from './lowpoly.jsx'
import { player } from '../store/player.js'

const SKIN = '#a14b15'
const HAIR = '#060507'

function GlamMaterial({ color, roughness = 0.62, metalness = 0 }) {
  const rimUniform = useMemo(() => ({ value: 0 }), [])
  const material = useMemo(() => {
    const shaderMaterial = new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      flatShading: true,
    })

    shaderMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uCharacterTime = rimUniform
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uCharacterTime;`,
        )
        .replace(
          '#include <opaque_fragment>',
          `float facing = abs(dot(normalize(normal), normalize(vViewPosition)));
          float rim = pow(1.0 - clamp(facing, 0.0, 1.0), 2.4);
          float shimmer = 0.68 + sin(uCharacterTime * 2.2 + vViewPosition.y * 1.8) * 0.32;
          vec3 rimColor = mix(vec3(0.18, 0.83, 0.78), vec3(1.0, 0.24, 0.60), shimmer);
          outgoingLight += rimColor * rim * (0.24 + shimmer * 0.3);
          #include <opaque_fragment>`,
        )
    }
    shaderMaterial.customProgramCacheKey = () => 'glam-character-rim-v1'
    return shaderMaterial
  }, [color, roughness, metalness, rimUniform])

  useFrame(({ clock }) => {
    rimUniform.value = clock.elapsedTime
  })

  useEffect(() => () => material.dispose(), [material])

  return <primitive object={material} attach="material" />
}

// Personaje low poly provisional con animaciones "idle" y "caminar" procedurales.
// Se usa mientras no exista src/assets/models/character.glb (HU-06); su frente es +z y mide ~1.5 de alto.
export default function CharacterModel() {
  const body = useRef()
  const legL = useRef()
  const legR = useRef()
  const armL = useRef()
  const armR = useRef()
  const phase = useRef(0)

  useFrame((_, dt) => {
    const moving = player.moving
    phase.current += dt * (moving ? (player.running ? 13 : 9) : 2)
    const swing = moving ? Math.sin(phase.current) * (player.running ? 0.95 : 0.7) : 0
    legL.current.rotation.x = swing
    legR.current.rotation.x = -swing
    armL.current.rotation.x = -swing * 0.8
    armR.current.rotation.x = swing * 0.8
    const breathe = moving ? Math.abs(Math.sin(phase.current)) * 0.06 : Math.sin(phase.current) * 0.012
    body.current.position.y = breathe
  })

  return (
    <group ref={body}>
      {[[legL, -0.1], [legR, 0.1]].map(([ref, x]) => (
        <group key={x} ref={ref} position={[x, 0.68, 0]}>
          <mesh position-y={-0.3} castShadow>
            <boxGeometry args={[0.15, 0.62, 0.17]} />
            <GlamMaterial color={SKIN} />
          </mesh>
          <mesh position={[0, -0.64, 0.04]} castShadow>
            <boxGeometry args={[0.18, 0.1, 0.28]} />
            <GlamMaterial color={C.white} roughness={0.4} />
          </mesh>
        </group>
      ))}

      <mesh position-y={0.72} castShadow>
        <cylinderGeometry args={[0.2, 0.3, 0.3, 8]} />
        <GlamMaterial color={C.hotPink} />
      </mesh>
      <mesh position-y={1.0} castShadow>
        <boxGeometry args={[0.42, 0.42, 0.26]} />
        <GlamMaterial color={C.turq} roughness={0.48} />
      </mesh>

      {[[armL, -0.29], [armR, 0.29]].map(([ref, x]) => (
        <group key={x} ref={ref} position={[x, 1.17, 0]}>
          <mesh position-y={-0.24} castShadow>
            <boxGeometry args={[0.11, 0.5, 0.12]} />
            <GlamMaterial color={SKIN} />
          </mesh>
        </group>
      ))}

      <group position-y={1.42}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.23, 1]} />
          <GlamMaterial color={SKIN} />
        </mesh>
        <mesh position={[0, 0.04, -0.05]} scale={[1.08, 1.02, 1.05]} castShadow>
          <icosahedronGeometry args={[0.23, 1]} />
          <GlamMaterial color={HAIR} roughness={0.32} metalness={0.08} />
        </mesh>
        <mesh position={[0, -0.02, 0.17]} scale={[1, 0.8, 0.8]}>
          <icosahedronGeometry args={[0.2, 1]} />
          <GlamMaterial color={SKIN} />
        </mesh>
        <mesh position={[0, -0.3, -0.22]} rotation-x={0.3} castShadow>
          <coneGeometry args={[0.13, 0.5, 6]} />
          <GlamMaterial color={HAIR} roughness={0.32} metalness={0.08} />
        </mesh>
        {[-0.08, 0.08].map((x) => (
          <mesh key={x} position={[x, 0, 0.215]}>
            <boxGeometry args={[0.06, 0.04, 0.02]} />
            <meshBasicMaterial color={C.black} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
