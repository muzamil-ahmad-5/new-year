import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import GiftBox3D from '../GiftBox3D';
import GoldenPhotoFrame from '../GoldenPhotoFrame';
import { soundEngine } from '../../utils/audio';

export default function GiftRevealScreen({ name, photoUrl, onRevealBurst, onContinue }) {
  const [stage, setStage] = useState('closed'); // 'closed' -> 'shaking' -> 'open'
  const [typed, setTyped] = useState('');

  const fullMessage = `Hey ${name}, this little surprise is especially for YOU! ❤️`;

  const openGift = () => {
    if (stage !== 'closed') return;
    setStage('shaking');
    window.setTimeout(() => {
      setStage('open');
      soundEngine.playGiftOpen();
      onRevealBurst?.();
    }, 680);
  };

  // Auto-open slightly after arriving so the visitor feels effortless magic,
  // while also letting them tap the gift box immediately.
  useEffect(() => {
    if (stage !== 'closed') return undefined;
    const auto = window.setTimeout(openGift, 1100);
    return () => window.clearTimeout(auto);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Typing animation after gift opens
  useEffect(() => {
    if (stage !== 'open') return undefined;
    const chars = Array.from(fullMessage);
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 1;
      setTyped(chars.slice(0, idx).join(''));
      if (idx >= chars.length) {
        window.clearInterval(interval);
      }
    }, 42);
    return () => window.clearInterval(interval);
  }, [stage, fullMessage]);

  const typingDone = typed.length >= Array.from(fullMessage).length;

  return (
    <motion.section
      key="reveal"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -32, scale: 0.96 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-14 text-center"
    >
      <AnimatePresence mode="wait">
        {stage !== 'open' ? (
          <motion.div
            key="box-stage"
            exit={{ opacity: 0, scale: 0.85, y: 24 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center"
          >
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.24em] text-amber-200/80">
              Unwrapping your gift...
            </p>
            <GiftBox3D
              size="lg"
              isShaking={stage === 'shaking'}
              isOpen={false}
              onClick={openGift}
              ariaLabel="Tap to open your golden gift"
            />
            <p className="mt-5 text-xs text-amber-200/65">Tap the gift box to open it right away ✨</p>
          </motion.div>
        ) : (
          <motion.div
            key="photo-stage"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-lg flex-col items-center"
          >
            <GoldenPhotoFrame src={photoUrl} name={name} size="lg" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-8 min-h-[4.5rem] px-2"
            >
              <h2 className="font-display text-2xl font-bold leading-snug text-amber-100 sm:text-3xl">
                {typed}
                {!typingDone && (
                  <span className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-amber-300 align-middle" />
                )}
              </h2>
            </motion.div>

            <motion.button
              type="button"
              onClick={onContinue}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: typingDone ? 1 : 0.35, y: 0 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="gold-button mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-4 text-base font-bold tracking-wide sm:px-10 sm:text-lg"
            >
              Enter the Celebration
              <Sparkles size={19} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
