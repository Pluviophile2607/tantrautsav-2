import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { events } from './events'

type Direction = -1 | 1

const spring = { type: 'spring', stiffness: 310, damping: 31 } as const

export default function EventsSection() {
  const [{ index, direction }, setPosition] = useState<{ index: number; direction: Direction }>({ index: 0, direction: 1 })
  const reducedMotion = useReducedMotion()
  const { number, title, category, tagline, description, icon: Icon } = events[index]

  function step(direction: Direction) {
    setPosition(({ index }) => ({ index: (index + direction + events.length) % events.length, direction }))
  }

  return (
    <section id="events" tabIndex={-1} className="section-pad events" aria-labelledby="events-title">
      <div className="shell">
        <motion.div className="events-heading" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <p className="eyebrow">The competitions</p>
          <h2 id="events-title">Seven events. <em>One dimension.</em></h2>
        </motion.div>

        <div className="event-carousel" role="group" aria-roledescription="carousel" aria-label="Festival competitions" onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            step(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}>
          <div id="competition-stack" className="event-stack">
            <div className="event-back" aria-hidden="true" />
            <div className="event-back" aria-hidden="true" />
            <AnimatePresence initial={false} custom={direction}>
              <motion.article
                key={number}
                className="event-card"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${events.length}`}
                custom={direction}
                variants={{
                  enter: (direction: Direction) => ({ opacity: 0, x: reducedMotion ? 0 : direction * 64, rotate: reducedMotion ? 0 : direction * 7, scale: reducedMotion ? 1 : 0.94, zIndex: 1 }),
                  active: { opacity: 1, x: 0, rotate: 0, scale: 1, zIndex: 2 },
                  exit: (direction: Direction) => ({ opacity: 0, x: reducedMotion ? 0 : direction * -300, rotate: reducedMotion ? 0 : direction * -15, scale: reducedMotion ? 1 : 0.95, zIndex: 3, pointerEvents: 'none', transition: reducedMotion ? { duration: 0 } : { ...spring, opacity: { duration: 0.2 } } }),
                }}
                initial="enter"
                animate="active"
                exit="exit"
                transition={reducedMotion ? { duration: 0 } : spring}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.42}
                dragMomentum={false}
                dragTransition={reducedMotion ? { bounceStiffness: 900, bounceDamping: 70 } : { bounceStiffness: 400, bounceDamping: 32 }}
                whileDrag={reducedMotion ? undefined : { scale: 1.015 }}
                onDragEnd={(_, { offset, velocity }) => {
                  const projected = offset.x + velocity.x * 0.12
                  if (Math.abs(projected) > 75) step(projected < 0 ? 1 : -1)
                }}
              >
                <div className="event-top"><span className="event-icon"><Icon size={29} aria-hidden="true" /></span><span>EVENT {number}</span></div>
                <p className="event-category">{category}</p>
                <h3>{title}</h3>
                <p className="event-tagline">{tagline}</p>
                <p className="event-description">{description}</p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="event-controls">
            <button className="event-arrow liquid-glass" type="button" aria-label="Previous competition" aria-controls="competition-stack" onClick={() => step(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
            <span className="event-count" aria-hidden="true">{number} <span>/</span> {String(events.length).padStart(2, '0')}</span>
            <button className="event-arrow liquid-glass" type="button" aria-label="Next competition" aria-controls="competition-stack" onClick={() => step(1)}><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
          <p className="event-hint">Swipe or use the arrows to explore.</p>
          <p className="sr-only" role="status">{index + 1} of {events.length}: {title}, {category}</p>
        </div>
      </div>
    </section>
  )
}
