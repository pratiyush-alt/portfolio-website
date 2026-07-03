import { sections } from '../data'

export default function Nav({ active, onOpenPalette }) {
  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <span className="topbar-brand">
          <span className="dot">●</span> pratiyush_verma.session
        </span>
        <nav>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={active === s.id ? 'is-active' : ''}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <button className="palette-trigger" data-hoverable onClick={onOpenPalette}>
          search <kbd>/</kbd>
        </button>
      </div>
    </div>
  )
}
