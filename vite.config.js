import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Rutas relativas: funciona en GitHub Pages (subruta), Vercel y Netlify
  base: './',
  build: {
    rollupOptions: {
      // Página independiente del spike WebGPU/TSL (HT-10): /webgpu.html
      input: { main: 'index.html', webgpu: 'webgpu.html' },
      output: {
        // Librerías pesadas en archivos aparte: se descargan en paralelo y se cachean entre despliegues
        manualChunks(id) {
          if (id.includes('@dimforge') || id.includes('@react-three/rapier')) return 'physics'
          if (/node_modules\/three\/build\/three\.(module|core)\.js/.test(id)) return 'three'
          if (id.includes('@react-three') || id.includes('postprocessing')) return 'r3f'
        },
      },
    },
  },
})