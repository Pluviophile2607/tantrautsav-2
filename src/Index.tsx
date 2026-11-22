import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, MotionConfig } from 'framer-motion'
import AboutSection from './AboutSection'
import FeaturedVideoSection from './FeaturedVideoSection'
import PhilosophySection from './PhilosophySection'
import EventsSection from './ServicesSection'
import heroPoster from './assets/portal.webp'
import heroVideo from './assets/gemini_generated_video_72e7a95b.mp4'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Experience', href: '#experience' },
]

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [playHeroVideo, setPlayHeroVideo] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPlayHeroVideo(!preference.matches)
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    const close = () => setMenuOpen(false)
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="shell nav liquid-glass" aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false)
            menuButton.current?.focus()
          }
        }}>
          <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}><span aria-hidden="true" />TANTRAUTSAV</a>
          <div id="site-navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
            {navigation.map(({ label, href }) => <a key={href} href={href} onClick={() => {
              setMenuOpen(false)
              if (menuOpen) document.getElementById(href.slice(1))?.focus({ preventScroll: true })
            }}>{label}</a>)}
          </div>
          <a className="button nav-cta" href="#events" onClick={() => setMenuOpen(false)}>Explore Events</a>
          <button ref={menuButton} type="button" className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="home" tabIndex={-1} className="hero" aria-labelledby="hero-title">
          <div className="portal-media hero-portal" aria-hidden="true">
            {playHeroVideo && (
              <video className="hero-video" src={heroVideo} poster={heroPoster} muted autoPlay loop playsInline preload="metadata" />
            )}
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="embers" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <motion.div className="shell hero-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65 }}>
            <p className="eyebrow hero-label">One-day intercollege technical festival</p>
            <h1 id="hero-title">TANTRAUTSAV <span>2026</span><strong>THE UPSIDE DOWN</strong></h1>
            <p className="hero-tagline">REALITY IS BREAKING. CAN YOU DEBUG IT?</p>
            <p className="hero-lead">Enter a dimension where technology defies reality.</p>
            <p className="hero-description">An intercollege technical festival bringing together the brightest minds to compete, create, innovate, and conquer the unknown.</p>
            <div className="actions">
              <a className="button primary" href="#events">Explore the Events</a>
              <a className="button secondary liquid-glass" href="#experience">Enter the Dimension</a>
            </div>
          </motion.div>
          <p className="hero-end">Seven Challenges. One Dimension. Infinite Possibilities.</p>
        </section>
        <AboutSection />
        <FeaturedVideoSection />
        <EventsSection />
        <PhilosophySection />
        <section className="closing" aria-labelledby="closing-title">
          <div className="shell">
            <p className="eyebrow">The portal awaits</p>
            <h2 id="closing-title">Are you ready to enter <em>the Upside Down?</em></h2>
            <p>Seven challenges. Countless possibilities. One opportunity to prove what you're capable of.</p>
            <a className="button primary" href="#events">Explore Competitions</a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell footer-inner">
          <div>
            <a className="wordmark" href="#home"><span aria-hidden="true" />TANTRAUTSAV 2026</a>
            <p className="eyebrow">The Upside Down</p>
            <p>Where Technology Meets the Unknown.</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
      </footer>
    </MotionConfig>
  )
}
