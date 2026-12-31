import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { soundEngine } from '../utils/audio';

const FIREWORK_PALETTES = [
  ['#ffe89a', '#f5b942', '#fff7d1', '#ffd262'],
  ['#ff9eb5', '#ffd76d', '#e5a4ff', '#fff0fa'],
  ['#9ae6ff', '#ffe28a', '#c9a6ff', '#ffffff'],
  ['#ffc966', '#ff8c66', '#fff2b8', '#f5d061'],
];

const CONFETTI_COLORS = ['#f9d976', '#ffeeb3', '#d49d2a', '#ff9ec4', '#c59bff', '#fff6d6'];

const NightSkyCanvas = forwardRef(function NightSkyCanvas(
  { fireworksActive = false, confettiActive = false, soundEnabled = false },
  ref
) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    stars: [],
    motes: [],
    rockets: [],
    sparks: [],
    confetti: [],
    width: 0,
    height: 0,
    lastLaunch: 0,
    fireworksActive,
    confettiActive,
    soundEnabled,
  });

  useEffect(() => {
    stateRef.current.fireworksActive = fireworksActive;
    stateRef.current.confettiActive = confettiActive;
    stateRef.current.soundEnabled = soundEnabled;
  }, [fireworksActive, confettiActive, soundEnabled]);

  const spawnRocket = (customX = null, customTargetY = null) => {
    const s = stateRef.current;
    if (!s.width || !s.height) return;
    const x = customX ?? s.width * (0.14 + Math.random() * 0.72);
    const targetY = customTargetY ?? s.height * (0.12 + Math.random() * 0.34);
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    s.rockets.push({
      x,
      y: s.height + 10,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(7.8 + Math.random() * 2.8),
      targetY,
      palette,
      trail: [],
    });
  };

  const explode = (x, y, palette, isBig = false) => {
    const s = stateRef.current;
    const count = isBig ? 90 : 58;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = (isBig ? 2.4 : 1.7) + Math.random() * (isBig ? 4.6 : 3.4);
      s.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        size: 1.6 + Math.random() * 2.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        gravity: 0.045,
        flicker: Math.random() > 0.45,
      });
    }
    if (s.soundEnabled) {
      soundEngine.playFireworkBurst(isBig ? 1 : 0.72);
    }
  };

  const spawnConfettiBurst = (count = 36) => {
    const s = stateRef.current;
    for (let i = 0; i < count; i += 1) {
      s.confetti.push({
        x: Math.random() * s.width,
        y: -12 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.1,
        vy: 1.4 + Math.random() * 2.3,
        size: 4 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.14,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        alpha: 0.9,
      });
    }
  };

  useImperativeHandle(ref, () => ({
    launchSalvo(count = 4) {
      const s = stateRef.current;
      for (let i = 0; i < count; i += 1) {
        window.setTimeout(() => {
          spawnRocket(s.width * (0.14 + Math.random() * 0.72), s.height * (0.12 + Math.random() * 0.3));
        }, i * 210);
      }
      spawnConfettiBurst(28);
    },
    burstAt(xRatio = 0.5, yRatio = 0.34) {
      const s = stateRef.current;
      explode(
        s.width * xRatio,
        s.height * yRatio,
        FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)],
        true
      );
      spawnConfettiBurst(22);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const s = stateRef.current;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.width = window.innerWidth;
      s.height = window.innerHeight;
      canvas.width = Math.floor(s.width * dpr);
      canvas.height = Math.floor(s.height * dpr);
      canvas.style.width = `${s.width}px`;
      canvas.style.height = `${s.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Seed twinkling stars
      const starCount = Math.min(140, Math.floor((s.width * s.height) / 9000));
      s.stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * s.width,
        y: Math.random() * s.height,
        r: 0.6 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.025,
        gold: Math.random() > 0.72,
      }));

      // Seed floating golden dust motes
      const moteCount = Math.min(40, Math.floor(s.width / 32));
      s.motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * s.width,
        y: Math.random() * s.height,
        r: 1.1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -(0.18 + Math.random() * 0.35),
        alpha: 0.18 + Math.random() * 0.45,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const frame = (now) => {
      ctx.clearRect(0, 0, s.width, s.height);

      // Stars
      for (let i = 0; i < s.stars.length; i += 1) {
        const st = s.stars[i];
        st.phase += st.speed;
        const alpha = 0.28 + 0.68 * (0.5 + 0.5 * Math.sin(st.phase));
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = st.gold
          ? `rgba(255, 224, 130, ${alpha})`
          : `rgba(235, 232, 255, ${alpha * 0.9})`;
        ctx.fill();
      }

      // Golden floating motes
      for (let i = 0; i < s.motes.length; i += 1) {
        const m = s.motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = s.height + 10;
          m.x = Math.random() * s.width;
        }
        if (m.x < -10) m.x = s.width + 10;
        if (m.x > s.width + 10) m.x = -10;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 212, 108, ${m.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(245, 198, 76, 0.7)';
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Auto-launch fireworks in celebration mode
      if (s.fireworksActive && now - s.lastLaunch > 950 + Math.random() * 650) {
        s.lastLaunch = now;
        spawnRocket();
        if (Math.random() > 0.62) {
          spawnRocket();
        }
      }

      // Maintain gentle golden confetti rain in celebration mode
      if (s.confettiActive && s.confetti.length < 48 && Math.random() < 0.16) {
        spawnConfettiBurst(2);
      }

      // Rockets
      for (let i = s.rockets.length - 1; i >= 0; i -= 1) {
        const r = s.rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.055;

        for (let t = 0; t < r.trail.length; t += 1) {
          const p = r.trail[t];
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 140, ${(t + 1) / (r.trail.length * 1.6)})`;
          ctx.fill();
        }

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y, r.palette, Math.random() > 0.55);
          s.rockets.splice(i, 1);
        }
      }

      // Explosion sparks
      for (let i = s.sparks.length - 1; i >= 0; i -= 1) {
        const sp = s.sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.985;
        sp.vy *= 0.985;
        sp.vy += sp.gravity;
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0) {
          s.sparks.splice(i, 1);
          continue;
        }

        const alpha = sp.flicker ? sp.alpha * (0.65 + 0.35 * Math.random()) : sp.alpha;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Confetti
      for (let i = s.confetti.length - 1; i >= 0; i -= 1) {
        const c = s.confetti[i];
        c.x += c.vx + Math.sin(c.rotation) * 0.4;
        c.y += c.vy;
        c.rotation += c.rotSpeed;

        if (c.y > s.height + 24) {
          s.confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = c.alpha;
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.52);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
});

export default NightSkyCanvas;
