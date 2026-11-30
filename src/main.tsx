import { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence } from 'framer-motion';
import GradientASCII from './components/GradientASCII';
import FloatingMenu from './components/ui/liquid-morph-floating-menu';
import PictureRailGallery from './components/ui/picture-rail-gallery';
import { PICTURE_RAIL_PRINTS } from './components/gallery-prints';
import HelloPreloader from './components/ui/hello-preloader';
import './style.css';

const festivalColors = ['#577629', '#f6f8ff', '#7ba836', '#84cc16'];
const navigation = [
  { href: '#events', label: 'Events' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

function App() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showIntro, setShowIntro] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);

  const dismissIntro = useCallback(() => setShowIntro(false), []);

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
      <AnimatePresence>
        {showIntro && <HelloPreloader onDismiss={dismissIntro} />}
      </AnimatePresence>
      <div inert={showIntro}>
      <header className="header">
        <div className="shell">
          <a className="brand nav-brand" href="#top">
            <span className="nav-mark" aria-hidden="true">{'\u2733'}</span>
            <span>TANTRAUTSAV<span className="period">.</span></span>
          </a>
        </div>
      </header>
      <FloatingMenu items={navigation} />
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
        <div className="ribbon" aria-hidden="true">
          <div className="ribbon-track">
            {[0, 1].map(copy => (
              <div className="ribbon-group" key={copy}>
                {['BUILD', 'PERFORM', 'COMPETE', 'CONNECT'].map(word => (
                  <span className="ribbon-word" key={word}>{word}<b>✳</b></span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <section className="events-section" id="events" tabIndex={-1} aria-labelledby="events-title">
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
        <PictureRailGallery
          items={PICTURE_RAIL_PRINTS}
          heading="Event Time line"
          caption="Slide a frame along the rail or open a print to see the back."
          autoplay
        />
        <section className="about" id="about" tabIndex={-1}><div className="shell section split">
          <div><p className="eyebrow"><span></span> ABOUT THE FEST</p><h2>Made for<br />campus<span className="period">.</span></h2></div>
          <div><p>Tantrautsav brings technology, performance, and friendly competition together. Come to try something new, meet students beyond your circle, or get a first look at what others are building.</p><a className="pill" href="#faq">Plan your visit</a></div>
        </div></section>
        <section className="shell section split" id="faq" tabIndex={-1}>
          <div><p className="eyebrow"><span></span> PLAN YOUR VISIT</p><h2>Fest FAQ<span className="period">.</span></h2></div>
          <div className="questions">
            <details><summary>When and where is Tantrautsav?</summary><p>The fest dates and venue are to be announced.</p></details>
            <details><summary>How do I register?</summary><p>Registration details will be shared once they’re available.</p></details>
            <details><summary>Where can I find the schedule?</summary><p>The full event schedule is to be announced. Explore the event categories for a preview.</p></details>
          </div>
        </section>
      </main>
      <footer className="shell footer"><a className="brand" href="#top"><span className="mark" aria-hidden="true">✳</span> TANTRAUTSAV<span className="period">.</span></a><a href="#top">Back to top</a></footer>
      </div>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
