import { Volume2, VolumeX, Maximize2, Minimize2, Sparkles, Heart, RotateCcw } from 'lucide-react';

export default function ControlBar({
  isMusicPlaying,
  onToggleMusic,
  isFullscreen,
  onToggleFullscreen,
  showCelebrationActions,
  onTriggerFireworks,
  onTriggerHearts,
  onReplay,
}) {
  const iconBtn =
    'flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 bg-[#120a2c]/70 text-amber-100 backdrop-blur-md transition hover:border-amber-300/70 hover:bg-amber-400/15 hover:text-amber-50 active:scale-95 cursor-pointer';

  return (
    <div
      className="fixed right-3 top-3 z-40 flex items-center gap-2 sm:right-5 sm:top-5"
      role="toolbar"
      aria-label="Experience controls"
    >
      {showCelebrationActions && (
        <>
          <button
            type="button"
            onClick={onTriggerFireworks}
            className={iconBtn}
            title="Launch extra fireworks"
            aria-label="Launch extra fireworks"
          >
            <Sparkles size={18} />
          </button>
          <button
            type="button"
            onClick={onTriggerHearts}
            className={iconBtn}
            title="Send floating hearts"
            aria-label="Send floating hearts"
          >
            <Heart size={18} />
          </button>
          <button
            type="button"
            onClick={onReplay}
            className={iconBtn}
            title="Replay surprise"
            aria-label="Replay surprise"
          >
            <RotateCcw size={17} />
          </button>
        </>
      )}

      <button
        type="button"
        onClick={onToggleMusic}
        className={iconBtn}
        title={isMusicPlaying ? 'Pause music' : 'Play music'}
        aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
      >
        {isMusicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      <button
        type="button"
        onClick={onToggleFullscreen}
        className={`${iconBtn} hidden sm:flex`}
        title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      >
        {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
      </button>
    </div>
  );
}
