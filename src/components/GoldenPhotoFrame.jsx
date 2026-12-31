import { motion } from 'framer-motion';

/**
 * Elegant ornate golden photo frame that keeps the visitor's uploaded picture
 * crisp and centered with responsive aspect handling.
 */
export default function GoldenPhotoFrame({ src, name, size = 'md', className = '' }) {
  const sizeClass =
    size === 'lg'
      ? 'h-56 w-56 sm:h-64 sm:w-64 p-2'
      : size === 'sm'
        ? 'h-24 w-24 sm:h-28 sm:w-28 p-1'
        : 'h-40 w-40 sm:h-48 sm:w-48 p-1.5';

  return (
    <motion.div
      initial={{ scale: 0.72, opacity: 0, rotate: -4 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`gold-frame relative mx-auto rounded-full ${sizeClass} ${className}`}
    >
      {/* Subtle outer sparkle ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-full border border-amber-300/35 animate-pulse-ring"
      />
      <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#1b0e33]/70 bg-[#120926]">
        {src ? (
          <img
            src={src}
            alt={name ? `${name}'s photo` : 'Uploaded photo'}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl text-amber-200/80">
            ✨
          </div>
        )}
      </div>
    </motion.div>
  );
}
