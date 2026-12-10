import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { BUSINESS_INFO, COPY } from '../data/content';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = COPY[lang].footer;
  const nav = COPY[lang].nav;
  const loc = COPY[lang].location;
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-tagline',
        { yPercent: 60, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-shukery-espresso text-shukery-cream pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Editorial Statement */}
        <div className="pb-12 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="overflow-hidden">
            <p className="footer-tagline font-wordmark text-2xl sm:text-4xl lg:text-5xl tracking-tight text-shukery-yellow leading-[1.05]">
              {t.tagline}
            </p>
          </div>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full border border-white/20 text-xs font-bold tracking-[0.14em] uppercase hover:bg-shukery-yellow hover:text-shukery-espresso hover:border-shukery-yellow transition-colors"
          >
            <Instagram className="w-4 h-4" />
            {BUSINESS_INFO.instagramHandle}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Multi-column Info */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="bg-shukery-yellow text-shukery-espresso font-wordmark text-sm px-3 py-1 rounded-full">
                SHUKERY
              </span>
              <span className="font-editorial text-xs font-bold tracking-[0.18em] uppercase text-white/80">
                Coffee &amp; Matcha
              </span>
            </div>
            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              {t.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-shukery-yellow">
              {t.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#home" className="hover:text-shukery-yellow transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-shukery-yellow transition-colors">
                  {nav.story}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-shukery-yellow transition-colors">
                  {nav.menu}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-shukery-yellow transition-colors">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-shukery-yellow transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4 space-y-3 text-sm text-white/80">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-shukery-yellow">
              {t.visitTitle}
            </h3>
            <div className="space-y-2.5">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-shukery-yellow transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-shukery-yellow" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-shukery-yellow transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-shukery-yellow" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <div className="pt-2 text-xs text-white/70 space-y-1">
                <p>
                  {loc.weekdays} : <span className="text-white font-semibold">{loc.weekdaysHours}</span>
                </p>
                <p>
                  {loc.weekends} : <span className="text-white font-semibold">{loc.weekendsHours}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. {t.rights}
          </p>
          <p>18 Avenue de l&apos;Opéra · 75001 Paris</p>
        </div>
      </div>
    </footer>
  );
};
