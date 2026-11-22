import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="section-pad about" aria-labelledby="about-title">
      <motion.div className="shell" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65 }}>
        <p className="eyebrow">The story begins</p>
        <h2 id="about-title">Welcome to <em>the Other Side.</em></h2>
        <div className="about-copy">
          <p>Something extraordinary is happening at TANTRAUTSAV 2026. A gateway to another dimension has opened, and the rules of reality are changing.</p>
          <p>Enter a world where technology meets imagination. From artificial intelligence and coding challenges to competitive gaming, design, and groundbreaking ideas, every event is a new mission waiting to be conquered.</p>
          <p>Gather your team, challenge your limits, and prepare to explore The Upside Down.</p>
        </div>
      </motion.div>
    </section>
  )
}
