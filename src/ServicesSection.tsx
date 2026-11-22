import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { videos } from './videos'

const services = [
  { video: videos.research, tag: 'Strategy', title: 'Research & Insight', description: 'We dig deep into data, culture, and human behavior to surface the insights that drive meaningful, lasting change.' },
  { video: videos.design, tag: 'Craft', title: 'Design & Execution', description: 'From concept to launch, we obsess over every detail to deliver experiences that feel effortless and look extraordinary.' },
]

export default function ServicesSection() {
  return (
    <section id="features" className="overflow-hidden bg-black bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,transparent_60%)] px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <motion.div className="mb-8 flex items-center justify-between md:mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2 className="text-3xl tracking-tight md:text-5xl">What we do</h2>
          <span className="hidden text-sm text-white/40 md:block">Our services</span>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {services.map((service, index) => (
            <motion.article key={service.tag} className="liquid-glass group rounded-3xl" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.15 }}>
              <div className="relative aspect-video overflow-hidden bg-neutral-900">
                <video className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" src={service.video} muted autoPlay loop playsInline preload="auto" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs tracking-widest text-white/40 uppercase">{service.tag}</span>
                  <span className="liquid-glass rounded-full p-2" aria-hidden="true"><ArrowUpRight size={18} /></span>
                </div>
                <h3 className="mb-3 text-xl tracking-tight md:text-2xl">{service.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{service.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}