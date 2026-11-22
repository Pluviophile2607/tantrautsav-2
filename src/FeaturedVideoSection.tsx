import { motion } from 'framer-motion'
import portal from './assets/portal.webp'

export default function FeaturedVideoSection() {
  return (
    <section className="shell featured" aria-labelledby="gate-title">
      <motion.div className="featured-frame" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.7 }}>
        <img src={portal} alt="" loading="lazy" decoding="async" />
        <div className="featured-overlay">
          <div className="liquid-glass featured-caption">
            <h2 id="gate-title">The gate is open.</h2>
            <p>Beyond the ordinary lies a world of challenges. Seven missions await those brave enough to enter.</p>
          </div>
          <a className="button secondary liquid-glass" href="#events">Discover the Challenges</a>
        </div>
      </motion.div>
    </section>
  )
}
