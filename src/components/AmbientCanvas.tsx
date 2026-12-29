import React, { useEffect, useRef } from 'react';

export type AmbientMode = 'fireflies' | 'stars' | 'petals' | 'shimmer' | 'sparks';

interface AmbientCanvasProps {
  mode: AmbientMode;
  className?: string;
  density?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

export const AmbientCanvas: React.FC<AmbientCanvasProps> = ({
  mode,
  className = '',
  density = 28,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: density }, () => ({
      x: Math.random() * (width || 800),
      y: Math.random() * (height || 400),
      vx: (Math.random() - 0.5) * (mode === 'petals' ? 0.6 : 0.35),
      vy:
        mode === 'petals'
          ? 0.35 + Math.random() * 0.45
          : mode === 'sparks'
          ? -(0.25 + Math.random() * 0.45)
          : (Math.random() - 0.5) * 0.25,
      r: mode === 'stars' ? 1 + Math.random() * 1.4 : 1.5 + Math.random() * 2.5,
      alpha: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
    }));

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      };
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    let t = 0;
    const draw = () => {
      t += 0.02;
      ctx.clearRect(0, 0, width, height);

      const m = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(t + p.phase) * 0.12;
        p.y += p.vy;

        if (m.active) {
          const dx = m.x - p.x;
          const dy = m.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            if (mode === 'fireflies') {
              p.x += (dx / dist) * 0.65;
              p.y += (dy / dist) * 0.65;
            } else if (mode === 'petals' || mode === 'sparks') {
              p.x -= (dx / dist) * 0.8;
              p.y -= (dy / dist) * 0.4;
            } else if (mode === 'stars') {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = `rgba(224, 231, 255, ${(1 - dist / 140) * 0.35})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const pulse = 0.55 + 0.45 * Math.sin(t * 1.5 + p.phase);

        ctx.beginPath();
        if (mode === 'shimmer') {
          ctx.rect(p.x, p.y, p.r * 4, 1.4);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * pulse * 0.55})`;
          ctx.fill();
        } else if (mode === 'stars') {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * pulse})`;
          ctx.fill();
        } else {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * pulse * 0.45})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [mode, density]);

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 w-full h-full ${className}`} />;
};
