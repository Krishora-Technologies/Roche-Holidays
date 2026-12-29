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
 * Scroll-scrubbed flight altitude / progress compass indicator on the right edge.
 */
export const ScrollCompassBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const rotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const scaleY = smoothProgress;

  return (
    <div
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3 pointer-events-none select-none"
      aria-hidden="true"
    >
      <motion.svg
        style={{ rotate }}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="text-[#b8925a]"
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M12 2.5L14 12L12 21.5L10 12L12 2.5Z" fill="currentColor" fillOpacity="0.85" />
      </motion.svg>

      <div className="relative h-28 w-[1.5px] bg-[#11100e]/10 overflow-hidden rounded-full">
        <motion.div
          style={{ scaleY, transformOrigin: 'top' }}
          className="absolute inset-0 bg-[#b8925a]"
        />
      </div>

      <span className="font-mono-meta text-[9px] tracking-[0.2em] text-[#655f56] [writing-mode:vertical-rl]">
        ROCHE
      </span>
    </div>
  );
};
