import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Heart, Moon, Sparkles, Sun } from 'lucide-react';
import { AmbientCanvas } from './AmbientCanvas';
import { ROCHE_CONTACT } from '../data/rocheData';
import { EASE_OUT } from './ScrollChoreography';

const AnimatedFooterLink: React.FC<{
  label: string;
  href: string;
  className?: string;
}> = ({ label, href, className = '' }) => (
  <a
    href={href}
    className={`group relative inline-flex items-center gap-1 text-left text-sm transition-all duration-200 cursor-pointer ${className}`}
  >
    <span className="relative">
      {label}
      <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-current transition-all duration-300 group-hover:w-full" />
    </span>
    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-0.5 transition-all duration-200 group-hover:opacity-80 group-hover:translate-x-0 group-hover:translate-y-0" />
  </a>
);

const SocialIconRow: React.FC<{ nightMode: boolean }> = ({ nightMode }) => {
  const styleClass = nightMode
    ? 'border border-white/20 bg-white/10 text-white/85 hover:bg-white/20 hover:border-white/40 hover:text-white hover:-translate-y-0.5'
    : 'border border-stone-300/80 bg-stone-50 text-stone-700 hover:border-stone-800 hover:bg-stone-900 hover:text-white hover:-translate-y-0.5';

  const items = [
    {
      name: 'Instagram',
      href: 'https://rocheholidays.com/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://rocheholidays.com/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://rocheholidays.com/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://rocheholidays.com/',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon points="10 9 16 12 10 15" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex items-center gap-2.5">
      {items.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Roche Holidays on ${item.name}`}
          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer ${styleClass}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

/**
 * Exact Azure Harbor Skyline footer from D:\om\footer-inspo\src\components\footers\Footer04AzureSkyline.tsx,
 * populated with Roche Holidays content and contact details.
 */
export const AzureHarborFooter: React.FC = () => {
  const [nightMode, setNightMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(ROCHE_CONTACT.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      className={`relative overflow-hidden transition-colors duration-500 select-none ${
        nightMode ? 'bg-[#0b132b] text-slate-100' : 'bg-[#fdf8f0] text-stone-900'
      }`}
    >
      {/* Full-Bleed Azure Harbor Skyline Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/assets/footer-04.jpg"
          alt="Azure harbor city skyline and suspension bridge"
          className="w-full h-full object-cover object-bottom transition-all duration-700"
          style={{
            filter: nightMode
              ? 'invert(0.92) hue-rotate(180deg) brightness(0.85) contrast(1.15)'
              : 'none',
          }}
        />
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: nightMode
              ? 'linear-gradient(180deg, rgba(11,19,43,0.92) 0%, rgba(11,19,43,0.78) 45%, rgba(11,19,43,0.18) 78%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(253,248,240,0.93) 0%, rgba(253,248,240,0.82) 45%, rgba(253,248,240,0.18) 78%, transparent 100%)',
          }}
        />
        <AmbientCanvas mode="shimmer" density={26} />
      </div>
      {/* Top Editorial Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 pt-14 pb-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between max-w-xs">
              <a href="#top" className="inline-flex items-baseline gap-2">
                <span
                  className={`font-editorial text-3xl font-semibold tracking-tight ${
                    nightMode ? 'text-white' : 'text-stone-950'
                  }`}
                >
                  Roche
                </span>
                <span
                  className={`font-mono-meta text-[10px] uppercase tracking-[0.22em] ${
                    nightMode ? 'text-slate-300' : 'text-stone-500'
                  }`}
                >
                  Holidays
                </span>
              </a>

              <button
                type="button"
                onClick={() => setNightMode((v) => !v)}
                data-cursor-label={nightMode ? 'DAY' : 'NIGHT'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border transition cursor-pointer ${
                  nightMode
                    ? 'border-blue-400/40 bg-blue-950/60 text-blue-200 hover:bg-blue-900/70'
                    : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                {nightMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                {nightMode ? 'Night Harbor' : 'Day Harbor'}
              </button>
            </div>

            <p
              className={`text-sm leading-relaxed max-w-xs ${
                nightMode ? 'text-slate-300' : 'text-stone-600'
              }`}
            >
              Tailor-made journeys, thoughtfully planned around you. From luxury escapes to
              unforgettable international holidays, crafted around your style.
            </p>

            <SocialIconRow nightMode={nightMode} />
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3.5">
              <h4 className="text-sm font-semibold">Travel Services</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Luxury Holidays', href: '#services' },
                  { label: 'Tailor-Made Holidays', href: '#services' },
                  { label: 'Honeymoon Holidays', href: '#services' },
                  { label: 'Family Holidays', href: '#services' },
                  { label: 'International Holidays', href: '#destinations' },
                  { label: 'Visa Assistance', href: '#services' },
                ].map((item) => (
                  <li key={item.label}>
                    <AnimatedFooterLink
                      label={item.label}
                      href={item.href}
                      className={
                        nightMode
                          ? 'text-slate-300 hover:text-white'
                          : 'text-stone-600 hover:text-stone-950'
                      }
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-sm font-semibold">Explore</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Our Philosophy', href: '#philosophy' },
                  { label: "Founder's Vision", href: '#vision' },
                  { label: 'Destinations', href: '#destinations' },
                  { label: 'Plan Your Travel', href: '#inquire' },
                ].map((item) => (
                  <li key={item.label}>
                    <AnimatedFooterLink
                      label={item.label}
                      href={item.href}
                      className={
                        nightMode
                          ? 'text-slate-300 hover:text-white'
                          : 'text-stone-600 hover:text-stone-950'
                      }
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5 col-span-2 sm:col-span-1">
              <h4 className="text-sm font-semibold">Get In Touch</h4>
              <div className={`space-y-2 text-sm ${nightMode ? 'text-slate-300' : 'text-stone-600'}`}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor-label="COPY"
                  className="inline-flex items-center gap-1.5 font-medium hover:text-blue-600 transition cursor-pointer"
                >
                  <span>{ROCHE_CONTACT.email}</span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-60" />
                  )}
                </button>
                <div className="space-y-0.5">
                  {ROCHE_CONTACT.phones.map((phone) => (
                    <p key={phone}>
                      <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:underline">
                        {phone}
                      </a>
                    </p>
                  ))}
                </div>
                <p className="text-xs leading-relaxed opacity-80">
                  {ROCHE_CONTACT.addressLine1}
                  <br />
                  {ROCHE_CONTACT.addressLine2}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-10 pt-5 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs ${
            nightMode ? 'border-white/10 text-slate-400' : 'border-stone-200 text-stone-500'
          }`}
        >
          <span>© 2026 Roche Holidays. All Rights Reserved.</span>
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            className={`group inline-flex items-center gap-1.5 text-xs transition cursor-pointer ${
              nightMode ? 'text-slate-300' : 'text-stone-600'
            }`}
          >
            <span>Curated with</span>
            <Heart
              className={`w-3.5 h-3.5 text-rose-500 transition-transform duration-300 group-hover:scale-125 ${
                liked ? 'fill-current scale-125' : ''
              }`}
            />
            <span>for discerning travellers</span>
            <Sparkles className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </motion.div>

      {/* Full-Bleed Bottom Skyline Spacer */}
      <div className="relative z-10 h-48 sm:h-56" />
    </footer>
  );
};
