import { useEffect, useRef, useState } from 'react';
import './string-tie-footer.css';

/** An envelope-inspired closing section for the festival. */
export default function StringTieFooter() {
  const footer = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const node = footer.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footer} className={`tie-footer${visible ? ' is-visible' : ''}${open ? ' is-open' : ''}`}>
      <div className="tie-flap">
        <div className="tie-meta"><span>THE COLLEGE FESTIVAL</span><span>CREATE · COMPETE · CONNECT</span><span>TANTRAUTSAV</span></div>
        <div className="tie-heading">
          <p className="tie-kicker">Until we meet at the fest</p>
          <h2>Thank <em>you.</em></h2>
          <p className="tie-tape">See you at Tantrautsav</p>
        </div>
        <button className="tie-button tie-button-top" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="footer-note" aria-label={open ? 'Close the envelope' : 'Open the envelope'}><span /></button>
      </div>
      <div className="tie-body">
        <div className="tie-note-slot" inert={!open}>
        <div className="tie-note" id="footer-note">
          <p className="tie-note-label">A NOTE FOR YOU</p>
          <p>Bring your ideas, your curiosity, and your crew. We can’t wait to see you at the fest.</p>
          <a href="#events">Explore the events ↗</a>
        </div>
        </div>
        <button className="tie-button tie-button-bottom" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="footer-note" aria-label={open ? 'Close the envelope' : 'Open the envelope'}><span /></button>
        <svg className="tie-cord" viewBox="0 0 100 210" aria-hidden="true"><path d="M50 172 C14 172 14 131 50 112 C86 93 86 38 50 38 C14 38 14 82 50 101 C86 120 86 172 50 172 C28 172 24 150 39 139" pathLength="1" /></svg>
        <div className="tie-bottom"><div><p className="tie-small">THE COLLEGE FESTIVAL</p><a className="tie-brand" href="#top"><img className="tie-brand-logo" src={`${import.meta.env.BASE_URL}Tantra%20Utsav%20Logo.png`} alt="Tantra Utsav" /></a></div><div className="tie-bottom-right"><p>Made for the curious.</p><a href="#top">Back to top ↑</a></div></div>
      </div>
    </footer>
  );
}
