import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EASE_OUT } from './ScrollChoreography';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-scrubbed transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#11100e] text-[#faf7f2] flex flex-col justify-between"
    >
      {/* Parallax Background Media */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-mediterranean.jpg"
          alt="Sun-drenched Mediterranean cliffside terrace overlooking azure sea"
          className="w-full h-full object-cover object-center"
        />
        {/* Layered editorial scrims for crisp typographic legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,16,14,0.52) 0%, rgba(17,16,14,0.22) 45%, rgba(17,16,14,0.72) 100%)',
          }}
        />
      </motion.div>

      {/* Top spacer for fixed navbar */}
      <div className="h-24 relative z-10" />

      {/* Center Editorial Typography */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <span className="h-[1px] w-8 bg-[#b8925a]" />
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.26em] text-[#f2ece1]/90">
            Bespoke Travel Atelier · Mumbai
          </span>
        </motion.div>

        <h1 className="font-editorial font-normal tracking-[-0.03em] leading-[0.92] text-[clamp(3.5rem,9vw,8.25rem)] max-w-5xl">
          <span className="block overflow-hidden">
            <motion.span
              className="block will-change-transform"
              initial={{ y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.18, ease: EASE_OUT }}
            >
              To Travel
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block will-change-transform"
              initial={{ y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.28, ease: EASE_OUT }}
            >
              <em className="italic font-normal text-[#e7d4b5]">is to</em> Live.
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE_OUT }}
          className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
        >
          <p className="md:col-span-6 text-base sm:text-lg text-[#f2ece1]/88 leading-relaxed max-w-xl font-light">
            Journeys beyond the expected. Some journeys take you places; the extraordinary ones
            leave a mark on you.
          </p>

          <div className="md:col-span-6 flex md:justify-end">
            <a
              href="#destinations"
              data-cursor-label="FLY"
              className="press-tactile group inline-flex items-center gap-3 rounded-full bg-[#faf7f2] text-[#11100e] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#e7d4b5]"
            >
              <span>Explore Destinations</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Editorial Coordinates & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.65, ease: EASE_OUT }}
        className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 pb-8 flex items-center justify-between text-xs text-[#f2ece1]/70"
      >
        <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase">
          19.0760° N · 72.8777° E — Curated Worldwide
        </span>

        <a
          href="#philosophy"
          className="inline-flex items-center gap-2 font-mono-meta text-[10px] tracking-[0.2em] uppercase hover:text-[#faf7f2] transition-colors"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};
