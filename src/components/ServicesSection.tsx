import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/rocheData';
import { EASE_OUT, EditorialLineReveal, ScrollReveal } from './ScrollChoreography';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative bg-[#f2ece1] text-[#11100e] py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            <ScrollReveal y={14}>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#b8925a]">
                04 / Our Services
              </span>
            </ScrollReveal>
            <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.0] tracking-[-0.025em]">
              <EditorialLineReveal>Travel, Thoughtfully</EditorialLineReveal>
              <EditorialLineReveal delay={0.08}>
                <em className="italic font-normal text-[#1b365d]">Curated.</em>
              </EditorialLineReveal>
            </h2>
          </div>

          <ScrollReveal delay={0.14} className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#655f56] leading-relaxed">
              From seamless holiday planning to personalised luxury journeys, we take care of every
              detail so you can simply enjoy the experience.
            </p>
          </ScrollReveal>
        </div>

        {/* Editorial Index Rows */}
        <div className="border-b border-[#11100e]/12">
          {SERVICES.map((service, idx) => (
            <motion.a
              key={service.id}
              href="#inquire"
              data-cursor-label="CURATE"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: Math.min(idx * 0.04, 0.24), ease: EASE_OUT }}
              className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-6 sm:py-7 border-t border-[#11100e]/12 transition-colors duration-300 hover:bg-[#faf7f2]/65 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
            >
              {/* Index & Glyph */}
              <div className="md:col-span-2 flex items-center gap-4">
                <span className="font-mono-meta text-xs text-[#b8925a] tracking-[0.16em]">
                  {service.number}
                </span>
                <span className="text-base text-[#11100e]/45 group-hover:text-[#1b365d] transition-colors">
                  {service.glyph}
                </span>
              </div>

              {/* Service Title */}
              <div className="md:col-span-4">
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.01em] group-hover:translate-x-1 transition-transform duration-300">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-5">
                <p className="text-sm text-[#655f56] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Tag & Arrow */}
              <div className="md:col-span-1 flex items-center justify-between md:justify-end gap-3">
                <span className="md:hidden font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#655f56]">
                  {service.tag}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#11100e]/40 group-hover:text-[#11100e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
