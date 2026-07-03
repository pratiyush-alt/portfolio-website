import { useEffect, useRef, useState } from 'react'
import { sections, projects } from '../data'

const entries = [
  ...sections.map((s) => ({ kind: 'section', label: s.label, id: s.id })),
  ...projects.map((p) => ({ kind: 'project', label: p.title, id: 'projects' })),
]

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const matches = entries.filter((e) =>
    e.label.toLowerCase().includes(query.toLowerCase())
  )

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    onClose()
  }

  return (
    <div className="palette-overlay" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <span className="palette-prompt">$</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="jump to section or project…"
          />
        </div>
        <div className="palette-results">
          {matches.length === 0 && <div className="palette-empty">no matches</div>}
          {matches.map((m, i) => (
            <button key={i} className="palette-item" onClick={() => jump(m.id)}>
              <span className="palette-kind">{m.kind}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
