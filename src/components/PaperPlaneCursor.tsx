import React, { useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Interactive paper plane cursor with velocity-based banking,
 * a fading flight contrail on canvas, hover micro-labels, and click boost.
 */
export const PaperPlaneCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const planeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateSupport = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      if (active) {
        document.body.classList.add('plane-cursor-active');
      } else {
        document.body.classList.remove('plane-cursor-active');
      }
    };

    updateSupport();
    finePointer.addEventListener('change', updateSupport);
    reducedMotion.addEventListener('change', updateSupport);

    return () => {
      document.body.classList.remove('plane-cursor-active');
      finePointer.removeEventListener('change', updateSupport);
      reducedMotion.removeEventListener('change', updateSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let targetX = width / 2;
    let targetY = height / 2;
    let currentX = targetX;
    let currentY = targetY;
    let currentAngle = -35; // Initial upward-right flight angle
    let bankAngle = 0;
    let boost = 0;
    let visible = false;

    const trail: TrailPoint[] = [];
    const ripples: Ripple[] = [];

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const labeledEl = target.closest('[data-cursor-label]') as HTMLElement | null;
        const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]');
        setCursorLabel(labeledEl?.getAttribute('data-cursor-label') ?? null);
        setIsHoveringInteractive(Boolean(interactiveEl || labeledEl));
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      boost = 1;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.55,
      });
    };

    const onMouseUp = () => {
      setIsPressed(false);
    };

    const onMouseLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    let animId = 0;
    let frameCount = 0;

    const tick = () => {
      frameCount++;
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const speed = Math.hypot(dx, dy);

      // Smooth spring-like follow
      currentX += dx * 0.22;
      currentY += dy * 0.22;
      boost *= 0.88;

      // Update flight heading when moving meaningfully
      if (speed > 0.8) {
        const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        let diff = targetAngle - currentAngle;
        while (diff > 180) diff -= 360;
        while (diff < -180) diff += 360;
        currentAngle += diff * 0.18;
        bankAngle = Math.max(-22, Math.min(22, diff * 0.45));
      } else {
        bankAngle *= 0.9;
      }

      // Add contrail points when moving
      if (visible && speed > 1.5 && frameCount % 2 === 0) {
        trail.push({ x: currentX, y: currentY, age: 0 });
        if (trail.length > 26) trail.shift();
      }

      // Render contrail & click ripples
      if (ctx) {
        ctx.clearRect(0, 0, width, height);

        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            p0.age += 1;
            const life = Math.max(0, 1 - p0.age / 28);
            if (life <= 0) continue;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(184, 146, 90, ${life * 0.35})`;
            ctx.lineWidth = 1.25;
            ctx.setLineDash([3, 4]);
            ctx.stroke();
          }
          ctx.setLineDash([]);
        }

        // Prune aged trail points
        while (trail.length > 0 && trail[0].age >= 28) {
          trail.shift();
        }

        // Click ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += 2.2;
          r.alpha *= 0.91;
          if (r.alpha < 0.02) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(27, 54, 93, ${r.alpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Transform plane element directly on GPU
      if (planeRef.current) {
        const scale = 1 + boost * 0.16;
        planeRef.current.style.opacity = visible ? '1' : '0';
        planeRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${currentAngle}deg) skewY(${bankAngle * 0.25}deg) scale(${scale})`;
      }

      if (labelRef.current) {
        labelRef.current.style.opacity = visible && cursorLabel ? '1' : '0';
        labelRef.current.style.transform = `translate3d(${currentX + 22}px, ${currentY + 18}px, 0) scale(${cursorLabel ? 1 : 0.92})`;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled, cursorLabel]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Paper Plane SVG (points right at 0deg so atan2 aligns nose-first) */}
      <div
        ref={planeRef}
        className="fixed top-0 left-0 -ml-3.5 -mt-3.5 will-change-transform transition-opacity duration-200"
        style={{ opacity: 0 }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className={`transition-transform duration-200 ${
            isPressed ? 'scale-90' : isHoveringInteractive ? 'scale-115' : 'scale-100'
          }`}
          style={{
            filter: 'drop-shadow(0 4px 10px rgba(17, 16, 14, 0.22))',
          }}
        >
          {/* Upper wing */}
          <path
            d="M26 14L3 4L8.5 14H26Z"
            fill={isHoveringInteractive ? '#b8925a' : '#faf7f2'}
            stroke="#11100e"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Lower wing */}
          <path
            d="M26 14L8.5 14L3 24L26 14Z"
            fill={isHoveringInteractive ? '#9d7944' : '#e4dccf'}
            stroke="#11100e"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Center fold shadow */}
          <path
            d="M8.5 14L6 18.8L12.5 14"
            fill="#1b365d"
            fillOpacity="0.25"
          />
        </svg>
      </div>

      {/* Contextual micro-pill */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 will-change-transform transition-[opacity,transform] duration-200"
        style={{ opacity: 0 }}
      >
        {cursorLabel && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#11100e] px-3 py-1 text-[10px] font-mono-meta uppercase tracking-[0.18em] text-[#faf7f2] shadow-lg">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b8925a]" />
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
};
