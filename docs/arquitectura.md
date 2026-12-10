# Arquitectura técnica

## Stack
- **Vite 6** (bundler) + **React 19**
- **Three.js** vía **React Three Fiber** y **@react-three/drei**
- Despliegue: GitHub Pages con GitHub Actions
- Efectos: `@react-three/postprocessing` (Bloom)
- Sprint 3: **Zustand** (estado global) y **Rapier** vía `@react-three/rapier` (físicas)
- Sprint 2: pipeline Blender → GLB con Draco ([pipeline-blender.md](pipeline-blender.md)), materiales PBR/matcap, iluminación y sombras adaptativas
- Sprint 4: panel de rendimiento, carga progresiva y spike WebGPU/TSL ([spike-webgpu-tsl.md](spike-webgpu-tsl.md))

## Árbol de componentes (Sprint 3-4)
```mermaid
flowchart TD
  main[main.jsx] --> App
  App --> Canvas[Canvas R3F]
  App --> LoadingScreen[LoadingScreen HTML]
  App --> Hud[Hud: vista, ayuda, aviso E, D-pad táctil]
  App --> PerfOverlay[Panel de rendimiento]
  Canvas --> Scene
  App --> LabelsOverlay[Etiquetas DOM]
  App --> ZonePanel[Panel de información]
  Store[(useStore Zustand + player.js)] -.-> App
  Store -.-> Scene
  Scene --> Sky[Cielo, sol y nubes]
  Scene --> Lights[Lighting: sol + hemisférica + Environment + sombras adaptativas]
  Scene --> PhysicsWorld[PhysicsWorld - chunk lazy con Rapier]
  PhysicsWorld --> WorldColliders[Suelo trimesh, borde, escenas, palmeras]
  PhysicsWorld --> Character[Character: cápsula + WASD + idle/walk]
  Character --> CharacterModel[CharacterModel provisional o character.glb]
  PhysicsWorld --> FollowCamera[Cámara 3ª persona con rayo anti-obstáculos]
  Scene --> OrbitControls[OrbitControls solo en vista general]
  Scene --> CameraRig[Enfoque de cámara por escena en vista general]
  Scene --> LabelProjector[Proyecta etiquetas 3D a 2D]
  Scene --> PerfProbe[FPS, draw calls, triángulos, memoria]
  Scene --> Bloom[EffectComposer + Bloom]
  Scene --> VideoScreen[Pantalla de video]
  Scene --> Island
  Island --> Terrain[Terreno low poly + textura de arena opcional]
  Island --> Water
  Island --> Decor
  Decor --> InteractiveProps
  Decor --> Palms[Palmeras con luces neón]
  Decor --> Butterflies
  Decor --> Stars
  InteractiveProps --> Vanity[Tocador]
  InteractiveProps --> VampireCabin[Cabaña vampírica]
  InteractiveProps --> Gym[Gimnasio]
  InteractiveProps --> DjStage[Tarima DJ + búho]
  InteractiveProps --> Beach[Playa]
```

## Flujo de carga
```mermaid
sequenceDiagram
  participant U as Usuario
  participant L as LoadingScreen
  participant P as PhysicsWorld (lazy)
  U->>L: Abre la URL
  L-->>U: Nombre, controles, progreso
  P-->>L: ReadySignal (Rapier cargado, personaje listo)
  L-->>U: Habilita "Entrar"
  U->>L: Clic en "Entrar"
  L-->>U: Se oculta; modo explorar con cámara detrás del personaje
```

## Estado y zonas (HT-04, HT-06)
- `store/useStore.js` (Zustand): `entered`, `mode` (`explore` | `overview`), `activeId`, `nearId`, `debug`. Todo lo que cambia en cada frame (posición, teclas) vive en `store/player.js` para no re-renderizar React.
- Cada punto de interés es una entrada de `ZONES` en `data/layout.js` (posición, escala, volúmenes sólidos) más su texto en `data/content.js`. `Interactive`, `Labels`, `WorldColliders` y la proximidad (`INTERACT_RADIUS`) leen esa misma lista, así que agregar una zona nueva no requiere duplicar lógica.

## Controles
| Acción | Entrada |
|---|---|
| Caminar / correr | WASD o flechas / Shift |
| Girar y acercar la cámara | Arrastrar / rueda |
| Abrir o cerrar la escena cercana | E (o clic en el objeto o su etiqueta) |
| Cambiar entre explorar y vista general | C |
| Panel de rendimiento | P o `?debug` en la URL (también dibuja los colisionadores) |
| Táctil | D-pad en pantalla |


## Decisiones
| Decisión | Motivo |
|---|---|
| Vite + R3F | Arranque rápido, componentes declarativos |
| `base: './'` en Vite | Rutas relativas válidas en cualquier hosting |
| Terreno procedural low poly, estilo playa (Sprint 1) | Isla provisional hasta tener el modelo de Blender (Sprint 2) |
| Etiquetas DOM proyectadas (no drei `Html`) | `Html` lanza errores de React 19 al desmontar su root |
| Contenido en `src/data/content.js` | Editar la información sin tocar componentes 3D |
| Sol bajo con sombras largas + `layout.js` | Terreno se aplana alrededor de cada escena; posiciones centralizadas |
| Neón con `emissive` + `toneMapped={false}` + Bloom | Brillo sin texturas ni luces extra |
| Shadow map `percentage` | `soft` (PCFSoft) fue removido de Three r18x |
| `materials.jsx` (Wood, Glass, Metal, Matcap) con texturas procedurales | PBR/matcap sin descargas; `Glass` usa clearcoat en vez de transmisión (barato en móvil) |
| `Lighting.jsx` usa `SUN_DIR` de `Sky.jsx` | El sol visible y la luz que proyecta sombras nunca se desalinean |
| Shadow map 1024 en táctil/pantalla pequeña, 2048 en escritorio | Rendimiento en móvil |
| `ModelAsset` con `import.meta.glob` | Si falta el `.glb` no se rompe el build; Draco local en `public/draco` |
| Personaje jugable con cápsula de Rapier y movimiento relativo a la cámara (Sprint 3) | Se retoma el movimiento que se había retirado en Sprint 2, ahora con físicas reales (HU-10, HU-11) |
| Colisionadores: malla del terreno + cajas por escena + borde invisible (`WALL_GROUPS`) | El borde detiene al personaje pero los rayos de la cámara lo ignoran |
| `PhysicsWorld` con `React.lazy` y `manualChunks` en Vite | La isla aparece sin esperar el WASM de Rapier; vendors cacheables por separado (HU-20) |
| Dos modos de cámara: `FollowCamera` (explorar) y `OrbitControls`+`CameraRig` (vista general) | Se conserva el recorrido guiado de Sprint 2 y se añade la exploración libre |
| Textura de arena detectada con `import.meta.glob` en `src/assets/textures` | Sin textura el build no falla y la isla conserva sus colores por vértice |
| Spike WebGPU/TSL en `webgpu.html`, fuera de la escena principal | `@react-three/postprocessing` (Bloom) solo funciona con WebGL; se valida aparte antes de integrarlo |