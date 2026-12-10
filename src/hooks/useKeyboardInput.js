import { useEffect } from 'react'
import { input } from '../store/player.js'
import { useStore } from '../store/useStore.js'

const MOVE_KEYS = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'back',
  ArrowDown: 'back',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  ShiftLeft: 'run',
  ShiftRight: 'run',
}

const resetInput = () => Object.keys(input).forEach((k) => (input[k] = false))

// Teclado global (HU-10): WASD/flechas mueven, Shift corre, E interactúa, C cambia de vista, P abre el panel de rendimiento.
export default function useKeyboardInput() {
  useEffect(() => {
    const onKeyDown = (e) => {
      const { entered, mode, nearId, activeId, setMode, setActive, toggleMode, toggleDebug } = useStore.getState()
      if (!entered || e.ctrlKey || e.metaKey || e.altKey) return

      const move = MOVE_KEYS[e.code]
      if (move) {
        e.preventDefault()
        input[move] = true
        if (move !== 'run' && mode !== 'explore') setMode('explore')
      } else if (e.code === 'KeyE' && !e.repeat) {
        if (activeId) setActive(null)
        else if (nearId) setActive(nearId)
      } else if (e.code === 'KeyC' && !e.repeat) {
        toggleMode()
      } else if (e.code === 'KeyP' && !e.repeat) {
        toggleDebug()
      }
    }
    const onKeyUp = (e) => {
      const move = MOVE_KEYS[e.code]
      if (move) input[move] = false
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', resetInput)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', resetInput)
      resetInput()
    }
  }, [])
}
