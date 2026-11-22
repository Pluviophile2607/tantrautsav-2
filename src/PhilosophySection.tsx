import { motion } from 'framer-motion'
import { Compass, Cpu, Flag, Users } from 'lucide-react'
import portal from './assets/portal.webp'

const highlights = [
  { icon: Cpu, title: 'Innovate', text: 'Turn ambitious ideas into meaningful technical solutions.' },
  { icon: Flag, title: 'Compete', text: 'Challenge talented participants from different colleges.' },
  { icon: Users, title: 'Collaborate', text: 'Build connections through teamwork and problem-solving.' },
  { icon: Compass, title: 'Explore', text: 'Experience seven unique challenges across technology, design, innovation, and gaming.' },
]

export default function PhilosophySection() {
  return (
    <section id="experience" tabIndex={-1} className="section-pad experience" aria-labelledby="experience-title">
      <motion.div className="shell experience-grid" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65 }}>
        <div className="experience-media"><img src={portal} alt="" loading="lazy" decoding="async" /></div>
        <div>
          <p className="eyebrow">The experience</p>
          <h2 id="experience-title">This is not just <em>another tech fest.</em></h2>
          <p className="experience-summary">TANTRAUTSAV 2026 brings together technology, competition, creativity, and immersive storytelling in one unforgettable intercollege experience.</p>
          <ul className="highlights">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title}><Icon size={20} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
