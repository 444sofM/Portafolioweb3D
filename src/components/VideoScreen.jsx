import { Suspense, useEffect, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useVideoTexture } from '@react-three/drei'
import * as THREE from 'three'
import { C, Gold, Lp, Neon } from './lowpoly.jsx'
import { SCREEN, facingCenter } from '../data/layout.js'
import { media } from '../data/content.js'
import { terrainHeight } from './Terrain.jsx'
import { useStore } from '../store/useStore.js'

const { x: X, z: Z } = SCREEN
const W = 3.2
const H = 1.8

function VideoMaterial({ src, playing }) {
  const texture = useVideoTexture(src, { start: false, muted: true, loop: true, crossOrigin: 'anonymous' })
  useEffect(() => {
    const video = texture.source.data
    if (playing) video.play().catch(() => {})
    else video.pause()
  }, [texture, playing])
  return <meshBasicMaterial map={texture} toneMapped={false} />
}

// Sin video configurado se dibuja una pantalla animada propia que también se pausa y reproduce.
function DemoMaterial({ playing }) {
  const language = useStore((s) => s.language)
  const { ctx, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 288
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return { ctx: canvas.getContext('2d'), texture: tex }
  }, [])

  useFrame(({ clock }) => {
    const t = playing ? clock.elapsedTime : 0
    const g = ctx.createLinearGradient(0, 0, 512, 288)
    g.addColorStop(0, '#3a1650')
    g.addColorStop(1, '#e0147f')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 512, 288)
    for (let i = 0; i < 24; i++) {
      const h = 30 + (Math.sin(t * 3 + i * 0.6) * 0.5 + 0.5) * 120
      ctx.fillStyle = i % 2 ? '#2ed3c6' : '#ffd166'
      ctx.fillRect(16 + i * 20, 270 - h, 14, h)
    }
    ctx.fillStyle = '#fff'
    ctx.font = '700 44px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(language === 'en' ? 'Portfolio 444' : media.title, 256, 100)
    if (!playing) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)'
      ctx.fillRect(0, 0, 512, 288)
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.moveTo(220, 100)
      ctx.lineTo(220, 190)
      ctx.lineTo(300, 145)
      ctx.fill()
    }
    texture.needsUpdate = true
  })

  return <meshBasicMaterial map={texture} toneMapped={false} />
}

// Pantalla multimedia (HU-18): clic para reproducir/pausar el video de `media.video` (content.js).
export default function VideoScreen() {
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  const demo = <DemoMaterial playing={playing} />

  return (
    <group position={[X, terrainHeight(X, Z), Z]} rotation-y={facingCenter(X, Z)}>
      {[-W / 2 - 0.1, W / 2 + 0.1].map((x) => (
        <mesh key={x} position={[x, 1.2, -0.05]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 2.4, 6]} />
          <Gold />
        </mesh>
      ))}
      <mesh position={[0, 2.2, -0.04]} castShadow>
        <boxGeometry args={[W + 0.3, H + 0.3, 0.08]} />
        <Lp color={C.purple} />
      </mesh>
      <mesh position={[0, 2.2, -0.02]}>
        <boxGeometry args={[W + 0.36, H + 0.36, 0.02]} />
        <Neon color={hovered ? C.gold : C.hotPink} intensity={hovered ? 2.4 : 1.6} />
      </mesh>
      <mesh
        position={[0, 2.2, 0.01]}
        onClick={(e) => {
          e.stopPropagation()
          setPlaying((p) => !p)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
      >
        <planeGeometry args={[W, H]} />
        {media.video ? (
          <Suspense fallback={demo}>
            <VideoMaterial src={media.video} playing={playing} />
          </Suspense>
        ) : (
          demo
        )}
      </mesh>
    </group>
  )
}
