# Cierre técnico de los sprints

## Evidencia implementada

| Requisito | Evidencia |
|---|---|
| Objeto 3D importado | `src/assets/models/flamingo_balloon.obj` integrado en la escena mediante un GLB optimizado |
| GLB optimizado | `src/assets/models/flamingo_balloon.glb` reduce el asset de 282.880 a 190.244 bytes |
| UV wrapping | `flamingo-asset-report.json`: 2.492 coordenadas UV y cero triángulos UV degenerados |
| PBR | Mapa de color y rugosidad bakeados, material PBR y sombras |
| Baking | Luz direccional y variación vertical integradas en un mapa UV de 1024 px |
| Proyectos separados | Tres quioscos 3D independientes; cada uno abre su ficha correspondiente |
| Multimedia real | MP4 local reproducible/pausable dentro de una textura 3D |
| WebGPU/TSL | Spike independiente en `/webgpu.html` con fallback WebGL 2 |
| Wireframes | `docs/wireframes.svg` y descripción funcional en `wireframes.md` |
| CI/CD | `.github/workflows/deploy.yml` construye y publica GitHub Pages |

## Límite que depende del entorno

Blender no está instalado en el equipo donde se completó esta versión. El proyecto entrega la fuente OBJ, el GLB optimizado, el flujo de exportación y el script para Blender, pero no puede declarar que se generó un `.blend` auténtico. Para cerrar ese entregable específico debe abrirse el OBJ en Blender, revisar/modificar topología, guardar el `.blend` y ejecutar:

```bash
blender --background flamingo.blend --python scripts/blender_export.py -- flamingo_balloon
```

La topología fuente importa en 2.492 vértices y 4.504 triángulos. No es watertight, condición normal en este modelo y visible en el reporte; debe conservarse o corregirse deliberadamente según el resultado visual esperado.

## Validación final esperada

1. `npm run build`.
2. Entrada a la isla y clic sobre los tres quioscos numerados.
3. Clic sobre la pantalla multimedia para reproducir o pausar.
4. Tecla `P` para verificar FPS, draw calls, triángulos y memoria.
5. Abrir `/webgpu.html` para comprobar WebGPU o fallback WebGL 2.

## Medición realizada

Validación local en el navegador integrado: 56–60 FPS, 16.7–18 ms por frame, 34.469–38.897 triángulos, 569 geometrías, 32 texturas y DPR adaptativo en 1.00. El endpoint WebGPU reportó `Renderer: WebGPU`.
