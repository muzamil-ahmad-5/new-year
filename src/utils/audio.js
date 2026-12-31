// Web Audio API synthesizer for dreamy background music box loop & SFX.
// Zero external audio assets required; gracefully handles autoplay locks.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicTimer = null;
    this.isMusicPlaying = false;
    this.muted = false;
    this.step = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.28;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, { duration = 1.4, type = 'sine', gain = 0.14, delay = 0, slideTo = null } = {}) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gain, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  startMusic() {
    if (this.isMusicPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isMusicPlaying = true;
    this.muted = false;

    // Gentle dreamy music-box arpeggio in F major / D minor (warm & celebratory)
    const melody = [
      349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 523.25,
      293.66, 349.23, 440.0, 587.33, 523.25, 440.0, 392.0, 440.0,
      233.08, 349.23, 466.16, 587.33, 698.46, 587.33, 523.25, 466.16,
      261.63, 392.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0,
    ];
    const bass = [174.61, 146.83, 116.54, 130.81];

    const tick = () => {
      if (!this.isMusicPlaying) return;
      const idx = this.step % melody.length;
      const note = melody[idx];
      this.playTone(note, { duration: 1.9, type: 'sine', gain: 0.095 });
      this.playTone(note * 2, { duration: 0.9, type: 'triangle', gain: 0.028 });

      if (idx % 8 === 0) {
        const b = bass[Math.floor(idx / 8) % bass.length];
        this.playTone(b, { duration: 3.4, type: 'sine', gain: 0.09 });
      }
      this.step += 1;
    };

    tick();
    this.musicTimer = window.setInterval(tick, 520);
    return true;
  }

  stopMusic() {
    this.isMusicPlaying = false;
    this.muted = true;
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  toggleMusic() {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    }
    return this.startMusic();
  }

  playCountdownTick(num) {
    if (this.muted) return;
    const freq = num === 1 ? 698.46 : num === 2 ? 587.33 : 493.88;
    this.playTone(freq, { duration: 0.45, type: 'triangle', gain: 0.14 });
    this.playTone(freq * 1.5, { duration: 0.3, type: 'sine', gain: 0.05, delay: 0.04 });
  }

  playGiftOpen() {
    if (this.muted) return;
    // Sparkling ascending chime + warm whoosh
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.95, type: 'sine', gain: 0.11, delay: i * 0.075 });
    });
    this.playTone(220, { duration: 0.55, type: 'triangle', gain: 0.08, slideTo: 880 });
  }

  playEnvelopeOpen() {
    if (this.muted) return;
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 1.0, type: 'sine', gain: 0.09, delay: i * 0.065 });
    });
  }

  playFireworkBurst(intensity = 1) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Short filtered noise burst simulating distant celebratory firework pop + crackle
    const bufferSize = Math.floor(ctx.sampleRate * 0.38);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600 + Math.random() * 900, now);
    filter.Q.setValueAtTime(0.9, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.14 * intensity, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start(now);

    // Subtle deep thump
    this.playTone(110 + Math.random() * 25, {
      duration: 0.24,
      type: 'sine',
      gain: 0.1 * intensity,
      slideTo: 38,
    });
  }

  playSparkleClick() {
    if (this.muted) return;
    this.playTone(880, { duration: 0.22, type: 'sine', gain: 0.07 });
    this.playTone(1318.5, { duration: 0.28, type: 'sine', gain: 0.05, delay: 0.04 });
  }
}

export const soundEngine = new SoundEngine();
