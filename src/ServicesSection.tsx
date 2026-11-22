import { motion } from 'framer-motion'
import { events } from './events'

export default function EventsSection() {
  return (
    <section id="events" tabIndex={-1} className="section-pad events" aria-labelledby="events-title">
      <div className="shell">
        <motion.div className="events-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <p className="eyebrow">The competitions</p>
          <h2 id="events-title">Seven events. <em>One dimension.</em></h2>
        </motion.div>
        <div className="event-grid">
          {events.map(({ number, title, category, tagline, description, icon: Icon }, index) => (
            <motion.article key={number} className="event-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}>
              <div className="event-top"><span className="event-icon"><Icon size={25} aria-hidden="true" /></span><span>EVENT {number}</span></div>
              <p className="event-category">{category}</p>
              <h3>{title}</h3>
              <p className="event-tagline">{tagline}</p>
              <p className="event-description">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
