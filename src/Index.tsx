import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Globe, Instagram, Twitter } from 'lucide-react'
import AboutSection from './AboutSection'
import FeaturedVideoSection from './FeaturedVideoSection'
import PhilosophySection from './PhilosophySection'
import ServicesSection from './ServicesSection'
import { videos } from './videos'

export default function Index() {
  const heroVideo = useRef<HTMLVideoElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const video = heroVideo.current
    if (!video) return
    let frame = 0
    let restart = 0
    let fadingOut = false
    let started = false
    let active = true

    function fade(target: number) {
      if (!video || !active) return
      cancelAnimationFrame(frame)
      const from = Number(video.style.opacity)
      const start = performance.now()
      function step(now: number) {
        if (!video) return
        const progress = Math.min((now - start) / 500, 1)
        video.style.opacity = String(from + (target - from) * progress)
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }

    function play() {
      if (started || !video) return
      started = true
      video.play().then(() => fade(1)).catch(() => { started = false })
    }

    function nearEnd() {
      if (!video || fadingOut || video.duration - video.currentTime > 0.55) return
      fadingOut = true
      fade(0)
    }

    function ended() {
      cancelAnimationFrame(frame)
      video!.style.opacity = '0'
      restart = window.setTimeout(() => {
        video!.currentTime = 0
        fadingOut = false
        started = false
        play()
      }, 100)
    }

    video.addEventListener('canplay', play)
    video.addEventListener('timeupdate', nearEnd)
    video.addEventListener('ended', ended)
    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) play()
    return () => {
      active = false
      cancelAnimationFrame(frame)
      clearTimeout(restart)
      video.removeEventListener('canplay', play)
      video.removeEventListener('timeupdate', nearEnd)
      video.removeEventListener('ended', ended)
    }
  }, [])

  function openPanel(title: string) {
    setPanel(title)
    dialog.current?.showModal()
  }

  return (
    <main className="bg-black">
      <section id="top" className="relative isolate flex min-h-screen flex-col overflow-hidden">
        <video ref={heroVideo} src={videos.hero} className="absolute inset-0 h-full w-full object-cover object-bottom" style={{ opacity: 0 }} muted autoPlay playsInline preload="auto" aria-hidden="true" />
        <header className="relative z-20 px-4 py-6 sm:px-6">
          <nav aria-label="Main navigation" className="liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-3 sm:px-6">
            <div className="flex items-center">
              <a href="#top" className="flex items-center gap-2 text-lg font-semibold"><Globe size={24} aria-hidden="true" /> Asme</a>
              <div className="ml-8 hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
                <a className="hover:text-white" href="#features">Features</a>
                <button className="hover:text-white" type="button" onClick={() => openPanel('Pricing')}>Pricing</button>
                <a className="hover:text-white" href="#about">About</a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium sm:gap-6">
              <a href="#newsletter" onClick={() => document.getElementById('email')?.focus()}>Sign Up</a>
              <button type="button" className="liquid-glass rounded-full px-5 py-2 hover:bg-white/5 sm:px-6" onClick={() => openPanel('Login')}>Login</button>
            </div>
          </nav>
        </header>
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center sm:-translate-y-[20%]">
          <h1 className="font-instrument text-[clamp(2.75rem,12vw,4.5rem)] leading-none tracking-tight whitespace-nowrap md:text-8xl lg:text-9xl">Know it <em>all</em></h1>
          <form id="newsletter" className="w-full max-w-xl" onSubmit={(event) => {
            event.preventDefault()
            const email = String(new FormData(event.currentTarget).get('email'))
            try {
              localStorage.setItem('asme-newsletter-email', email)
              setMessage('Email saved on this device.')
            } catch {
              setMessage('This browser could not save your email.')
            }
          }}>
            <div className="liquid-glass flex items-center gap-3 rounded-full py-2 pr-2 pl-6 focus-within:ring-1 focus-within:ring-white/60">
              <label className="sr-only" htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="Enter your email" className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/40 focus-visible:outline-none" />
              <button type="submit" aria-label="Save newsletter email" className="rounded-full bg-white p-3 text-black hover:bg-white/90"><ArrowRight size={20} /></button>
            </div>
            <p role="status" className={message ? 'mt-2 text-sm' : 'sr-only'}>{message}</p>
          </form>
          <p className="max-w-xl px-4 text-sm leading-relaxed">Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.</p>
          <a href="#philosophy" className="liquid-glass rounded-full px-8 py-3 text-sm font-medium transition-colors hover:bg-white/5">Manifesto</a>
        </div>
        <footer className="relative z-10 flex justify-center gap-4 pb-12">
          <button aria-label="Instagram" type="button" className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white" onClick={() => openPanel('Instagram')}><Instagram size={20} /></button>
          <button aria-label="Twitter" type="button" className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white" onClick={() => openPanel('Twitter')}><Twitter size={20} /></button>
          <a aria-label="About Asme" href="#about" className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"><Globe size={20} /></a>
        </footer>
      </section>
      <AboutSection />
      <FeaturedVideoSection />
      <PhilosophySection />
      <ServicesSection />
      <dialog ref={dialog} aria-labelledby="panel-title" className="liquid-glass fixed inset-0 m-auto w-[calc(100%-3rem)] max-w-sm rounded-3xl bg-neutral-950 p-8 text-white backdrop:bg-black/70">
        <h2 id="panel-title" className="mb-3 font-instrument text-4xl">{panel}</h2>
        <p className="text-sm leading-relaxed text-white/70">{panel === 'Pricing' ? 'Pricing details are currently unavailable.' : panel === 'Login' ? 'Account access is currently unavailable.' : 'A profile link is currently unavailable.'}</p>
        <form method="dialog" className="mt-6">
          <button className="liquid-glass rounded-full px-6 py-2 text-sm hover:bg-white/5">Close</button>
        </form>
      </dialog>
    </main>
  )
}
