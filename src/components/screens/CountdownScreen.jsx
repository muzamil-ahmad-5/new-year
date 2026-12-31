import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundEngine } from '../../utils/audio';

export default function CountdownScreen({ onComplete, onPulseBurst }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    soundEngine.playCountdownTick(count);
    onPulseBurst?.();

    const timer = window.setTimeout(() => {
      if (count > 1) {
        setCount((c) => c - 1);
      } else {
        onComplete();
      }
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [count, onComplete, onPulseBurst]);

  return (
    <motion.section
      key="countdown"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.15 }}
      transition={{ duration: 0.55 }}
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-5 text-center"
    >
      {/* Expanding golden rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-60 w-60 rounded-full border border-amber-300/35 animate-pulse-ring sm:h-80 sm:w-80" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="font-display mb-6 text-xl tracking-wide text-amber-100/90 sm:text-2xl"
      >
        Something magical is coming...
      </motion.p>

      <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0, filter: 'blur(12px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            exit={{ scale: 1.85, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display gold-text gold-glow select-none text-[110px] font-extrabold leading-none sm:text-[152px]"
          >
            {count}...
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
