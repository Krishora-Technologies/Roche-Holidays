import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * GPU-composited scroll entrance using transform & opacity.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 28,
  duration = 0.72,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface EditorialLineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Masked editorial typography reveal — slides text up cleanly from an overflow mask.
 */
export const EditorialLineReveal: React.FC<EditorialLineRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '108%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  children?: React.ReactNode;
}

/**
 * Scroll-scrubbed parallax container for editorial photography.
 */
export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 42,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        loading="lazy"
      />
      {children}
    </div>
  );
};

/**
 * Custom interactive scrollbar & flight altitude compass indicator on the right edge.
 * Replaces the hidden native browser scrollbar with click-to-jump navigation.
 */
export const ScrollCompassBar: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const rotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const scaleY = smoothProgress;

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-3 select-none"
      aria-label="Page scroll progress"
    >
      <motion.svg
        style={{ rotate }}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="text-[#b8925a] pointer-events-none"
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
        <path d="M12 2.5L14 12L12 21.5L10 12L12 2.5Z" fill="currentColor" fillOpacity="0.9" />
      </motion.svg>

      <div
        ref={trackRef}
        onClick={handleTrackClick}
        data-cursor-label="SCROLL"
        className="relative h-36 w-3 flex justify-center cursor-pointer group"
      >
        <div className="relative h-full w-[2.5px] bg-[#b8925a]/25 overflow-hidden rounded-full group-hover:w-[4px] transition-all duration-200">
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute inset-0 bg-[#b8925a] rounded-full"
          />
        </div>
      </div>

      <span className="font-mono-meta text-[9px] tracking-[0.2em] text-[#b8925a] [writing-mode:vertical-rl] pointer-events-none">
        ROCHE
      </span>
    </div>
  );
};
