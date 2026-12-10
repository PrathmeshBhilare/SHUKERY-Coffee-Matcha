import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Language } from './types';
import { gsap, ScrollTrigger, prefersReducedMotion } from './lib/motion';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandTicker } from './components/BrandTicker';
import { BrandStory } from './components/BrandStory';
import { SignatureDrinks } from './components/SignatureDrinks';
import { MenuSection } from './components/MenuSection';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { InstagramSection } from './components/InstagramSection';
import { Footer } from './components/Footer';

export function App() {
  // French is the default website language with instant English toggle
  const [lang, setLang] = useState<Language>('fr');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Route internal hash navigation through Lenis for silky anchor glides
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -72 });
    };

    document.addEventListener('click', handleAnchorClick);

    // Ensure ScrollTrigger positions recalculate cleanly after fonts settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-shukery-cream text-shukery-espresso">
      <IntroCurtain />
      <Navbar lang={lang} onToggleLang={setLang} />
      <main className="flex-1">
        <Hero lang={lang} />
        <BrandTicker lang={lang} />
        <BrandStory lang={lang} />
        <SignatureDrinks lang={lang} />
        <MenuSection lang={lang} />
        <Gallery lang={lang} />
        <Location lang={lang} />
        <InstagramSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

export default App;
