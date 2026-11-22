import { motion } from 'framer-motion'
import { videos } from './videos'

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="overflow-hidden bg-black px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <motion.h2 className="mb-16 text-5xl tracking-tight md:mb-24 md:text-7xl lg:text-8xl" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          Innovation <em className="font-instrument text-white/40">x</em> Vision
        </motion.h2>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <motion.div className="aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-900" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <video className="h-full w-full object-cover" src={videos.philosophy} muted autoPlay loop playsInline preload="auto" aria-hidden="true" />
          </motion.div>
          <motion.div className="space-y-8" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div>
              <h3 className="mb-4 text-xs tracking-widest text-white/40 uppercase">Choose your space</h3>
              <p className="text-base leading-relaxed text-white/70 md:text-lg">Every meaningful breakthrough begins at the intersection of disciplined strategy and remarkable creative vision. We operate at that crossroads, turning bold thinking into tangible outcomes that move people and reshape industries.</p>
            </div>
            <div className="h-px w-full bg-white/10" />
            <div>
              <h3 className="mb-4 text-xs tracking-widest text-white/40 uppercase">Shape the future</h3>
              <p className="text-base leading-relaxed text-white/70 md:text-lg">We believe that the best work emerges when curiosity meets conviction. Our process is designed to uncover hidden opportunities and translate them into experiences that resonate long after the first impression.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}