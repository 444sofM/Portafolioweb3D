import { ui } from '../data/i18n.jsx'
import { useStore } from '../store/useStore.js'
import './LanguageSwitch.css'

export default function LanguageSwitch({ compact = false }) {
  const language = useStore((s) => s.language)
  const setLanguage = useStore((s) => s.setLanguage)
  const t = ui[language]

  return (
    <div
      className={`language-switch ${compact ? 'language-switch--compact' : ''}`}
      aria-label={t.language}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className={language === 'es' ? 'is-active' : ''}
        onClick={() => setLanguage('es')}
        aria-pressed={language === 'es'}
        aria-label={`${t.language}: Español`}
      >
        ES
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={language === 'en' ? 'is-active' : ''}
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        aria-label={`${t.language}: English`}
      >
        EN
      </button>
    </div>
  )
}
