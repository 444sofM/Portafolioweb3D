import { Suspense, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { ZONES, ZONE_FLAT_RADIUS } from '../data/layout.js'

export const ISLAND_RADIUS = 18
const PLANE_SIZE = 56
const SEABED_MIN = -0.55

const DRY_SAND = new THREE.Color('#fff1e2')
const MID_SAND = new THREE.Color('#ffdcc6')
const WET_SAND = new THREE.Color('#f0b0b8')
const SHALLOW = new THREE.Color('#86f2e2')
const DEEP = new THREE.Color('#1fb9c9')

const smoothstep = (a, b, x) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

function rawHeight(x, z) {
  const r = Math.hypot(x, z) / ISLAND_RADIUS
  const dunes = Math.sin(x * 0.45) * Math.cos(z * 0.4) * 0.05
  return Math.max((1 - r * r) * 0.95 - 0.25 + dunes, SEABED_MIN)
}

// Playa amplia con una duna suave; se aplana alrededor de cada escena temática.
export function terrainHeight(x, z) {
  let h = rawHeight(x, z)
  for (const zone of ZONES) {
    const w = 1 - smoothstep(ZONE_FLAT_RADIUS, ZONE_FLAT_RADIUS + 3, Math.hypot(x - zone.x, z - zone.z))
    if (w > 0) h = THREE.MathUtils.lerp(h, rawHeight(zone.x, zone.z), w)
  }
  return h
}

function colorForHeight(h) {
  if (h > 0.4) return DRY_SAND
  if (h > 0.12) return DRY_SAND.clone().lerp(MID_SAND, 1 - (h - 0.12) / 0.28)
  if (h > -0.02) return MID_SAND.clone().lerp(WET_SAND, 1 - (h + 0.02) / 0.14)
  const t = THREE.MathUtils.clamp(-h / -SEABED_MIN, 0, 1)
  return SHALLOW.clone().lerp(DEEP, t)
}

const SEGMENTS = 70

function createPlane() {
  const plane = new THREE.PlaneGeometry(PLANE_SIZE, PLANE_SIZE, SEGMENTS, SEGMENTS)
  plane.rotateX(-Math.PI / 2)
  return plane
}

// Malla de colisión (HT-05): la misma cuadrícula del terreno visible, con índices, para el motor de físicas.
export function buildCollisionMesh() {
  const plane = createPlane()
  const pos = plane.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, terrainHeight(pos.getX(i), pos.getZ(i)))
  return { vertices: new Float32Array(pos.array), indices: new Uint32Array(plane.index.array) }
}

// ---- Textura de arena -------------------------------------------------------------------
// Guarda tus imágenes en src/assets/textures/ con "sand" o "arena" en el nombre, por ejemplo:
//   sand.jpg (color) · sand_normal.jpg · sand_roughness.jpg · sand_ao.jpg
// Se detectan solas por el nombre (diff/color/albedo, normal/nor, rough, ao). Si no hay ninguna,
// la isla conserva los colores por vértice de siempre.
const TILE_SIZE = 4 // unidades de mundo que cubre una repetición de la textura
const TEXTURE_BRIGHTNESS = 1.35 // compensa que la textura se multiplica por los colores pastel del terreno

const TEXTURE_FILES = import.meta.glob('../assets/textures/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const SAND_FILES = Object.entries(TEXTURE_FILES)
  .map(([path, url]) => ({ name: path.split('/').pop().toLowerCase(), url }))
  .filter(({ name }) => /sand|arena/.test(name))

function sandTextureUrls() {
  const find = (re) => SAND_FILES.find(({ name }) => re.test(name))?.url
  const normalMap = find(/normal|nor_|_nor|nrm/)
  const roughnessMap = find(/rough/)
  const aoMap = find(/(^|[^a-z])ao([^a-z]|$)|occlusion/)
  const map =
    find(/diff|colou?r|albedo|base/) ??
    SAND_FILES.find(({ url }) => url !== normalMap && url !== roughnessMap && url !== aoMap)?.url
  return Object.fromEntries(Object.entries({ map, normalMap, roughnessMap, aoMap }).filter(([, url]) => url))
}

const SAND_URLS = sandTextureUrls()
export const hasSandTexture = 'map' in SAND_URLS

function SandMaterial() {
  const textures = useTexture(SAND_URLS)
  const { gl } = useThree()
  useMemo(() => {
    const repeat = PLANE_SIZE / TILE_SIZE
    for (const [key, tex] of Object.entries(textures)) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(repeat, repeat)
      tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
      if (key === 'map') tex.colorSpace = THREE.SRGBColorSpace
      tex.needsUpdate = true
    }
  }, [textures, gl])

  return (
    <meshStandardMaterial
      vertexColors
      flatShading
      roughness={1}
      color={new THREE.Color(TEXTURE_BRIGHTNESS, TEXTURE_BRIGHTNESS, TEXTURE_BRIGHTNESS)}
      {...textures}
    />
  )
}

export default function Terrain() {
  const geometry = useMemo(() => {
    // Sin índices: cada triángulo tiene su propio color y se ve facetado (low poly)
    const flat = createPlane().toNonIndexed()
    const pos = flat.attributes.position
    const colors = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i += 3) {
      let avg = 0
      for (let k = 0; k < 3; k++) {
        const h = terrainHeight(pos.getX(i + k), pos.getZ(i + k))
        pos.setY(i + k, h)
        avg += h / 3
      }
      const c = colorForHeight(avg)
      for (let k = 0; k < 3; k++) colors.set([c.r, c.g, c.b], (i + k) * 3)
    }
    flat.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    flat.computeVertexNormals()
    return flat
  }, [])

  const plain = <meshStandardMaterial vertexColors flatShading roughness={1} />

  return (
    <mesh geometry={geometry} receiveShadow>
      {hasSandTexture ? <Suspense fallback={plain}><SandMaterial /></Suspense> : plain}
    </mesh>
  )
}