import { motion } from 'framer-motion'
import { skills, projects } from '../data'

const allTags = new Set(projects.flatMap((p) => p.tags))

export default function Skills({ filter, onSetFilter }) {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head">
          <h2>Skills</h2>
          <span className="tag">schema</span>
          <span className="hint">click a value tied to a project to filter →</span>
        </div>
        <div className="schema">
          {skills.map((group, gi) => (
            <motion.div
              className="field"
              key={group.col}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: gi * 0.05 }}
            >
              <div className="col">{group.col}</div>
              <div className="vals">
                {group.vals.map((v) => {
                  const linked = allTags.has(v)
                  const active = filter === v
                  return (
                    <span
                      key={v}
                      className={[linked && 'linkable', active && 'is-active'].filter(Boolean).join(' ')}
                      data-hoverable={linked ? true : undefined}
                      onClick={() => linked && onSetFilter(active ? null : v)}
                    >
                      {v}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
