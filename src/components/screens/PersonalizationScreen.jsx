import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, RefreshCw, Trash2, ShieldCheck, ArrowLeft, Sparkles, AlertCircle } from 'lucide-react';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

export default function PersonalizationScreen({
  name,
  setName,
  photoUrl,
  onPhotoSelect,
  onPhotoRemove,
  onBack,
  onContinue,
}) {
  const fileInputRef = useRef(null);
  const [errors, setErrors] = useState({ name: '', photo: '' });
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Please choose a valid image file (JPG, PNG, or WebP).' }));
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setErrors((prev) => ({ ...prev, photo: 'That picture is larger than 10 MB. Please pick a smaller photo.' }));
      return;
    }
    setErrors((prev) => ({ ...prev, photo: '' }));
    onPhotoSelect(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    const nextErrors = {
      name: trimmed.length < 1 ? 'Please enter your name so this surprise feels truly yours.' : '',
      photo: !photoUrl ? 'Please upload a picture of your lovely smile to continue.' : '',
    };
    setErrors(nextErrors);
    if (!nextErrors.name && !nextErrors.photo) {
      setName(trimmed);
      onContinue();
    }
  };

  return (
    <motion.section
      key="personalize"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40, scale: 0.96 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-4 py-16 sm:px-6"
    >
      <div className="w-full max-w-lg">
        {/* Back link */}
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-amber-200/80 transition hover:text-amber-100"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="font-display gold-text text-3xl font-bold sm:text-4xl">
              Just Two Little Things
            </h2>
            <p className="mt-2 text-sm text-amber-100/75 sm:text-base">
              Let&apos;s make this New Year surprise uniquely yours ✨
            </p>
          </div>

          {/* Question 1 Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
            className="glass-panel rounded-3xl p-5 sm:p-6"
          >
            <label
              htmlFor="visitor-name"
              className="font-display block text-lg font-semibold text-amber-100 sm:text-xl"
            >
              First, what&apos;s your beautiful name?
            </label>
            <div className="relative mt-4">
              <input
                id="visitor-name"
                type="text"
                maxLength={40}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                placeholder="Enter your name here..."
                autoComplete="given-name"
                className="w-full rounded-2xl border border-amber-300/30 bg-[#0b0720]/75 px-4 py-3.5 text-base text-amber-50 placeholder:text-amber-200/40 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-400/25"
              />
            </div>
            <AnimatePresence>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                >
                  <AlertCircle size={14} className="shrink-0" />
                  {errors.name}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Question 2 Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="glass-panel rounded-3xl p-5 sm:p-6"
          >
            <p className="font-display text-lg font-semibold text-amber-100 sm:text-xl">
              Now, let me see your beautiful smile! 📸
            </p>

            <input
              ref={fileInputRef}
              id="visitor-photo"
              type="file"
              accept="image/*"
              onChange={handleInputChange}
              className="hidden"
            />

            <div className="mt-4">
              {!photoUrl ? (
                <motion.button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`group flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition ${
                    isDragging
                      ? 'border-amber-300 bg-amber-400/15'
                      : 'border-amber-300/35 bg-[#0b0720]/55 hover:border-amber-300/75 hover:bg-amber-400/10'
                  }`}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/45 bg-gradient-to-br from-amber-400/25 to-purple-600/25 text-amber-200 shadow-[0_0_24px_rgba(245,198,76,0.22)]"
                  >
                    <Camera size={26} />
                  </motion.div>
                  <span className="text-sm font-semibold text-amber-100">
                    Tap to upload your photo
                  </span>
                  <span className="mt-1 text-xs text-amber-200/60">
                    or drag and drop (JPG, PNG, WebP · max 10 MB)
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  initial={{ scale: 0.88, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center gap-4 py-2"
                >
                  <div className="gold-frame h-36 w-36 rounded-full p-1.5 sm:h-40 sm:w-40">
                    <img
                      src={photoUrl}
                      alt="Preview of your uploaded photo"
                      className="h-full w-full rounded-full border-2 border-[#1c0e35]/70 object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/20"
                    >
                      <RefreshCw size={13} />
                      Change Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onPhotoRemove();
                        setErrors((prev) => ({ ...prev, photo: '' }));
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-300/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
                    >
                      <Trash2 size={13} />
                      Remove
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            <AnimatePresence>
              {errors.photo && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                >
                  <AlertCircle size={14} className="shrink-0" />
                  {errors.photo}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Privacy Notice */}
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-300/15 bg-emerald-950/25 px-3.5 py-2.5 text-left text-[11px] leading-relaxed text-emerald-100/80">
              <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-300" />
              <span>
                <strong>Privacy notice:</strong> Your photo stays strictly inside your browser for
                this surprise. It is never uploaded to any server or shared with anyone.
              </span>
            </div>
          </motion.div>

          {/* Continue Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="gold-button flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-bold tracking-wide sm:text-lg"
          >
            Continue to Your Surprise
            <Sparkles size={19} />
          </motion.button>
        </form>
      </div>
    </motion.section>
  );
}
