import { useEffect, useRef } from 'react'
import { localizedZones } from '../data/content.js'
import { ui } from '../data/i18n.jsx'
import { useStore } from '../store/useStore.js'
import LanguageSwitch from './LanguageSwitch.jsx'
import './ZonePanel.css'

function Links({ links }) {
  return (
    <ul className="panel__links">
      {links.map((l) => (
        <li key={l.url}>
          <a
            href={l.url}
            target={l.url.startsWith('http') ? '_blank' : undefined}
            rel={l.url.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function ZonePanel({ zoneId, onClose }) {
  const closeRef = useRef(null)
  const language = useStore((s) => s.language)
  const activeProject = useStore((s) => s.activeProject)
  const zones = localizedZones[language]
  const t = ui[language]
  const zone = zoneId ? zones[zoneId] : null

  useEffect(() => {
    if (!zone) return undefined
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zone, onClose])

  if (!zone) return null

  return (
    <aside className="panel" role="dialog" aria-labelledby="panel-title">
      <div className="panel__language"><LanguageSwitch compact /></div>
      <button ref={closeRef} type="button" className="panel__close" onClick={onClose} aria-label={t.close}>
        ×
      </button>
      <h2 id="panel-title">{zone.title}</h2>
      {zone.subtitle && <p className="panel__subtitle">{zone.subtitle}</p>}

      {zone.paragraphs?.map((p) => <p key={p}>{p}</p>)}

      {zone.chips && (
        <ul className="panel__chips">
          {zone.chips.map((c) => <li key={c}>{c}</li>)}
        </ul>
      )}

      {zone.timeline?.map((t) => (
        <div className="panel__card" key={t.period + t.role}>
          <span className="panel__period">{t.period}</span>
          <h3>{t.role}</h3>
          <p className="panel__place">{t.place}</p>
          <p>{t.text}</p>
        </div>
      ))}

      {zone.groups?.map((g) => (
        <div key={g.name}>
          <h3>{g.name}</h3>
          <ul className="panel__chips">
            {g.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      ))}

      {zone.projects
        ?.filter((_, index) => activeProject === null || activeProject === index)
        .map((p) => (
        <div className="panel__card" key={p.name}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <ul className="panel__chips">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {p.url && (
            <a className="panel__cta" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.cta || t.project}
            </a>
          )}
        </div>
      ))}

      {zone.links && <Links links={zone.links} />}
    </aside>
  )
}