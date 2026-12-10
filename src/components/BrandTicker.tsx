import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';

interface BrandTickerProps {
  lang: Language;
}

const ITEMS_FR = [
  'CAFÉ DE SPÉCIALITÉ',
  'MATCHA CÉRÉMONIEL',
  "18 AVENUE DE L'OPÉRA",
  'PÂTISSERIES MAISON',
  'GOOD COFFEE. GOOD MATCHA. GOOD DAYS.',
];

const ITEMS_EN = [
  'SPECIALTY COFFEE',
  'CEREMONIAL MATCHA',
  "18 AVENUE DE L'OPÉRA",
  'FRESHLY BAKED TREATS',
  'GOOD COFFEE. GOOD MATCHA. GOOD DAYS.',
];

export const BrandTicker: React.FC<BrandTickerProps> = ({ lang }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
      });

      let resetCall: gsap.core.Tween | null = null;

      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const boost = gsap.utils.clamp(1, 3.2, 1 + velocity / 900);
          tween.timeScale(boost);
          resetCall?.kill();
          resetCall = gsap.to(tween, {
            timeScale: 1,
            duration: 0.65,
            ease: 'power2.out',
          });
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const items = lang === 'fr' ? ITEMS_FR : ITEMS_EN;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={wrapperRef}
      className="bg-shukery-espresso text-shukery-yellow py-3.5 overflow-hidden border-b border-shukery-espresso select-none"
      aria-hidden="true"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center shrink-0">
            <span className="font-editorial text-xs sm:text-sm font-bold tracking-[0.2em] uppercase px-6 whitespace-nowrap">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-shukery-cream/40 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
