import React from 'react';
import { motion } from 'motion/react';
import { PILLARS } from '../data/rocheData';
import {
  EASE_OUT,
  EditorialLineReveal,
  ParallaxImage,
  ScrollReveal,
} from './ScrollChoreography';

export const ManifestoSection: React.FC = () => {
  return (
    <section id="philosophy" className="relative bg-[#faf7f2] text-[#11100e] py-24 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Part 1: Editorial Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <ScrollReveal y={16}>
              <div className="inline-flex items-center gap-3">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b8925a]">
                  01 / Philosophy
                </span>
                <span className="h-[1px] w-10 bg-[#11100e]/15" />
              </div>
              <p className="mt-4 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#655f56]">
                Curated for Discerning Travellers
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-editorial text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.08] tracking-[-0.02em] font-normal">
              <EditorialLineReveal>
                Travel is more than moving from
              </EditorialLineReveal>
              <EditorialLineReveal delay={0.08}>
                one destination to another. It is
              </EditorialLineReveal>
              <EditorialLineReveal delay={0.16}>
                about <em className="italic text-[#1b365d]">awakening curiosity</em> and
              </EditorialLineReveal>
              <EditorialLineReveal delay={0.24}>
                collecting moments that stay.
              </EditorialLineReveal>
            </h2>

            <ScrollReveal delay={0.2} className="mt-8 max-w-2xl">
              <p className="text-base sm:text-lg text-[#655f56] leading-relaxed">
                At Roche Holidays, we curate bespoke journeys bringing together exceptional
                destinations, remarkable stays, authentic experiences, and seamless service —
                thoughtfully woven around the way you want to travel.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* 4-Pillar Cadence */}
        <div className="mt-20 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={pillar.step}
              delay={idx * 0.08}
              y={24}
              className="group relative pt-6 border-t border-[#11100e]/12"
            >
              <span className="font-mono-meta text-[11px] text-[#b8925a] tracking-[0.18em]">
                {pillar.step}
              </span>
              <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.01em] group-hover:text-[#1b365d] transition-colors duration-300">
                {pillar.verb}
              </h3>
              <p className="mt-2.5 text-sm text-[#655f56] leading-relaxed">
                {pillar.detail}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {/* Part 2: Founder's Vision ("Luxury, Reimagined") */}
        <div
          id="vision"
          className="mt-28 sm:mt-40 pt-20 border-t border-[#11100e]/10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="rounded-2xl overflow-hidden shadow-xl shadow-[#11100e]/8"
            >
              <ParallaxImage
                src="/images/atelier-vision.jpg"
                alt="Travertine balcony overlooking misty Alpine peaks with leather travel journal and brass compass"
                className="aspect-[3/4] w-full"
                speed={36}
              />
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <ScrollReveal y={16}>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b8925a]">
                02 / The Founder&apos;s Vision
              </span>
              <h2 className="mt-3 font-editorial text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.025em]">
                Luxury, <em className="italic font-normal text-[#1b365d]">Reimagined.</em>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="space-y-5 text-base sm:text-lg text-[#655f56] leading-relaxed">
              <p>
                For <strong className="font-medium text-[#11100e]">Aanchal Nagpal</strong>, Founder
                of Roche Holidays, luxury is not about extravagance. It is about accessibility,
                personalisation, thoughtful details, and effortless experiences.
              </p>
              <p>
                With a professional foundation shaped by{' '}
                <strong className="font-medium text-[#11100e]">American Express</strong>, Aanchal
                brings a deep commitment to exceptional service and high standards — crafting
                bespoke journeys shaped around each traveller.
              </p>
            </ScrollReveal>

            <ScrollReveal
              delay={0.18}
              className="relative pl-6 sm:pl-8 border-l-2 border-[#b8925a] py-2"
            >
              <blockquote className="font-editorial italic text-2xl sm:text-3xl leading-[1.25] text-[#11100e]">
                “Luxury should never feel distant. It should feel personal, effortless and entirely
                yours.”
              </blockquote>
              <cite className="mt-3 block not-italic font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#655f56]">
                — Aanchal Nagpal, Founder · Roche Holidays
              </cite>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
