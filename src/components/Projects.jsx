import { AnimatePresence } from 'framer-motion'
import { projects } from '../data'
import ProjectCard from './ProjectCard'

export default function Projects({ filter, onClearFilter }) {
  const visible = filter ? projects.filter((p) => p.tags.includes(filter)) : projects

  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head">
          <h2>Projects</h2>
          <span className="tag">{visible.length} of {projects.length} rows</span>
          {filter && (
            <button className="filter-pill" data-hoverable onClick={onClearFilter}>
              WHERE tag = '{filter}' ✕
            </button>
          )}
        </div>
        <div className="proj-grid">
          <AnimatePresence>
            {visible.map((p, i) => (
              <ProjectCard key={p.file} project={p} index={i} />
            ))}
          </AnimatePresence>
        </div>
        {visible.length === 0 && <div className="palette-empty">no rows match this filter</div>}
      </div>
    </section>
  )
}
