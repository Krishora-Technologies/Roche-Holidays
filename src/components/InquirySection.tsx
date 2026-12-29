import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { DESTINATIONS, ROCHE_CONTACT, SERVICES } from '../data/rocheData';
import { CustomDropdown } from './CustomDropdown';
import { EASE_OUT, EditorialLineReveal, ScrollReveal } from './ScrollChoreography';

interface InquirySectionProps {
  selectedRegion: string;
}

export const InquirySection: React.FC<InquirySectionProps> = ({ selectedRegion }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState(selectedRegion || 'Europe');
  const [journeyStyle, setJourneyStyle] = useState('Luxury Holidays');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedRegion) {
      setRegion(selectedRegion);
      setSubmitted(false);
    }
  }, [selectedRegion]);

  const regionOptions = DESTINATIONS.map((d) => ({
    value: d.region,
    label: d.region,
    meta: d.countries.slice(0, 3).join(', '),
  }));

  const serviceOptions = SERVICES.map((s) => ({
    value: s.title,
    label: s.title,
    meta: s.tag,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="inquire"
      className="relative bg-[#faf7f2] text-[#11100e] py-28 sm:py-36 border-b border-[#11100e]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal y={14}>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#b8925a]">
                05 / Private Consultation
              </span>
              <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.025em]">
                <EditorialLineReveal>Plan Your Dream</EditorialLineReveal>
                <EditorialLineReveal delay={0.08}>
                  <em className="italic font-normal text-[#1b365d]">Destination.</em>
                </EditorialLineReveal>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <p className="text-base text-[#655f56] leading-relaxed">
                Tailor-made journeys, thoughtfully planned around you. Share your vision and our
                Mumbai travel atelier will craft a bespoke itinerary.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.18} className="space-y-4 pt-4 border-t border-[#11100e]/10 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#b8925a] mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#655f56]">
                    Direct Concierge
                  </p>
                  <p className="font-medium">{ROCHE_CONTACT.phones.join(' · ')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#b8925a] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#655f56]">
                    Email
                  </p>
                  <a
                    href={`mailto:${ROCHE_CONTACT.email}`}
                    className="font-medium hover:text-[#1b365d] transition-colors"
                  >
                    {ROCHE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#b8925a] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#655f56]">
                    Mumbai Studio
                  </p>
                  <p className="text-[#655f56] leading-relaxed">
                    {ROCHE_CONTACT.addressLine1} {ROCHE_CONTACT.addressLine2}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Consultation Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="lg:col-span-7 bg-[#f2ece1]/75 border border-[#11100e]/10 rounded-3xl p-7 sm:p-10"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#1b365d] mx-auto" />
                <h3 className="font-editorial text-3xl font-normal">
                  Your Journey Brief Is Received
                </h3>
                <p className="text-sm text-[#655f56] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-medium text-[#11100e]">{name}</span>. Our travel
                  curators will reach out to you on{' '}
                  <span className="font-medium text-[#11100e]">{phone}</span> regarding your{' '}
                  <span className="font-medium text-[#11100e]">{journeyStyle}</span> escape to{' '}
                  <span className="font-medium text-[#11100e]">{region}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setBrief('');
                  }}
                  className="press-tactile mt-4 inline-flex items-center gap-2 rounded-full border border-[#11100e]/20 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#11100e] hover:text-[#faf7f2]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="rh-name"
                      className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#655f56]"
                    >
                      Your Name
                    </label>
                    <input
                      id="rh-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full bg-transparent border-b border-[#11100e]/25 py-3 text-base text-[#11100e] placeholder:text-[#655f56]/50 focus:outline-none focus:border-[#11100e] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="rh-phone"
                      className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#655f56]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="rh-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="w-full bg-transparent border-b border-[#11100e]/25 py-3 text-base text-[#11100e] placeholder:text-[#655f56]/50 focus:outline-none focus:border-[#11100e] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <CustomDropdown
                    label="Destination Region"
                    value={region}
                    options={regionOptions}
                    onChange={setRegion}
                  />

                  <CustomDropdown
                    label="Journey Style"
                    value={journeyStyle}
                    options={serviceOptions}
                    onChange={setJourneyStyle}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="rh-brief"
                    className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#655f56]"
                  >
                    Brief Us On Your Requirements
                  </label>
                  <textarea
                    id="rh-brief"
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Preferred dates, travellers, pace, or special celebration..."
                    className="w-full bg-transparent border-b border-[#11100e]/25 py-3 text-base text-[#11100e] placeholder:text-[#655f56]/50 focus:outline-none focus:border-[#11100e] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#655f56]">
                    One-to-One Personalised Planning
                  </span>
                  <button
                    type="submit"
                    data-cursor-label="SEND"
                    className="press-tactile group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#11100e] text-[#faf7f2] px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#1b365d]"
                  >
                    <span>Begin Your Journey</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
