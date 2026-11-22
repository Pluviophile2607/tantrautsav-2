import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="about" className="overflow-hidden bg-black bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)] px-6 pt-32 pb-10 text-center md:pt-44 md:pb-14">
      <motion.p className="mb-6 text-sm tracking-widest text-white/40 uppercase" initial={{ opacity: 0, y: 20 }} animate={visible ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6 }}>
        About Us
      </motion.p>
      <motion.h2 className="text-4xl leading-[1.1] tracking-tight md:text-6xl lg:text-7xl" initial={{ opacity: 0, y: 40 }} animate={visible ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay: 0.1 }}>
        Pioneering <em className="font-instrument text-white/60">ideas</em> for{' '}
        <br className="hidden md:block" />
        minds that <em className="font-instrument text-white/60">create, build, and inspire.</em>
      </motion.h2>
    </section>
  )
}