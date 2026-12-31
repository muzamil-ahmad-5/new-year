import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

const COLORS = ['#ff7aa2', '#f7c95c', '#ff9ec4', '#d8a6ff', '#ffe6a3'];

export default function FloatingHearts({ active = false, burstToken = 0 }) {
  const [hearts, setHearts] = useState([]);

  const spawnBatch = (count) => {
    const batch = Array.from({ length: count }, (_, i) => {
      const id = `${Date.now()}-${Math.random()}-${i}`;
      return {
        id,
        left: 6 + Math.random() * 88,
        size: 14 + Math.random() * 18,
        duration: 6.5 + Math.random() * 5,
        drift: `${(Math.random() - 0.5) * 90}px`,
        rot: `${(Math.random() - 0.5) * 44}deg`,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 0.8,
      };
    });
    setHearts((prev) => [...prev.slice(-30), ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 12500);
  };

  useEffect(() => {
    if (!active) return undefined;
    spawnBatch(6);
    const interval = window.setInterval(() => spawnBatch(2), 2600);
    return () => window.clearInterval(interval);
  }, [active]);

  useEffect(() => {
    if (burstToken > 0) spawnBatch(12);
  }, [burstToken]);

  if (hearts.length === 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="animate-float-heart absolute -bottom-8"
          style={{
            left: `${h.left}%`,
            '--heart-duration': `${h.duration}s`,
            '--heart-drift': h.drift,
            '--heart-rot': h.rot,
            animationDelay: `${h.delay}s`,
          }}
        >
          <Heart
            size={h.size}
            fill={h.color}
            color={h.color}
            className="opacity-85 drop-shadow-[0_0_10px_rgba(255,158,196,0.55)]"
          />
        </span>
      ))}
    </div>
  );
}
