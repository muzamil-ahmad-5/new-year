import { motion } from 'framer-motion';

/**
 * Reusable 3D CSS/Framer Motion golden gift box.
 * Supports idle floating mode (Welcome) and full animated lid opening (Gift Reveal).
 */
export default function GiftBox3D({
  isOpen = false,
  isShaking = false,
  size = 'md',
  onClick,
  ariaLabel = 'Golden gift box',
}) {
  const dims =
    size === 'lg'
      ? { box: 'w-44 h-36 sm:w-52 sm:h-40', lid: 'w-48 h-12 sm:w-56 sm:h-14', ribbon: 'w-7 sm:w-8' }
      : { box: 'w-36 h-28 sm:w-44 sm:h-34', lid: 'w-40 h-10 sm:w-48 sm:h-12', ribbon: 'w-6 sm:w-7' };

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={onClick ? ariaLabel : undefined}
      className={`perspective-stage group relative inline-flex flex-col items-center justify-end select-none ${
        onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 rounded-2xl' : ''
      }`}
    >
      {/* Glowing radial aura behind the box */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isOpen ? [1, 1.35, 1.22] : [0.95, 1.08, 0.95],
          opacity: isOpen ? [0.4, 0.95, 0.65] : [0.35, 0.58, 0.35],
        }}
        transition={{ duration: isOpen ? 1.2 : 3.2, repeat: isOpen ? 0 : Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-2 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,214,102,0.58)_0%,rgba(147,71,255,0.22)_48%,transparent_72%)] blur-xl sm:h-52 sm:w-52"
      />

      <motion.div
        animate={
          isShaking && !isOpen
            ? { rotate: [0, -5, 5, -4, 4, -2, 2, 0], y: [0, -4, 0, -3, 0] }
            : isOpen
              ? { y: 6 }
              : { y: [0, -9, 0], rotate: [0, 1.2, -1.2, 0] }
        }
        transition={
          isShaking && !isOpen
            ? { duration: 0.72, ease: 'easeInOut' }
            : isOpen
              ? { duration: 0.5, ease: 'easeOut' }
              : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
        }
        className="preserve-3d relative flex flex-col items-center pt-10"
      >
        {/* Golden light beam bursting out when open */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0.1, scaleX: 0.4 }}
            animate={{ opacity: [0, 0.95, 0.75], scaleY: 1, scaleX: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="pointer-events-none absolute bottom-20 left-1/2 h-48 w-44 -translate-x-1/2 origin-bottom bg-[conic-gradient(from_180deg_at_50%_100%,transparent_0deg,rgba(255,232,140,0.48)_20deg,rgba(255,250,210,0.85)_34deg,rgba(255,214,92,0.42)_48deg,transparent_68deg)] blur-md"
          />
        )}

        {/* Lid + Bow */}
        <motion.div
          initial={false}
          animate={
            isOpen
              ? { y: -88, x: 46, rotateZ: 28, rotateX: 52, opacity: 0.15, scale: 0.9 }
              : { y: 0, x: 0, rotateZ: 0, rotateX: 0, opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex flex-col items-center origin-bottom-right"
        >
          {/* Decorative golden bow loops */}
          <div className="relative -mb-2 flex items-end justify-center">
            <div className="h-7 w-9 -rotate-[24deg] rounded-[50%_50%_15%_50%] border-[4px] border-amber-200 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 shadow-[0_0_16px_rgba(255,215,96,0.6)]" />
            <div className="z-10 -mx-2 h-5 w-5 rounded-full bg-gradient-to-br from-yellow-100 via-amber-300 to-amber-600 shadow-[0_0_12px_rgba(255,220,120,0.9)]" />
            <div className="h-7 w-9 rotate-[24deg] rounded-[50%_50%_50%_15%] border-[4px] border-amber-200 bg-gradient-to-bl from-amber-200 via-amber-400 to-amber-700 shadow-[0_0_16px_rgba(255,215,96,0.6)]" />
          </div>

          {/* Lid body */}
          <div
            className={`${dims.lid} relative overflow-hidden rounded-xl border border-amber-200/80 bg-gradient-to-b from-[#44207a] via-[#2b1256] to-[#1a0a38] shadow-[0_12px_28px_rgba(0,0,0,0.55),inset_0_2px_4px_rgba(255,236,166,0.35)]`}
          >
            {/* Vertical gold ribbon on lid */}
            <div
              className={`${dims.ribbon} absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#a67114] via-[#ffe89a] to-[#b57c16] shadow-[0_0_12px_rgba(245,204,90,0.5)]`}
            />
            {/* Glossy sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/12 to-transparent" />
          </div>
        </motion.div>

        {/* Box base */}
        <div
          className={`${dims.box} relative z-10 -mt-1 overflow-hidden rounded-b-2xl border-x border-b border-amber-300/60 bg-gradient-to-b from-[#1e0d40] via-[#13092e] to-[#0a061c] shadow-[0_26px_45px_rgba(0,0,0,0.65),inset_0_10px_20px_rgba(0,0,0,0.45)]`}
        >
          {/* Vertical gold ribbon */}
          <div
            className={`${dims.ribbon} absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#9e6912] via-[#ffe899] to-[#b47b16] shadow-[0_0_16px_rgba(255,214,102,0.45)]`}
          />
          {/* Horizontal gold ribbon */}
          <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-[#ffe899] via-[#d99d26] to-[#916010] opacity-95 shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:h-6" />
          {/* Subtle diamond highlight pattern */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,232,160,0.16),transparent_55%)]" />
        </div>

        {/* Soft floor shadow */}
        <motion.div
          aria-hidden="true"
          animate={{ scaleX: isOpen ? 1.1 : [0.92, 1.04, 0.92], opacity: [0.4, 0.58, 0.4] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-3 h-4 w-40 rounded-full bg-black/60 blur-md sm:w-48"
        />
      </motion.div>
    </Wrapper>
  );
}
