import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile, queryFields } from '../data'

const TYPE_SPEED = 55
const HOLD = 1400
const DELETE_SPEED = 30

export default function Hero() {
  const [fieldIndex, setFieldIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing') // typing | holding | deleting

  useEffect(() => {
    const target = queryFields[fieldIndex]
    let timer

    if (phase === 'typing') {
      if (text.length < target.length) {
        timer = setTimeout(() => setText(target.slice(0, text.length + 1)), TYPE_SPEED)
      } else {
        timer = setTimeout(() => setPhase('holding'), HOLD)
      }
    } else if (phase === 'holding') {
      timer = setTimeout(() => setPhase('deleting'), 200)
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timer = setTimeout(() => setText(text.slice(0, -1)), DELETE_SPEED)
      } else {
        setFieldIndex((i) => (i + 1) % queryFields.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timer)
  }, [text, phase, fieldIndex])

  return (
    <header className="hero">
      <div className="wrap">
        <motion.div
          className="query-line"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="kw">SELECT</span>
          <span className="query-field">{text}</span>
          <span className="cursor" />
          <span className="kw">FROM</span> resume <span className="kw">WHERE</span> name = 'pratiyush_verma';
        </motion.div>

        <motion.h1
          className="name"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {profile.name}
        </motion.h1>

        <motion.p
          className="role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {profile.role} — {profile.company}
        </motion.p>

        <motion.p
          className="tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="contact-row"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <a className="chip" data-hoverable href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="chip" data-hoverable href={profile.github} target="_blank" rel="noreferrer">github.com/pratiyush-alt</a>
          <a className="chip" data-hoverable href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/pratiyush-verma-alt</a>
          <span className="chip">{profile.phone}</span>
        </motion.div>
      </div>
    </header>
  )
}
