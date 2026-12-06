import { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence } from 'framer-motion';
import GradientASCII from './components/GradientASCII';
import FloatingMenu from './components/ui/liquid-morph-floating-menu';
import PictureRailGallery from './components/ui/picture-rail-gallery';
import { PICTURE_RAIL_PRINTS } from './components/gallery-prints';
import HelloPreloader from './components/ui/hello-preloader';
import StringTieFooter from './components/ui/string-tie-footer';
import FestivalCountdown from './components/festival-countdown';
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
    if (!showIntro && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void video.current?.play().catch(() => {});
    }
  }, [showIntro]);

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
      <main>
        <section className="hero" aria-labelledby="title">
      <header className="header">
        <div className="shell masthead">
          <img className="masthead-logo masthead-logo-round" src={`${import.meta.env.BASE_URL}college-logo.webp`} alt="College logo" />
          <p className="college-name">
            <span>BUNTS SANGHA MUMBAI'S</span>{' '}
            ANNA LEELA COLLEGE OF COMMERCE AND ECONOMICS &amp; SHOBHA JAYARAM SHETTY COLLEGE FOR BMS
            <br />(AUTONOMOUS)
          </p>
          <img className="masthead-logo" src={`${import.meta.env.BASE_URL}bunts-logo.webp`} alt="Bunts Sangha Mumbai logo" />
        </div>
      </header>
          <video className="hero-video" ref={video} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} src={`${import.meta.env.BASE_URL}fest.mp4`} muted loop playsInline preload={showIntro ? 'auto' : 'metadata'} aria-hidden="true"></video>
          <div className="shell hero-inner">
            <div className="intro">
              <p className="eyebrow"><span></span> THE COLLEGE FESTIVAL</p>
              <h1 id="title"><img className="festival-logo" src={`${import.meta.env.BASE_URL}tantra-utsav-logo.webp`} fetchPriority="high" alt="Tantra Utsav" /></h1>
              <p className="lede">Discover new ideas, put your skills to the test, and make memories with your crew.</p>
              <a className="pill" href="#events">Explore events</a>
            </div>
            <button className="film-button" type="button" onClick={toggleTeaser} data-playing={playing || undefined} aria-label={playing ? "Pause festival teaser" : "Play festival teaser"}>
              <span className="film-icon" aria-hidden="true"></span>
              <span className="film-label" aria-hidden="true">{playing ? "Pause teaser" : "Play teaser"}</span>
            </button>
          </div>
        </section>
        <FloatingMenu items={navigation} />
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
        <FestivalCountdown />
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
            <p className="eyebrow" id="events-title"><span></span> EXPLORE THE FEST</p>
            <PictureRailGallery
              items={PICTURE_RAIL_PRINTS}
              heading="Event Time line"
              caption="Slide a frame along the rail or open a print to see the back."
              autoplay
            />
          </div>
        </section>
        <section className="about" id="about" tabIndex={-1}><div className="shell section split">
          <div><p className="eyebrow"><span></span> ABOUT THE FEST</p><h2>Ideas meet<br />competition<span className="period">.</span></h2></div>
          <div><p>Tantrautsav is a college festival bringing students together to create, compete, and explore technology. Take on the TIMEVERSE hackathon, pitch an idea at PITCHCRAFT, design for the web, or join the BGMI tournament, quiz, and campus treasure hunt. Each event offers a different way to put your skills to work and share the experience with fellow students.</p><a className="pill" href="#faq">Fest information</a></div>
        </div></section>
        <section className="shell section split" id="faq" tabIndex={-1}>
          <div><p className="eyebrow"><span></span> PLAN YOUR VISIT</p><h2>Festival FAQ<span className="period">.</span></h2></div>
          <div className="questions">
            <details><summary>What can I take part in?</summary><p>Choose from six events: BATTLE BEYOND TIME (BGMI), WEBVOLUTION (web design), PITCHCRAFT (idea pitching), QuizParadox (quiz), SEEK THE SPOILS (treasure hunt), and TIMEVERSE (hackathon).</p></details>
            <details><summary>How do I sign up?</summary><p>Open your event card to check the entry fee, rules, and team size. Then select the registration button to sign up.</p></details>
            <details><summary>When and where is Tantrautsav?</summary>
              <p>All festival events are scheduled for 19 December 2026, except for the first round of TIMEVERSE, which takes place earlier.</p>
              <ul>
                <li><strong>Round 1 — Idea submission:</strong> 12–13 December 2026.</li>
                <li><strong>Round 2 — Offline hackathon:</strong> 19 December 2026.</li>
              </ul>
              <p>The venue is still to be announced.</p>
            </details>
            <details><summary>Where can I check event timings?</summary><p>Open an event card to see its poster and any available timing details. The full festival schedule is still to be announced.</p></details>
          </div>
        </section>
      </main>
      <StringTieFooter />
      </div>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
