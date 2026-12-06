import { useEffect, useState } from 'react';
import Counter from './ui/Counter';

const festivalDate = Date.parse('2026-12-19T00:00:00+05:30');
const secondsRemaining = () => Math.max(0, Math.ceil((festivalDate - Date.now()) / 1000));

export default function FestivalCountdown() {
  const [remaining, setRemaining] = useState(secondsRemaining);
  const finished = remaining === 0;

  useEffect(() => {
    if (finished) return;
    const refresh = () => setRemaining(secondsRemaining());
    const interval = window.setInterval(refresh, 250);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [finished]);

  const units = [
    { label: 'Days', value: Math.floor(remaining / 86400) },
    { label: 'Hours', value: Math.floor(remaining / 3600) % 24 },
    { label: 'Minutes', value: Math.floor(remaining / 60) % 60 },
    { label: 'Seconds', value: remaining % 60 },
  ];

  return (
    <section className="shell py-10 text-center sm:py-16" aria-labelledby="countdown-title">
      <h2 id="countdown-title" className="text-[clamp(2rem,6vw,4rem)]">
        {finished ? 'Festival date' : 'Countdown to Tantra Utsav'}
      </h2>
      <p><time dateTime="2026-12-19">19 December 2026</time></p>
      {!finished && (
        <div role="timer" aria-live="off" className="mx-auto mt-6 grid max-w-2xl grid-cols-4 gap-1.5 sm:gap-3">
          {units.map(({ label, value }) => (
            <div key={label} className="min-w-0 rounded-xl border border-white/15 bg-white/5 px-0.5 py-2 sm:px-2 sm:py-4">
              <Counter value={value} minDigits={2} fontSize="clamp(1rem, 10vw, 80px)" fontWeight={600} />
              <div className="mt-1 text-[clamp(0.625rem,2.4vw,0.875rem)] text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
