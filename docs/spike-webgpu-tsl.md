# Spike WebGPU + TSL (HT-10 / HU-21)

Prueba de concepto aislada de la escena principal. Abre `/webgpu.html` (en desarrollo: `http://localhost:5173/webgpu.html`).

## Qué demuestra
- `WebGPURenderer` de `three/webgpu` montado en un `<Canvas>` de React Three Fiber (`gl={async ...}` + `await renderer.init()`).
- Dos materiales escritos con **TSL** (`three/tsl`): agua con olas (`positionNode`, `colorNode`) y una esfera neón con fresnel pulsante (`emissiveNode`).
- **Fallback a WebGL 2**: `WebGPURenderer` cae solo a WebGL 2 si el navegador no soporta WebGPU. Se puede forzar con `?webgl` para probarlo. La etiqueta de la página indica qué backend se está usando.

## Por qué no está integrado en la isla
La isla usa `@react-three/postprocessing` (Bloom), que solo funciona con el renderer WebGL. Migrarla implica reemplazar el Bloom por el post-procesado de TSL y portar los materiales; queda como trabajo futuro una vez validado el spike.

## Código
- [webgpu.html](../webgpu.html) y [src/spike/webgpu.jsx](../src/spike/webgpu.jsx)
- Se compila como una segunda entrada de Vite (ver `vite.config.js`), así no aumenta el peso de la página principal.
