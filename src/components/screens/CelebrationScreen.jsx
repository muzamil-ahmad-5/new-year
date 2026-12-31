import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Share2, RotateCcw, Heart } from 'lucide-react';
import GoldenPhotoFrame from '../GoldenPhotoFrame';
import SecretEnvelope from '../SecretEnvelope';

export default function CelebrationScreen({
  name,
  photoUrl,
  onTriggerFireworks,
  onTriggerHearts,
  onReplay,
}) {
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const handleWhatsAppShare = () => {
    const shareUrl = window.location.origin + window.location.pathname;
    const text = `Someone special made an unforgettable New Year 2027 surprise website! Open yours here ✨🎁\n${shareUrl}`;
    const href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const letterParagraphs = [
    'As another beautiful year begins, I just want to take a moment to wish you something truly special.',
    'May 2027 bring you happiness that never fades, dreams that turn into reality, success beyond your expectations and countless beautiful moments that make you smile.',
    'I hope you find reasons to laugh every day, strength during difficult moments and people who genuinely appreciate your presence.',
    'No matter what this new year brings, never forget that you deserve all the beautiful things life has to offer.',
    'Keep smiling, keep shining and keep being YOU!',
    'Wishing you a magical, wonderful and unforgettable New Year 2027!',
  ];

  return (
    <motion.section
      key="celebration"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative z-20 flex w-full flex-col items-center px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-24"
    >
      {/* Hero Headline */}
      <div className="mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-sm font-semibold uppercase tracking-[0.42em] text-amber-200/90 sm:text-base"
        >
          HAPPY NEW YEAR
        </motion.p>

        <motion.h1
          initial={{ scale: 0.78, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display gold-text gold-glow mt-1 text-[5.25rem] font-extrabold leading-[0.95] tracking-tight sm:text-[9rem]"
        >
          2027
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="font-display mt-3 text-3xl font-bold text-amber-50 sm:text-5xl"
        >
          {name} <span className="inline-block text-amber-300">✨</span>
        </motion.p>
      </div>

      {/* Visitor photo kept visible throughout the celebration */}
      <div className="mt-8">
        <GoldenPhotoFrame src={photoUrl} name={name} size="md" />
      </div>

      {/* Quick celebration action pills */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-7 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          type="button"
          onClick={onTriggerFireworks}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-300/45 bg-amber-400/15 px-5 py-2.5 text-sm font-semibold text-amber-100 backdrop-blur-md transition hover:border-amber-300 hover:bg-amber-400/25 active:scale-95"
        >
          <Sparkles size={16} className="text-amber-300" />
          More Fireworks
        </button>
        <button
          type="button"
          onClick={onTriggerHearts}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose-300/40 bg-rose-400/15 px-5 py-2.5 text-sm font-semibold text-rose-100 backdrop-blur-md transition hover:border-rose-300 hover:bg-rose-400/25 active:scale-95"
        >
          <Heart size={16} className="fill-rose-300 text-rose-300" />
          Send Hearts
        </button>
      </motion.div>

      {/* Personalized Letter Card */}
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel relative mx-auto mt-12 w-full max-w-2xl rounded-[2rem] p-6 text-left sm:p-10"
      >
        {/* Subtle top accent line */}
        <div
          aria-hidden="true"
          className="mx-auto mb-6 h-px w-28 bg-gradient-to-r from-transparent via-amber-300/75 to-transparent"
        />

        <p className="font-display text-2xl font-bold text-amber-200 sm:text-3xl">
          Dear {name},
        </p>

        <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-amber-50/90 sm:text-base sm:leading-8">
          {letterParagraphs.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.06 * i, duration: 0.55 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t border-amber-200/15">
          <p className="text-sm text-amber-200/80">With lots of love,</p>
          <p className="font-script mt-1 text-4xl text-amber-300">
            Zamii <span className="text-2xl text-rose-400">❤️</span>
          </p>
        </div>
      </motion.article>

      {/* Secret Surprise Section */}
      <div className="mx-auto mt-14 flex w-full max-w-xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!showEnvelope ? (
            <motion.button
              key="secret-btn"
              type="button"
              onClick={() => {
                setShowEnvelope(true);
                onTriggerHearts?.();
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="gold-button cursor-pointer rounded-full px-8 py-4 text-base font-bold tracking-wide sm:px-10 sm:text-lg"
            >
              Wait! One More Surprise For You 💌
            </motion.button>
          ) : (
            <motion.div
              key="secret-env"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className={`w-full transition-all duration-700 ${envelopeOpen ? 'pt-32' : 'pt-4'}`}
            >
              <SecretEnvelope
                isOpen={envelopeOpen}
                onOpen={() => {
                  setEnvelopeOpen(true);
                  onTriggerFireworks?.();
                  onTriggerHearts?.();
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Share & Replay Actions */}
      <div className="mt-14 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-300/45 bg-emerald-500/20 px-6 py-3 text-sm font-semibold text-emerald-100 backdrop-blur-md transition hover:bg-emerald-500/30 active:scale-95"
        >
          <Share2 size={16} />
          Share on WhatsApp
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-200/35 bg-[#190e38]/70 px-6 py-3 text-sm font-semibold text-amber-100 backdrop-blur-md transition hover:border-amber-300/70 hover:bg-amber-400/15 active:scale-95"
        >
          <RotateCcw size={16} />
          Replay Experience
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-sm text-amber-200/75">
        Made with <span className="text-rose-400">❤️</span> by Zamii
      </footer>
    </motion.section>
  );
}
