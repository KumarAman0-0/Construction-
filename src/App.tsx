import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/ui/Hero';
import { Certifications } from './components/ui/Certifications';
import { About } from './components/ui/About';
import { Services } from './components/ui/Services';
import { Projects } from './components/ui/Projects';
import { Stats } from './components/ui/Stats';
import { EstimateCalculator } from './components/ui/EstimateCalculator';
import { Gallery } from './components/ui/Gallery';
import { Testimonials } from './components/ui/Testimonials';
import { Contact } from './components/ui/Contact';
import { Footer } from './components/ui/Footer';
import { QuoteModal } from './components/ui/QuoteModal';
import { PageLoader } from './components/ui/PageLoader';
import { SERVICE_OPTIONS } from './data/mockData';
import type { QuotePrefill } from './types';

const STAGE_PROGRESS_MAP: Record<number, number> = {
  1: 0.08,
  2: 0.3,
  3: 0.56,
  4: 0.78,
  5: 1.0,
};

function getStageFromRatio(ratio: number): number {
  if (ratio < 0.2) return 1;
  if (ratio < 0.42) return 2;
  if (ratio < 0.64) return 3;
  if (ratio < 0.84) return 4;
  return 5;
}

export const App: React.FC = () => {
  const [showLoader, setShowLoader] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(STAGE_PROGRESS_MAP[1]);
  const [stage, setStage] = useState<number>(1);
  const [cameraResetSignal, setCameraResetSignal] = useState<number>(0);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill>({
    service: SERVICE_OPTIONS[0].label,
  });

  const heroTrackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const openQuoteModal = useCallback((prefill?: QuotePrefill) => {
    setQuotePrefill({
      service: prefill?.service ?? SERVICE_OPTIONS[0].label,
      area: prefill?.area ?? '',
      summary: prefill?.summary ?? '',
    });
    setQuoteModalOpen(true);
  }, []);

  const handleSelectStage = useCallback((selectedStage: number) => {
    const targetProgress = STAGE_PROGRESS_MAP[selectedStage] ?? 0.5;
    setStage(selectedStage);
    setProgress(targetProgress);
    setCameraResetSignal((prev) => prev + 1);

    const track = heroTrackRef.current;
    if (!track) return;

    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable > 20) {
      const normalizedRatio = Math.min(1, Math.max(0, (targetProgress - 0.06) / 0.94));
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const targetY = trackTop + normalizedRatio * scrollable;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.7 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const syncHeroFromScroll = () => {
      const track = heroTrackRef.current;
      if (!track) return;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 20) return;

      const rect = track.getBoundingClientRect();
      const rawRatio = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextProgress = 0.06 + rawRatio * 0.94;
      setProgress(nextProgress);
      setStage(getStageFromRatio(rawRatio));
    };

    syncHeroFromScroll();
    window.addEventListener('scroll', syncHeroFromScroll, { passive: true });
    window.addEventListener('resize', syncHeroFromScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', syncHeroFromScroll);
      window.removeEventListener('resize', syncHeroFromScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div className="app-root">
      {showLoader && <PageLoader onComplete={handleLoaderComplete} />}

      <Navbar onOpenQuoteModal={() => openQuoteModal()} />

      <main>
        <div ref={heroTrackRef} className="hero-scroll-track" id="home">
          <Hero
            progress={progress}
            stage={stage}
            cameraResetSignal={cameraResetSignal}
            onSelectStage={handleSelectStage}
            onOpenQuoteModal={() => openQuoteModal()}
          />
        </div>

        <Certifications />
        <About />
        <Services onSelectService={(serviceTitle) => openQuoteModal({ service: serviceTitle })} />
        <Projects onOpenQuoteModal={openQuoteModal} />
        <Gallery />
        <Stats />
        <EstimateCalculator onRequestProposal={openQuoteModal} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        prefill={quotePrefill}
      />
    </div>
  );
};

export default App;
