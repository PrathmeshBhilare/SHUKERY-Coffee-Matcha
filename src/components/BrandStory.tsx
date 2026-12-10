import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { COPY } from '../data/content';

interface BrandStoryProps {
  lang: Language;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ lang }) => {
  const t = COPY[lang].story;
  const sectionRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const insetPhotoRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Masked reveal for main photo
      gsap.fromTo(
        mainPhotoRef.current,
        { clipPath: 'inset(12% 0% 0% 0% round 1.5rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: mainPhotoRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Dual-speed vertical parallax between interior counter & espresso inset
      gsap.fromTo(
        mainPhotoRef.current,
        { y: -14 },
        {
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        insetPhotoRef.current,
        { y: 34 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Story copy + highlights stagger
      gsap.fromTo(
        '.story-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-content',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Scrubbed vertical progress hairline beside 01-03 highlights
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-highlights',
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="story" className="py-20 md:py-28 bg-shukery-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interior Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <div
              ref={mainPhotoRef}
              className="relative rounded-3xl overflow-hidden border border-shukery-espresso/15 bg-white shadow-sm aspect-[4/4.5] will-change-transform"
            >
              <img
                src="/images/cafe/counter-interior.webp"
                alt="Intérieur du café Shukery Coffee & Matcha à Paris"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Secondary Inset: Yellow La Marzocco Espresso Machine */}
            <div
              ref={insetPhotoRef}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 w-full sm:w-56 md:w-64 rounded-2xl overflow-hidden border-2 border-shukery-cream shadow-lg bg-white will-change-transform"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/cafe/espresso-machine.webp"
                  alt="Machine espresso La Marzocco jaune chez Shukery"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3.5 py-2 bg-shukery-yellow text-shukery-espresso text-[10px] font-bold tracking-[0.16em] uppercase">
                {t.photoBadge}
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & 3 Highlights */}
          <div className="story-content lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="story-reveal inline-block text-xs font-bold tracking-[0.22em] uppercase text-shukery-caramel">
                {t.eyebrow}
              </span>
              <h2 className="story-reveal font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.03] text-shukery-espresso">
                {t.heading}
              </h2>
              <p className="story-reveal text-base sm:text-lg text-shukery-espresso/80 leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Three Numbered Highlights with scrubbed progress rail */}
            <div className="story-highlights relative pl-5 border-t border-b border-shukery-espresso/12 divide-y divide-shukery-espresso/12">
              {/* Background static track + animated yellow fill */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-shukery-espresso/10" />
              <div
                ref={progressLineRef}
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-shukery-yellow-deep origin-top"
              />

              {t.highlights.map((item) => (
                <div
                  key={item.num}
                  className="story-reveal py-5 flex items-start gap-5 group"
                >
                  <span className="inline-flex items-center justify-center shrink-0 w-10 h-10 rounded-full bg-shukery-yellow text-shukery-espresso font-editorial text-sm font-bold group-hover:bg-shukery-espresso group-hover:text-shukery-yellow transition-colors">
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-shukery-espresso">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-shukery-espresso/75 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
