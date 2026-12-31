import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';

/**
 * Interactive 3D animated envelope for the Secret Surprise on Screen 5.
 */
export default function SecretEnvelope({ isOpen, onOpen }) {
  const handleClick = () => {
    if (!isOpen) {
      soundEngine.playEnvelopeOpen();
      onOpen();
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="perspective-stage relative mx-auto w-full max-w-[360px] pt-10 pb-4">
        {/* Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-2 h-40 rounded-full bg-[radial-gradient(circle,rgba(246,204,92,0.34),rgba(130,68,215,0.18)_52%,transparent_75%)] blur-2xl"
        />

        {/* Envelope shell */}
        <div className="relative h-56 w-full sm:h-60">
          {/* Envelope back interior */}
          <div className="absolute inset-0 rounded-2xl border border-amber-300/45 bg-gradient-to-b from-[#2b154f] to-[#170c30] shadow-[0_24px_55px_rgba(0,0,0,0.6)]" />

          {/* Rising letter card */}
          <motion.div
            initial={false}
            animate={
              isOpen
                ? { y: -112, scale: 1.02, opacity: 1, zIndex: 30 }
                : { y: 16, scale: 0.9, opacity: 0, zIndex: 10 }
            }
            transition={{ duration: 0.85, delay: isOpen ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-x-4 top-4 rounded-xl border border-amber-300/60 bg-gradient-to-br from-[#fffaf0] via-[#fff2d6] to-[#f8e2b2] p-5 text-[#2b173c] shadow-[0_18px_45px_rgba(0,0,0,0.45)] sm:p-6 ${
              isOpen ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5 text-amber-600 mb-2">
              <Sparkles size={14} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">A Secret Note</span>
              <Sparkles size={14} />
            </div>
            <p className="font-display text-center text-[15px] leading-relaxed font-medium text-[#2c153d] sm:text-base">
              Some people make ordinary moments feel special. I hope this year gives you a thousand
              reasons to smile. Stay blessed and keep shining!
            </p>
            <p className="font-script mt-3 text-center text-2xl text-[#a66712]">
              Your friend, Zamii ❤️
            </p>
          </motion.div>

          {/* Envelope bottom & side flaps (front cover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#371c63] via-[#241046] to-[#1a0b34]"
              style={{ clipPath: 'polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)' }}
            />
            {/* Delicate golden trim */}
            <svg
              viewBox="0 0 100 66"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <polyline
                points="0,0 50,36 100,0"
                fill="none"
                stroke="rgba(248,214,118,0.45)"
                strokeWidth="0.6"
              />
            </svg>
          </div>

          {/* Top animated flap */}
          <motion.div
            initial={false}
            animate={isOpen ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 25 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
          >
            <div
              className="h-full w-full rounded-t-2xl border-t border-amber-300/60 bg-gradient-to-b from-[#45247a] via-[#2d1556] to-[#210d42] shadow-md"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
          </motion.div>

          {/* Wax seal button when closed */}
          <AnimatePresence>
            {!isOpen && (
              <motion.button
                type="button"
                onClick={handleClick}
                exit={{ scale: 0, opacity: 0, rotate: 25 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Open secret envelope"
                className="absolute left-1/2 top-[48%] z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-amber-200/80 bg-gradient-to-br from-[#e2b144] via-[#c7871d] to-[#875309] shadow-[0_6px_24px_rgba(240,192,74,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                <Heart size={22} className="fill-rose-100 text-rose-100 drop-shadow" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {!isOpen && (
        <p className="mt-2 text-xs tracking-wide text-amber-200/75">
          Tap the golden seal to open your secret message
        </p>
      )}
    </div>
  );
}
