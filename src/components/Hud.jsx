import { input } from '../store/player.js'
import { useStore } from '../store/useStore.js'
import { zones } from '../data/content.js'
import './Hud.css'

const DPAD = [
  { key: 'forward', label: '▲', cls: 'dpad__up' },
  { key: 'left', label: '◀', cls: 'dpad__left' },
  { key: 'right', label: '▶', cls: 'dpad__right' },
  { key: 'back', label: '▼', cls: 'dpad__down' },
]

function DPad() {
  const release = (key) => () => (input[key] = false)
  return (
    <div className="dpad" aria-label="Controles táctiles">
      {DPAD.map(({ key, label, cls }) => (
        <button
          key={key}
          type="button"
          className={`dpad__btn ${cls}`}
          onPointerDown={(e) => {
            e.preventDefault()
            input[key] = true
          }}
          onPointerUp={release(key)}
          onPointerLeave={release(key)}
          onPointerCancel={release(key)}
          aria-label={key}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

// Interfaz sobre el canvas: cambio de vista, ayuda de controles y aviso de interacción (HU-10, HU-12, HU-13).
export default function Hud() {
  const entered = useStore((s) => s.entered)
  const mode = useStore((s) => s.mode)
  const nearId = useStore((s) => s.nearId)
  const activeId = useStore((s) => s.activeId)
  const isTouch = useStore((s) => s.isTouch)
  const toggleMode = useStore((s) => s.toggleMode)
  const setActive = useStore((s) => s.setActive)

  if (!entered) return null
  const exploring = mode === 'explore'

  return (
    <div className="hud">
      <button type="button" className="hud__view" onClick={toggleMode}>
        {exploring ? '🗺️ Vista general' : '🚶 Explorar'} <kbd>C</kbd>
      </button>

      {exploring && !isTouch && (
        <p className="hud__help">
          <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverte · <kbd>Shift</kbd> correr · arrastra para girar la cámara · <kbd>E</kbd> interactuar
        </p>
      )}

      {exploring && nearId && !activeId && (
        <button type="button" className="hud__hint" onClick={() => setActive(nearId)}>
          {zones[nearId].icon} {zones[nearId].label} · {isTouch ? 'Toca para ver' : <>Presiona <kbd>E</kbd></>}
        </button>
      )}

      {exploring && isTouch && <DPad />}
    </div>
  )
}
