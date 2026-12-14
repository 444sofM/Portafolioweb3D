import { create } from 'zustand'

const params = new URLSearchParams(window.location.search)
const isTouch = window.matchMedia('(pointer: coarse)').matches
const savedLanguage = localStorage.getItem('portfolio-language')
const initialLanguage = savedLanguage === 'en' ? 'en' : 'es'

// Estado global reactivo de la experiencia (HT-04).
// Lo que cambia en cada frame (posición del personaje, teclas) vive en player.js para no re-renderizar React.
export const useStore = create((set, get) => ({
  entered: false,
  sceneReady: false,
  // 'explore': personaje con cámara en tercera persona · 'overview': vista general orbital
  mode: 'overview',
  activeId: null,
  activeProject: null,
  nearId: null,
  debug: params.has('debug'),
  isTouch,
  language: initialLanguage,

  setEntered: () => set({ entered: true, mode: 'explore' }),
  setSceneReady: () => set({ sceneReady: true }),
  setMode: (mode) => set({ mode }),
  toggleMode: () => set((s) => ({ mode: s.mode === 'explore' ? 'overview' : 'explore' })),
  setActive: (activeId) => set({ activeId, activeProject: null }),
  setActiveProject: (activeProject) => set({ activeId: 'projects', activeProject }),
  closePanel: () => set({ activeId: null, activeProject: null }),
  setNear: (nearId) => {
    if (get().nearId !== nearId) set({ nearId })
  },
  toggleDebug: () => set((s) => ({ debug: !s.debug })),
  setLanguage: (language) => {
    if (language !== 'es' && language !== 'en') return
    localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language
    set({ language })
  },
}))

document.documentElement.lang = initialLanguage
