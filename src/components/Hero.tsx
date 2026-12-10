import React, { useEffect, useRef } from 'react';
import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { COPY } from '../data/content';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = COPY[lang].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const storefrontImgRef = useRef<HTMLImageElement>(null);
  const cupCardRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Initial entrance choreographed to peak right as the 0.8s IntroCurtain lifts
      const tl = gsap.timeline({ delay: 0.56 });

      tl.fromTo(
        '.hero-line',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power4.out',
        }
      )
        .fromTo(
          '.hero-fade',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .fromTo(
          frameRef.current,
          { clipPath: 'inset(10% 0% 0% 0% round 1.5rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
            duration: 0.85,
            ease: 'power3.out',
          },
          '-=0.65'
        )
        .fromTo(
          storefrontImgRef.current,
          { scale: 1.1 },
          { scale: 1, duration: 1.05, ease: 'power3.out' },
          '<'
        )
        .fromTo(
          cupCardRef.current,
          { y: 36, opacity: 0, rotate: -6 },
          { y: 0, opacity: 1, rotate: -2, duration: 0.7, ease: 'power3.out' },
          '-=0.6'
        )
        .fromTo(
          stampRef.current,
          { scale: 0.7, opacity: 0, rotate: -10 },
          { scale: 1, opacity: 1, rotate: 12, duration: 0.55, ease: 'back.out(1.6)' },
          '-=0.5'
        );

      // Scroll-driven depth parallax
      gsap.to(storefrontImgRef.current, {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(cupCardRef.current, {
        y: -48,
        rotate: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(stampRef.current, {
        y: -26,
        rotate: 38,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-shukery-yellow overflow-hidden border-b border-shukery-espresso/10"
    >
      {/* Subtle architectural background grid accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#22201C 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-16 md:pb-20 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6 md:space-y-7">
            {/* Address & Rating Pills */}
            <div className="hero-fade flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 bg-shukery-cream text-shukery-espresso text-xs font-semibold px-3.5 py-1.5 rounded-full border border-shukery-espresso/15">
                <MapPin className="w-3.5 h-3.5 text-shukery-caramel" />
                {t.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/90 text-shukery-espresso text-xs font-semibold px-3.5 py-1.5 rounded-full border border-shukery-espresso/10">
                <Star className="w-3.5 h-3.5 fill-shukery-yellow-deep text-shukery-espresso" />
                {t.ratingBadge}
              </span>
            </div>

            {/* Expressive Masked Headline */}
            <div className="space-y-3">
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.55rem] xl:text-[4rem] font-bold tracking-[-0.03em] leading-[1.02] text-shukery-espresso">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">{t.headlineLine1}</span>
                </span>
                <span className="block overflow-hidden pt-1">
                  <span className="hero-line inline-block bg-shukery-espresso text-shukery-yellow px-3 py-1 rounded-xl">
                    {t.headlineLine2}
                  </span>
                </span>
              </h1>
              <p className="hero-fade text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-shukery-espresso/70 pt-1">
                {t.subtitleQuote}
              </p>
            </div>

            {/* Description */}
            <p className="hero-fade text-base sm:text-lg text-shukery-espresso/90 max-w-xl leading-relaxed font-medium">
              {t.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-fade flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#menu"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-shukery-espresso text-shukery-cream text-xs sm:text-sm font-bold tracking-[0.12em] uppercase hover:bg-white hover:text-shukery-espresso transition-all duration-200 shadow-sm"
              >
                {t.ctaPrimary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-shukery-cream text-shukery-espresso text-xs sm:text-sm font-bold tracking-[0.12em] uppercase border border-shukery-espresso/20 hover:bg-white transition-colors duration-200"
              >
                {t.ctaSecondary}
              </a>
            </div>

            {/* Opening Hours Footnote */}
            <div className="hero-fade pt-2 flex items-center gap-2.5 text-xs sm:text-sm text-shukery-espresso/85 font-medium">
              <Clock className="w-4 h-4 shrink-0" />
              <span>
                <strong className="font-bold">{t.hoursLabel} :</strong> {t.hoursValue}
              </span>
            </div>
          </div>

          {/* Right Editorial Photo Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Storefront Card */}
              <div
                ref={frameRef}
                className="relative rounded-3xl overflow-hidden border-2 border-shukery-espresso bg-shukery-cream shadow-[0_24px_60px_-15px_rgba(34,32,28,0.28)] aspect-[4/4.4] sm:aspect-[5/5.2]"
              >
                <img
                  ref={storefrontImgRef}
                  src="/images/cafe/storefront.webp"
                  alt="Shukery Coffee & Matcha — 18 Avenue de l'Opéra, Paris"
                  className="w-full h-full object-cover object-center will-change-transform"
                />
                <div className="absolute bottom-4 left-4 bg-shukery-cream/95 backdrop-blur-sm text-shukery-espresso px-3.5 py-2 rounded-full border border-shukery-espresso/15 text-xs font-semibold">
                  {t.storefrontCaption}
                </div>
              </div>

              {/* Overlapping Branded Takeaway Cup Card */}
              <div
                ref={cupCardRef}
                className="hidden sm:block absolute -bottom-6 -left-6 md:-left-10 w-44 md:w-52 rounded-2xl overflow-hidden border-2 border-shukery-espresso bg-white shadow-xl will-change-transform"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src="/images/cafe/branded-cup.webp"
                    alt="Gobelet signature Shukery Coffee"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 bg-shukery-espresso text-shukery-yellow text-[11px] font-bold tracking-[0.12em] uppercase text-center">
                  {t.cupCaption}
                </div>
              </div>

              {/* Small Floating Stamp */}
              <div
                ref={stampRef}
                className="hidden md:flex absolute -top-4 -right-4 w-24 h-24 rounded-full bg-shukery-cream border-2 border-shukery-espresso items-center justify-center text-center p-2 shadow-md will-change-transform"
              >
                <span className="font-wordmark text-[10px] leading-tight tracking-wider text-shukery-espresso uppercase">
                  Opéra
                  <br />
                  Paris 1er
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
