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
      <main>
        <section className="hero" aria-labelledby="title">
      <header className="header">
        <div className="shell masthead">
          <img className="masthead-logo masthead-logo-round" src={`${import.meta.env.BASE_URL}College_Logo.png`} alt="College logo" />
          <p className="college-name">
            <span>BUNTS SANGHA MUMBAI'S</span>{' '}
            ANNA LEELA COLLEGE OF COMMERCE AND ECONOMICS &amp; SHOBHA JAYARAM SHETTY COLLEGE FOR BMS
            <br />(AUTONOMOUS)
          </p>
          <img className="masthead-logo" src={`${import.meta.env.BASE_URL}Bunts_Logo.png`} alt="Bunts Sangha Mumbai logo" />
        </div>
      </header>
          <video className="hero-video" ref={video} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} src={`${import.meta.env.BASE_URL}fest.mp4`} muted loop playsInline preload="metadata" aria-hidden="true"></video>
          <div className="shell hero-inner">
            <div className="intro">
              <p className="eyebrow"><span></span> THE COLLEGE FESTIVAL</p>
              <h1 id="title">TANTRA<wbr />UTSAV<span>.</span></h1>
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
          <div><p className="eyebrow"><span></span> FEST INFORMATION</p><h2>Fest FAQ<span className="period">.</span></h2></div>
          <div className="questions">
            <details><summary>What events can I join?</summary><p>Explore six events in the timeline: BGMI, Web Design, Idea Pitching, Quiz, Treasure Hunt, and the TIMEVERSE Hackathon. Open a card for its entry fee and rules.</p></details>
            <details><summary>How do I register?</summary><p>Open the BGMI, PITCHCRAFT, or TIMEVERSE event card and select its registration button. Registration information for the other events will be shared when available.</p></details>
            <details><summary>When and where is Tantrautsav?</summary><p>The full festival dates and venue are yet to be announced. The TIMEVERSE Hackathon poster lists 19 December 2026.</p></details>
            <details><summary>Where can I find the schedule?</summary><p>The full event schedule is yet to be announced. Check the event cards for available details and rules.</p></details>
          </div>
        </section>
      </main>
      <footer className="shell footer"><a className="brand" href="#top"><span className="mark" aria-hidden="true">✳</span> TANTRAUTSAV<span className="period">.</span></a><a href="#top">Back to top</a></footer>
      </div>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
