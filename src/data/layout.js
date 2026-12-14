// Puntos de interés de la isla (HT-06). Cada id coincide con una clave de content.js.
// labelY es la altura (en unidades de mundo) donde flota la etiqueta.
// solids son los volúmenes sólidos de la escena para las físicas, en su marco local y sin escalar:
// [desplazamiento x, desplazamiento z, medio ancho x, medio ancho z, medio alto].
export const ZONES = [
  {
    id: 'contact', x: 7, z: 7.3, scale: 1.15, labelY: 4.6,
    solids: [[-1.7, -1.2, 0.25, 0.25, 1.8], [0.1, 1.5, 0.7, 1.5, 0.3], [2.5, -0.4, 0.9, 0.9, 1.4]],
  },
  {
    id: 'about', x: -9.5, z: 4.5, scale: 1.2, labelY: 5.6,
    solids: [[0, -0.1, 2.2, 1.0, 1.6], [0, 2.1, 0.6, 0.6, 0.5]],
  },
  {
    id: 'skills', x: 10, z: -3, scale: 1.2, labelY: 4.9,
    solids: [[0, -2.1, 2.4, 0.4, 1.2], [2.6, 0.2, 0.7, 0.6, 0.55]],
  },
  {
    id: 'experience', x: -7.5, z: -6.8, scale: 1.2, labelY: 5,
    solids: [[0, 0, 2.0, 1.6, 1.2]],
  },
  {
    id: 'projects', x: 2, z: -10.5, scale: 1.1, labelY: 4.8,
    solids: [[0, -0.2, 1.5, 0.65, 0.55], [-2.7, -0.6, 0.65, 0.55, 1.2], [2.7, -0.6, 0.65, 0.55, 1.2]],
  },
]

// A esta distancia del centro de una escena aparece el aviso "Presiona E".
export const INTERACT_RADIUS = 5

export const PROJECT_KIOSKS = [
  { index: 0, x: -0.8, z: -6.7 },
  { index: 1, x: 2, z: -6.15 },
  { index: 2, x: 4.8, z: -6.7 },
]

// Pantalla de video (HU-18). Su frente mira al centro de la isla.
export const SCREEN = { x: -12.5, z: 1.2 }

// Radio plano alrededor de cada escena, para que apoyen bien sobre la arena.
export const ZONE_FLAT_RADIUS = 5.4

// Gira cada escena para que su frente (+z) mire al centro de la isla.
export const facingCenter = (x, z) => Math.atan2(-x, -z)