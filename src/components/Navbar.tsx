import React, { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ROCHE_CONTACT } from '../data/rocheData';
import { EASE_OUT } from './ScrollChoreography';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 48);
  });

  const navLinks = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Vision', href: '#vision' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Services', href: '#services' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-[#faf7f2]/88 backdrop-blur-md border-b border-[#11100e]/10 text-[#11100e]'
          : 'bg-transparent border-b border-transparent text-[#faf7f2]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        {/* Brand */}
        <a href="#top" className="inline-flex items-baseline gap-2.5 group" data-cursor-label="HOME">
          <span className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
            Roche
          </span>
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em] opacity-75">
            Holidays
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[13px] font-medium tracking-[0.04em] opacity-85 hover:opacity-100 transition-opacity py-1 group"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href={`tel:${ROCHE_CONTACT.primaryPhone.replace(/\s+/g, '')}`}
            className="font-mono-meta text-[11px] tracking-[0.08em] opacity-80 hover:opacity-100 transition-opacity"
          >
            {ROCHE_CONTACT.primaryPhone}
          </a>
          <a
            href="#inquire"
            data-cursor-label="PLAN"
            className={`press-tactile inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.06em] uppercase ${
              scrolled
                ? 'bg-[#11100e] text-[#faf7f2] hover:bg-[#1b365d]'
                : 'bg-[#faf7f2] text-[#11100e] hover:bg-[#f2ece1]'
            }`}
          >
            <span>Plan Your Travel</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-full border border-current/20 press-tactile"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#faf7f2] text-[#11100e] border-b border-[#11100e]/10 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block font-editorial text-2xl py-1 border-b border-[#11100e]/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#inquire"
            onClick={() => setMobileOpen(false)}
            className="press-tactile inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#11100e] text-[#faf7f2] py-3 text-xs font-medium uppercase tracking-[0.12em]"
          >
            Plan Your Travel
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </motion.header>
  );
};
