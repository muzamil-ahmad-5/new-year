import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import GiftBox3D from '../GiftBox3D';

export default function WelcomeScreen({ onStart }) {
  return (
    <motion.section
      key="welcome"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -28, scale: 0.96 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-14 text-center"
    >
      {/* Top badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-[#1a0f3b]/65 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200/90 backdrop-blur-md"
      >
        <Sparkles size={13} className="text-amber-300" />
        <span>New Year 2027 Surprise</span>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.75 }}
        className="font-display gold-text gold-glow text-5xl font-bold tracking-tight sm:text-7xl"
      >
        Hey You! <span className="inline-block text-rose-400">❤️</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.75 }}
        className="mt-4 max-w-md text-base leading-relaxed text-amber-100/85 sm:text-lg"
      >
        Someone special has prepared a little surprise for you...
      </motion.p>

      {/* Animated 3D Gift Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="my-8 sm:my-10"
      >
        <GiftBox3D size="lg" onClick={onStart} ariaLabel="Open your surprise gift box" />
      </motion.div>

      {/* CTA Button */}
      <motion.button
        type="button"
        onClick={onStart}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.65 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="gold-button cursor-pointer rounded-full px-8 py-4 text-base font-bold tracking-wide sm:px-10 sm:text-lg"
      >
        Open Your Surprise 🎁
      </motion.button>

      {/* Signature */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.92, duration: 0.8 }}
        className="font-script mt-7 text-3xl text-amber-200/90 sm:text-4xl"
      >
        From Zamii <span className="text-2xl text-rose-400">❤️</span>
      </motion.p>
    </motion.section>
  );
}
