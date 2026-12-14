import { input } from '../store/player.js'
import { useStore } from '../store/useStore.js'
import { localizedZones } from '../data/content.js'
import { ui } from '../data/i18n.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import './Hud.css'

const DPAD = [
  { key: 'forward', label: '▲', cls: 'dpad__up', aria: 'forward' },
  { key: 'left', label: '◀', cls: 'dpad__left', aria: 'left' },
  { key: 'right', label: '▶', cls: 'dpad__right', aria: 'right' },
  { key: 'back', label: '▼', cls: 'dpad__down', aria: 'backward' },
]

function DPad() {
  const release = (key) => () => (input[key] = false)
  const language = useStore((s) => s.language)
  const t = ui[language]
  return (
    <div className="dpad" aria-label={t.dpadLabel}>
      <span className="dpad__caption" aria-hidden="true">{t.dpad}</span>
      {DPAD.map(({ key, label, cls, aria }) => (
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
          aria-label={t[aria] || aria}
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
  const language = useStore((s) => s.language)
  const zones = localizedZones[language]
  const t = ui[language]

  if (!entered) return null
  const exploring = mode === 'explore'

  return (
    <div className="hud">
      <button type="button" className="hud__view" onClick={toggleMode}>
        {exploring ? t.overview : t.explore} <kbd>C</kbd>
      </button>
      <div className="hud__language"><LanguageSwitch compact /></div>

      {exploring && (
        <section className="hud__help" aria-label={t.controlsLabel}>
          <div className="hud__help-title">{t.exploreTitle}</div>
          <div className="hud__controls">
            <div className="hud__control">
              <span className="hud__control-icon" aria-hidden="true">🚶</span>
              <span><strong>{t.move}</strong>{isTouch ? t.useArrows : <><kbd>WASD</kbd> {t.or} <kbd>↑↓←→</kbd></>}</span>
            </div>
            {!isTouch && (
              <div className="hud__control">
                <span className="hud__control-icon" aria-hidden="true">⚡</span>
                <span><strong>{t.run}</strong>{t.holdShift}</span>
              </div>
            )}
            <div className="hud__control">
              <span className="hud__control-icon" aria-hidden="true">👀</span>
              <span><strong>{t.look}</strong>{isTouch ? t.touchLook : t.mouseLook}</span>
            </div>
            <div className="hud__control">
              <span className="hud__control-icon" aria-hidden="true">✨</span>
              <span><strong>{t.viewProject}</strong>{isTouch ? t.touchProject : t.keyProject}</span>
            </div>
          </div>
        </section>
      )}

      {!exploring && (
        <section className="hud__help hud__help--overview" aria-label={t.overviewControls}>
          <div className="hud__control"><span>🗺️ <strong>{t.rotateIsland}</strong></span><span>{isTouch ? t.touchLook : t.mouseLook}</span></div>
          <div className="hud__control"><span>🔍 <strong>{t.zoom}</strong></span><span>{isTouch ? t.pinch : t.wheel}</span></div>
          <div className="hud__control"><span>🚶 <strong>{t.startExplore}</strong></span><span>{t.chooseExplore}</span></div>
        </section>
      )}

      {exploring && nearId && !activeId && (
        <button type="button" className="hud__hint" onClick={() => setActive(nearId)}>
          <span>{zones[nearId].icon} {zones[nearId].label}</span>
          <small>{isTouch ? t.touchOpen : t.keyOpen}</small>
        </button>
      )}

      {exploring && isTouch && <DPad />}
    </div>
  )
}
