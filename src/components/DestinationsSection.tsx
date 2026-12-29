import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { DESTINATIONS, type DestinationRegion } from '../data/rocheData';

interface DestinationsSectionProps {
  onSelectDestination: (regionName: string) => void;
}

interface FullscreenChapterProps {
  dest: DestinationRegion;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onChoose: (dest: DestinationRegion) => void;
}

/**
 * Single full-screen destination chapter inside the sticky viewport.
 * Scroll timeline per chapter [start -> end]:
 *   1. Image fades/scales in first
 *   2. Monumental text rises behind the foreground horizon + details appear
 *   3. Holds briefly, then crossfades cleanly to the next destination
 */
const FullscreenChapter: React.FC<FullscreenChapterProps> = ({
  dest,
  index,
  total,
  progress,
  onChoose,
}) => {
  const seg = 1 / total;
  const start = index * seg;
  const end = (index + 1) * seg;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  // Image visibility & subtle Ken Burns scale
  const imgOpacity = useTransform(
    progress,
    isFirst
      ? [0, end - seg * 0.14, end]
      : isLast
      ? [start - seg * 0.12, start + seg * 0.06, 1]
      : [start - seg * 0.12, start + seg * 0.06, end - seg * 0.14, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const imgScale = useTransform(progress, [start, end], [1.06, 1.0]);

  // True scroll-scrubbed handwriting:
  // 1. Trace cursive letter strokes with strokeDashoffset (900 -> 0)
  // 2. Fill solid white cursive letters (fillOpacity 0 -> 1) as the stroke completes
  const strokeOffset = useTransform(
    progress,
    [start, start + seg * 0.12, start + seg * 0.46, end],
    [900, 900, 0, 0]
  );

  const fillOpacity = useTransform(
    progress,
    [start, start + seg * 0.32, start + seg * 0.50, end],
    [0, 0, 1, 1]
  );

  const textY = useTransform(
    progress,
    [start, start + seg * 0.12, start + seg * 0.48, end - seg * 0.1, end],
    [16, 16, 0, 0, -16]
  );

  const textOpacity = useTransform(
    progress,
    [start, start + seg * 0.12, start + seg * 0.18, end - seg * 0.16, end - seg * 0.04],
    [0, 0, 1, 1, 0]
  );

  // Editorial caption & CTA appear right after the monumental title rises
  const infoOpacity = useTransform(
    progress,
    [start, start + seg * 0.34, start + seg * 0.55, end - seg * 0.18, end - seg * 0.05],
    [0, 0, 1, 1, 0]
  );

  const infoY = useTransform(
    progress,
    [start + seg * 0.34, start + seg * 0.55, end - seg * 0.15, end],
    [28, 0, 0, -16]
  );

  return (
    <motion.div
      style={{ opacity: imgOpacity }}
      className="absolute inset-0 w-full h-full will-change-[opacity]"
    >
      {/* LAYER 1: Full-screen Backplate Photograph */}
      <motion.div style={{ scale: imgScale }} className="absolute inset-0 will-change-transform">
        <img
          src={dest.image}
          alt={`${dest.region} — ${dest.headline}`}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,16,14,0.48) 0%, rgba(17,16,14,0.18) 45%, rgba(17,16,14,0.78) 100%)',
          }}
        />
      </motion.div>

      {/* LAYER 2: True Scroll-Scrubbed Cursive Stroke-Draw Handwriting (Centered & Solid) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none select-none will-change-transform px-4 sm:px-8"
      >
        <svg
          viewBox="0 0 1200 280"
          className="w-full max-w-6xl overflow-visible"
          style={{
            filter: 'drop-shadow(0 12px 32px rgba(0, 0, 0, 0.65))',
          }}
        >
          <motion.text
            x="50%"
            y="58%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="capitalize"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="900"
            style={{
              strokeDashoffset: strokeOffset,
              fillOpacity,
              fontFamily: "'Dancing Script', cursive",
              fontWeight: 700,
              fontSize: '185px',
            }}
          >
            {dest.displayWord.toLowerCase()}
          </motion.text>
        </svg>
      </motion.div>

      {/* LAYER 3: Foreground Photographic Horizon Overlay */}
      <motion.div
        style={{ scale: imgScale }}
        className="absolute inset-0 z-20 pointer-events-none will-change-transform"
      >
        <img
          src={dest.image}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, transparent 56%, rgba(0,0,0,0.86) 68%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, transparent 56%, rgba(0,0,0,0.86) 68%, black 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[50%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,16,14,0) 0%, rgba(17,16,14,0.68) 65%, rgba(17,16,14,0.92) 100%)',
          }}
        />
      </motion.div>

      {/* LAYER 4: Editorial Destination Details & CTA */}
      <motion.div
        style={{ opacity: infoOpacity, y: infoY }}
        className="absolute inset-x-0 bottom-10 sm:bottom-14 z-30 max-w-7xl mx-auto px-6 sm:px-10 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b8925a]">
                {dest.number} / {dest.region}
              </span>
              <span className="h-[1px] w-6 bg-white/25" />
              <span className="font-mono-meta text-[10px] tracking-[0.16em] text-[#f2ece1]/70">
                {dest.coordinates}
              </span>
            </div>

            <h3 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#faf7f2]">
              {dest.headline}
            </h3>

            <p className="text-sm sm:text-base text-[#f2ece1]/80 leading-relaxed max-w-xl">
              {dest.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
            <div className="flex flex-wrap lg:justify-end gap-2">
              {dest.countries.map((country) => (
                <span
                  key={country}
                  className="font-mono-meta text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-[#f2ece1]/90 border border-white/12"
                >
                  {country}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onChoose(dest)}
              data-cursor-label="EXPLORE"
              className="press-tactile group inline-flex items-center gap-3 rounded-full bg-[#faf7f2] text-[#11100e] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#e7d4b5]"
            >
              <span>Curate {dest.region}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onSelectDestination,
}) => {
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const visibleDestinations = showAll ? DESTINATIONS : DESTINATIONS.slice(0, 3);

  const handleChoose = (dest: DestinationRegion) => {
    onSelectDestination(dest.region);
    const el = document.getElementById('inquire');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToChapter = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = top + (index / visibleDestinations.length + 0.06) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="destinations"
      ref={containerRef}
      className="relative bg-[#11100e] text-[#faf7f2]"
      style={{ height: `${visibleDestinations.length * 105}vh` }}
    >
      {/* Sticky Full-Screen Viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Top Editorial Header Bar */}
        <div className="absolute top-24 inset-x-0 z-30 max-w-7xl mx-auto px-6 sm:px-10 flex flex-wrap items-center justify-between gap-4 pointer-events-none">
          <div>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#b8925a]">
              03 / Our Destinations
            </span>
            <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#faf7f2]">
              Where Will You <em className="italic text-[#e7d4b5]">Go Next?</em>
            </h2>
          </div>

          {/* Interactive Chapter Quick-Jump Pills + Explore More */}
          <div className="flex items-center gap-2.5 pointer-events-auto">
            <div className="hidden md:flex items-center gap-1.5 bg-[#11100e]/55 backdrop-blur-md p-1.5 rounded-full border border-white/10">
              {visibleDestinations.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  data-cursor-label="JUMP"
                  className="press-tactile px-3 py-1 rounded-full font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#f2ece1]/80 hover:text-[#11100e] hover:bg-[#faf7f2] transition-colors"
                >
                  {d.number}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              data-cursor-label={showAll ? 'LESS' : 'MORE'}
              className="press-tactile inline-flex items-center gap-1.5 rounded-full bg-[#b8925a] text-[#11100e] px-4 py-2 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-[#e7d4b5] transition-colors shadow-lg"
            >
              <Plus className={`w-3.5 h-3.5 transition-transform duration-300 ${showAll ? 'rotate-45' : ''}`} />
              <span>{showAll ? 'Show 3 Regions' : `Explore More (${DESTINATIONS.length - 3})`}</span>
            </button>
          </div>
        </div>

        {/* Full-Screen Scroll-Driven Chapters */}
        {visibleDestinations.map((dest, index) => (
          <FullscreenChapter
            key={dest.id}
            dest={dest}
            index={index}
            total={visibleDestinations.length}
            progress={scrollYProgress}
            onChoose={handleChoose}
          />
        ))}
      </div>
    </section>
  );
};
