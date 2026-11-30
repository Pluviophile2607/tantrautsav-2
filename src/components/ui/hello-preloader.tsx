import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const letters = [
  { x: 15, d: 'M0 43 Q26 25 63 32 M38 34 Q31 65 24 105 Q21 124 33 112' },
  { x: 55, d: 'M35 73 C27 55 6 72 4 96 C1 121 23 122 34 88 L39 68 Q29 113 39 114 Q47 115 55 104' },
  { x: 106, d: 'M2 113 L13 69 Q8 86 7 98 C22 64 42 61 37 85 Q27 118 42 113 L53 103' },
  { x: 154, d: 'M1 76 Q16 73 33 73 M24 46 Q11 84 9 100 Q5 124 25 110 L34 102' },
  { x: 183, d: 'M2 112 L13 68 Q10 78 9 86 Q19 65 32 73 Q38 77 45 73' },
  { x: 225, d: 'M35 73 C27 55 6 72 4 96 C1 121 23 122 34 88 L39 68 Q29 113 39 114 Q47 115 55 104' },
  { x: 313, d: 'M12 38 C4 63 -7 106 10 114 C33 125 53 87 61 38 Q49 84 48 100 Q47 120 66 107' },
  { x: 375, d: 'M1 76 Q16 73 33 73 M24 46 Q11 84 9 100 Q5 124 25 110 L34 102' },
  { x: 404, d: 'M3 106 Q17 86 25 66 C21 83 38 91 34 104 C29 121 8 117 8 109 Q8 103 18 106 Q37 115 51 104' },
  { x: 450, d: 'M35 73 C27 55 6 72 4 96 C1 121 23 122 34 88 L39 68 Q29 113 39 114 Q47 115 55 104' },
  { x: 500, d: 'M4 74 Q2 105 12 114 C24 110 42 83 42 72 Q41 62 35 70 Q28 85 52 82 Q60 81 69 74' },
];

const glyphs = {
  H: 'M5 111 Q15 75 24 32 M49 113 Q58 74 65 32 M5 83 Q30 72 59 74',
  W: 'M12 34 Q4 78 8 112 Q25 94 42 53 Q32 95 37 113 Q69 84 76 34',
  e: 'M0 99 Q37 84 28 71 C16 60 2 82 4 100 Q7 126 43 102',
  l: 'M0 101 Q39 65 34 36 C29 18 11 56 8 91 Q4 127 36 103',
  o: 'M31 73 C12 62 -2 91 6 108 C17 128 40 100 33 78 Q27 66 22 75 Q21 91 47 82',
  c: 'M34 74 C16 58 -3 87 5 106 Q14 126 43 102',
  m: 'M1 112 L11 71 L6 98 Q33 49 29 82 L23 111 Q53 50 50 84 Q39 126 62 103',
  t: letters[3].d,
};

const phrases = [
  { label: 'Hello', width: 235, strokes: [glyphs.H,glyphs.e,glyphs.l,glyphs.l,glyphs.o].map((d,i) => ({ d, x: [8,64,101,136,171][i] })) },
  { label: 'Welcome to', width: 465, strokes: [glyphs.W,glyphs.e,glyphs.l,glyphs.c,glyphs.o,glyphs.m,glyphs.e,glyphs.t,glyphs.o].map((d,i) => ({ d, x: [8,80,118,151,188,230,289,358,389][i] })) },
  { label: 'Tantra Utsav', width: 585, strokes: letters },
];

export default function HelloPreloader({ onDismiss }: { onDismiss: () => void }) {
  const [index, setIndex] = useState(0);
  const phrase = phrases[index];
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (index === phrases.length - 1) onDismiss();
      else setIndex(index + 1);
    }, (phrase.strokes.length - 1) * 145 + 850);
    return () => window.clearTimeout(timer);
  }, [index, phrase, onDismiss]);

  return (
    <motion.div className="hello-preloader" exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <svg key={phrase.label} role="img" aria-label={phrase.label} viewBox={`0 0 ${phrase.width} 145`} style={{ width: `min(${phrase.width / 585 * 76}vw, ${phrase.width / 585 * 440}px)` }} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        {phrase.strokes.map(({ d, x }, i) => (
          <motion.path key={x} d={d} transform={`translate(${x} 0)`} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.35, delay: i * 0.145, opacity: { duration: 0.06, delay: i * 0.145 } }} />
        ))}
      </svg>
      <button type="button" onClick={onDismiss}>Skip intro</button>
    </motion.div>
  );
}