import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import modelUrl from '../assets/models/flamingo_balloon.glb?url'
import roughnessUrl from '../assets/textures/flamingo_baked_roughness.png?url'

const FLOAT_POSITION = [-18.5, 0.12, -9.5]
const MODEL_HEIGHT = 4.5

export default function FlamingoFloat() {
  const group = useRef()
  const source = useGLTF(modelUrl)
  const roughnessMap = useTexture(roughnessUrl)
  const { model, material, scale } = useMemo(() => {
    const clone = source.scene.clone(true)
    const box = new THREE.Box3().setFromObject(clone)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const scale = MODEL_HEIGHT / size.y
    let balloonMaterial
    clone.traverse((child) => {
      if (!child.isMesh) return
      child.castShadow = true
      child.receiveShadow = true
      const nextMaterial = child.material.clone()
      nextMaterial.color.set('#ffffff')
      nextMaterial.roughness = 0.72
      nextMaterial.metalness = 0.02
      nextMaterial.roughnessMap = roughnessMap
      nextMaterial.side = THREE.DoubleSide
      child.material = nextMaterial
      balloonMaterial ??= nextMaterial
    })
    clone.position.set(-center.x, -box.min.y, -center.z)

    return { model: clone, material: balloonMaterial, scale }
  }, [source, roughnessMap])

  useEffect(() => () => material.dispose(), [material])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.position.y = FLOAT_POSITION[1] + Math.sin(t * 1.25) * 0.08
    group.current.rotation.y = -0.8 + Math.sin(t * 0.35) * 0.08
    group.current.rotation.z = Math.sin(t * 0.9) * 0.025
  })

  return (
    <group ref={group} position={FLOAT_POSITION}>
      <group scale={scale}>
        <primitive object={model} />
      </group>
    </group>
  )
}

useGLTF.preload(modelUrl)
