import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { DestinationsSection } from './components/DestinationsSection';
import { ServicesSection } from './components/ServicesSection';
import { InquirySection } from './components/InquirySection';
import { AzureHarborFooter } from './components/AzureHarborFooter';
import { PaperPlaneCursor } from './components/PaperPlaneCursor';
import { ScrollCompassBar } from './components/ScrollChoreography';

export function App() {
  const [selectedRegion, setSelectedRegion] = useState('Europe');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#faf7f2] text-[#11100e]">
        <PaperPlaneCursor />
        <ScrollCompassBar />
        <Navbar />
        <main>
          <HeroSection />
          <ManifestoSection />
          <DestinationsSection onSelectDestination={setSelectedRegion} />
          <ServicesSection />
          <InquirySection selectedRegion={selectedRegion} />
        </main>
        <AzureHarborFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
