import { motion } from 'framer-motion'
import { videos } from './videos'

export default function FeaturedVideoSection() {
  return (
    <section aria-label="Our approach" className="overflow-hidden bg-black px-6 pt-6 pb-20 md:pt-10 md:pb-32">
      <motion.div className="relative isolate mx-auto aspect-video min-h-80 max-w-6xl overflow-hidden rounded-3xl bg-neutral-900" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
        <video className="absolute inset-0 h-full w-full object-cover" src={videos.featured} muted autoPlay loop playsInline preload="auto" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-4 sm:p-6 md:flex-row md:items-end md:justify-between md:p-10">
          <div className="liquid-glass max-w-md rounded-2xl p-5 md:p-8">
            <h2 className="mb-3 text-xs tracking-widest text-white/50 uppercase">Our Approach</h2>
            <p className="text-sm leading-relaxed md:text-base">We believe in the power of curiosity-driven exploration. Every project starts with a question, and every answer opens a new door to innovation.</p>
          </div>
          <motion.a href="#philosophy" className="liquid-glass rounded-full px-8 py-3 text-sm font-medium hover:bg-white/5" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Explore more</motion.a>
        </div>
      </motion.div>
    </section>
  )
}