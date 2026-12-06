import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface CounterProps {
  value: number;
  minDigits?: number;
  fontSize?: number | string;
  fontWeight?: number;
}

export default function Counter({ value, minDigits = 1, fontSize = 'inherit', fontWeight = 600 }: CounterProps) {
  const reducedMotion = useReducedMotion();
  const formatted = String(value).padStart(minDigits, '0');

  return (
    <span className="inline-flex leading-none tabular-nums" style={{ fontSize, fontWeight }}>
      <span className="sr-only">{formatted}</span>
      {[...formatted].map((digit, index) => (
        <span key={formatted.length - index} aria-hidden="true" className="relative inline-block h-[1em] w-[0.7em] overflow-hidden text-center">
          {reducedMotion ? digit : (
            <AnimatePresence initial={false}>
              <motion.span
                key={digit}
                className="absolute inset-0"
                initial={{ y: '-100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          )}
        </span>
      ))}
    </span>
  );
}
