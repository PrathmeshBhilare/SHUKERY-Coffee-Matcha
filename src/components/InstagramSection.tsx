import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { BUSINESS_INFO, COPY } from '../data/content';

interface InstagramSectionProps {
  lang: Language;
}

const INSTAGRAM_TILES = [
  {
    id: 'ig-1',
    src: '/images/cafe/branded-cup.webp',
    alt: 'Shukery Coffee takeaway cup in Paris',
  },
  {
    id: 'ig-2',
    src: '/images/drinks/iced-matcha-latte.webp',
    alt: 'Iced Matcha Latte at Shukery',
  },
  {
    id: 'ig-3',
    src: '/images/cafe/espresso-machine.webp',
    alt: 'Yellow La Marzocco espresso bar at Shukery',
  },
  {
    id: 'ig-4',
    src: '/images/drinks/strawberry-matcha.webp',
    alt: 'Strawberry Matcha layered drink',
  },
  {
    id: 'ig-5',
    src: '/images/cafe/terrace-window.webp',
    alt: 'Shukery terrace and neon signs on Avenue de l’Opéra',
  },
  {
    id: 'ig-6',
    src: '/images/drinks/classic-cappuccino.webp',
    alt: 'Classic cappuccino in yellow ceramic cup',
  },
];

export const InstagramSection: React.FC<InstagramSectionProps> = ({ lang }) => {
  const t = COPY[lang].instagram;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ig-tile',
        { y: 22, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ig-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-24 bg-white border-t border-shukery-espresso/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-shukery-caramel">
              {t.eyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.03] text-shukery-espresso">
              {t.heading}
            </h2>
            <p className="text-base text-shukery-espresso/75 leading-relaxed">
              {t.description}
            </p>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 self-start md:self-auto px-6 py-4 rounded-full bg-shukery-yellow text-shukery-espresso text-xs font-bold tracking-[0.12em] uppercase border border-shukery-espresso/20 hover:bg-shukery-espresso hover:text-shukery-yellow transition-colors"
          >
            <Instagram className="w-4 h-4" />
            {t.button}
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* 6-Tile Editorial Grid */}
        <div className="ig-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INSTAGRAM_TILES.map((tile) => (
            <a
              key={tile.id}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ig-tile group relative aspect-square rounded-2xl overflow-hidden bg-shukery-cream border border-shukery-espresso/10"
            >
              <img
                src={tile.src}
                alt={tile.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-shukery-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-shukery-yellow text-shukery-espresso flex items-center justify-center shadow-md">
                  <Instagram className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-4 text-xs text-shukery-espresso/55 text-right">
          {t.note} · {BUSINESS_INFO.instagramHandle}
        </p>
      </div>
    </section>
  );
};
