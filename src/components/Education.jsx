import { motion } from 'framer-motion'
import { education, interests } from '../data'

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="section-head">
          <h2>Education &amp; Interests</h2>
          <span className="tag">2 rows</span>
        </div>
        <div className="split">
          <motion.div
            className="edu"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            <h3>{education.degree}</h3>
            <div className="meta">{education.school}</div>
            <div className="meta">{education.when}</div>
            <div className="cgpa">CGPA: {education.cgpa}</div>
          </motion.div>
          <motion.div
            className="interests"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="group">
              <div className="col">interests</div>
              <div className="vals-text">{interests.interests.join(', ')}</div>
            </div>
            <div className="group">
              <div className="col">hobbies</div>
              <div className="vals-text">{interests.hobbies.join(', ')}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
