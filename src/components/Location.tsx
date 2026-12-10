import React, { useEffect, useRef } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, Phone, Star } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { BUSINESS_INFO, COPY } from '../data/content';

interface LocationProps {
  lang: Language;
}

export const Location: React.FC<LocationProps> = ({ lang }) => {
  const t = COPY[lang].location;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.location-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-20 md:py-28 bg-shukery-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Details & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="location-reveal space-y-4">
              <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-shukery-caramel">
                {t.eyebrow}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.03] text-shukery-espresso">
                {t.heading}
              </h2>
              <p className="text-base text-shukery-espresso/80 leading-relaxed">
                {t.description}
              </p>

              {/* Rating & Price Pill */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border border-shukery-espresso/12 text-xs font-semibold text-shukery-espresso">
                  <Star className="w-3.5 h-3.5 fill-shukery-yellow text-shukery-espresso" />
                  {BUSINESS_INFO.rating}/5 ·{' '}
                  {lang === 'fr'
                    ? `${BUSINESS_INFO.reviewCount} avis`
                    : `${BUSINESS_INFO.reviewCountEn} reviews`}
                </span>
                <span className="inline-flex items-center bg-shukery-yellow/70 px-3.5 py-1.5 rounded-full text-xs font-semibold text-shukery-espresso">
                  {t.priceLabel}
                </span>
              </div>
            </div>

            {/* Info Card */}
            <div className="location-reveal rounded-3xl bg-white border border-shukery-espresso/12 p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-shukery-yellow flex items-center justify-center shrink-0 text-shukery-espresso">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-shukery-caramel">
                    {t.addressLabel}
                  </p>
                  <p className="font-editorial text-lg font-bold text-shukery-espresso mt-0.5">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-sm text-shukery-espresso/75">
                    {BUSINESS_INFO.postalCity}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-shukery-espresso/10">
                <div className="w-10 h-10 rounded-full bg-shukery-cream flex items-center justify-center shrink-0 text-shukery-espresso border border-shukery-espresso/10">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-shukery-caramel">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-editorial text-lg font-bold text-shukery-espresso hover:text-shukery-caramel transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-shukery-espresso/10">
                <div className="w-10 h-10 rounded-full bg-shukery-cream flex items-center justify-center shrink-0 text-shukery-espresso border border-shukery-espresso/10">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="flex-1 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-shukery-caramel">
                    {t.hoursLabel}
                  </p>
                  <div className="flex justify-between text-sm text-shukery-espresso">
                    <span className="font-medium">{t.weekdays}</span>
                    <span className="font-bold tabular-nums">{t.weekdaysHours}</span>
                  </div>
                  <div className="flex justify-between text-sm text-shukery-espresso">
                    <span className="font-medium">{t.weekends}</span>
                    <span className="font-bold tabular-nums">{t.weekendsHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="location-reveal flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-shukery-espresso text-shukery-yellow text-xs font-bold tracking-[0.12em] uppercase hover:bg-shukery-yellow hover:text-shukery-espresso border border-shukery-espresso transition-colors"
              >
                {t.directionsBtn}
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-shukery-espresso text-xs font-bold tracking-[0.12em] uppercase border border-shukery-espresso/20 hover:bg-shukery-yellow transition-colors"
              >
                <Phone className="w-4 h-4" />
                {t.callBtn}
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @shukerycoffee"
                className="inline-flex items-center justify-center w-12 h-12 sm:w-auto sm:px-4 rounded-full bg-white text-shukery-espresso border border-shukery-espresso/20 hover:bg-shukery-yellow transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Map */}
          <div className="location-reveal lg:col-span-7 flex flex-col gap-5">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[460px] rounded-3xl overflow-hidden border border-shukery-espresso/15 bg-white shadow-sm">
              <iframe
                title="Shukery Coffee & Matcha — 18 Avenue de l'Opéra, Paris"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="w-full h-full min-h-[360px] lg:min-h-[460px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 right-4 sm:right-auto inline-flex items-center justify-between gap-4 bg-shukery-espresso text-shukery-cream px-5 py-3 rounded-2xl shadow-lg hover:bg-shukery-yellow hover:text-shukery-espresso transition-colors"
              >
                <div>
                  <p className="font-wordmark text-xs tracking-wider uppercase">
                    SHUKERY COFFEE &amp; MATCHA
                  </p>
                  <p className="text-xs opacity-85">
                    18 Avenue de l&apos;Opéra, 75001 Paris
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
