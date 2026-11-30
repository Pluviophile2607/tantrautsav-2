import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import GradientASCII from './components/GradientASCII';
import './style.css';

const festivalColors = ['#577629', '#f6f8ff', '#7ba836', '#84cc16'];
const navigation = [
  { href: '#events', label: 'Events' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen && menuButton.current?.offsetWidth) {
        setMenuOpen(false);
        menuButton.current.focus();
      }
    }}>
      <div className="shell nav">
        <a className="brand nav-brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="nav-mark" aria-hidden="true">{'\u2733'}</span>
          <span>TANTRAUTSAV<span className="period">.</span></span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          ref={menuButton}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu <span className="nav-toggle-icon" aria-hidden="true" />
        </button>
        <nav className="nav-panel" id="main-navigation" aria-label="Main navigation" data-open={menuOpen}>
          <div className="nav-links">
            {navigation.map(({ href, label }) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
          <a className="pill small nav-cta" href="#events" onClick={() => setMenuOpen(false)}>
            Explore the fest
          </a>
        </nav>
      </div>
    </header>
  );
}

function App() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void video.current?.play().catch(() => {});
    }
  }, []);

  function toggleTeaser() {
    const teaser = video.current;
    if (!teaser) return;
    if (teaser.paused) void teaser.play().catch(() => {});
    else teaser.pause();
  }

  return (
    <>
      <Header />
      <main>
        <section className="hero" aria-labelledby="title">
          <video className="hero-video" ref={video} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} src={`${import.meta.env.BASE_URL}fest.mp4`} muted loop playsInline preload="metadata" aria-hidden="true"></video>
          <div className="shell hero-inner">
            <div className="intro">
              <p className="eyebrow"><span></span> THE COLLEGE FEST</p>
              <h1 id="title">TANTRA<wbr />UTSAV<span>.</span></h1>
              <p className="lede">Build something, take the stage, or bring your crew and compete.</p>
              <a className="pill" href="#events">Explore events</a>
            </div>
            <button className="film-button" type="button" onClick={toggleTeaser} data-playing={playing || undefined} aria-label={playing ? "Pause festival teaser" : "Play festival teaser"}>
              <span className="film-icon" aria-hidden="true"></span>
              <span className="film-label" aria-hidden="true">{playing ? "Pause teaser" : "Play teaser"}</span>
            </button>
          </div>
        </section>
        <div className="ribbon" aria-hidden="true"><span>BUILD</span><b>✳</b><span>PERFORM</span><b>✳</b><span>COMPETE</span><b>✳</b><span>CONNECT</span><b>✳</b><span>BUILD</span><b>✳</b><span>PERFORM</span></div>
        <section className="events-section" id="events" aria-labelledby="events-title">
          <div className="events-background" aria-hidden="true">
            <GradientASCII
              colors={festivalColors}
              shape="horizon"
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
              gradientOpacity={0.32}
              glyphOpacity={1}
              speed={0.65}
              dpr={1}
            />
          </div>
          <div className="shell section events-content">
            <p className="eyebrow"><span></span> EXPLORE THE FEST</p>
            <h2 id="events-title">Find your event<span className="period">.</span></h2>
            <div className="cards">
              <article className="card tech"><span className="symbol" aria-hidden="true">⌘</span><h3>Tech</h3><p>Bring your ideas to life through code, design, and hands-on challenges.</p></article>
              <article className="card stage"><span className="symbol" aria-hidden="true">✳</span><h3>Culture</h3><p>Take the stage or cheer on the students who make it their own.</p></article>
              <article className="card play"><span className="symbol" aria-hidden="true">◎</span><h3>Competition</h3><p>Team up, test your skills, and meet people who share your interests.</p></article>
            </div>
          </div>
        </section>
        <section className="about" id="about"><div className="shell section split">
          <div><p className="eyebrow"><span></span> ABOUT THE FEST</p><h2>Made for<br />campus<span className="period">.</span></h2></div>
          <div><p>Tantrautsav brings technology, performance, and friendly competition together. Come to try something new, meet students beyond your circle, or get a first look at what others are building.</p><a className="pill" href="#faq">Plan your visit</a></div>
        </div></section>
        <section className="shell section split" id="faq">
          <div><p className="eyebrow"><span></span> PLAN YOUR VISIT</p><h2>Fest FAQ<span className="period">.</span></h2></div>
          <div className="questions">
            <details><summary>When and where is Tantrautsav?</summary><p>The fest dates and venue are to be announced.</p></details>
            <details><summary>How do I register?</summary><p>Registration details will be shared once they’re available.</p></details>
            <details><summary>Where can I find the schedule?</summary><p>The full event schedule is to be announced. Explore the event categories for a preview.</p></details>
          </div>
        </section>
      </main>
      <footer className="shell footer"><a className="brand" href="#top"><span className="mark" aria-hidden="true">✳</span> TANTRAUTSAV<span className="period">.</span></a><a href="#top">Back to top</a></footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
