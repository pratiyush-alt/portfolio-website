import { useState } from 'react'
import { motion } from 'framer-motion'
import { experience } from '../data'

function Row({ item, index }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <motion.div
      className="row"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="when">
        {item.when}
        {item.current && <div className="state">current</div>}
      </div>
      <div>
        <button
          className="row-toggle"
          data-hoverable
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          <span className="chevron">{open ? '▾' : '▸'}</span>
          <h3>{item.role}</h3>
        </button>
        <div className="org">{item.org} · {item.place}</div>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            {item.bullets.map(([label, text], i) => (
              <li key={i}><b>{label}</b> — {text}</li>
            ))}
          </motion.ul>
        )}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="section-head">
          <h2>Experience</h2>
          <span className="tag">{experience.length} rows</span>
        </div>
        {experience.map((item, i) => (
          <Row key={item.role} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
