import * as THREE from 'three'

export const SPAWN = [0, 6]

// Estado mutable del personaje, leído cada frame por la cámara, la proximidad y las animaciones.
export const player = {
  position: new THREE.Vector3(SPAWN[0], 1, SPAWN[1]),
  moving: false,
  running: false,
  body: null,
}

// Teclas/botones táctiles pulsados.
export const input = { forward: false, back: false, left: false, right: false, run: false }
