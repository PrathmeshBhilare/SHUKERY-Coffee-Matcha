import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { COPY, SIGNATURE_DRINKS } from '../data/content';

interface SignatureDrinksProps {
  lang: Language;
}

const formatEuro = (price: number) => `€${price.toFixed(2)}`;

export const SignatureDrinks: React.FC<SignatureDrinksProps> = ({ lang }) => {
  const t = COPY[lang].drinks;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Pinned horizontal scroll reel
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const stage = stageRef.current;
        if (!track || !stage) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - stage.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${Math.max(500, getDistance())}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const step = Math.min(
                SIGNATURE_DRINKS.length,
                Math.max(1, Math.round(self.progress * (SIGNATURE_DRINKS.length - 1)) + 1)
              );
              setActiveIndex(step);
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      // Tablet & Mobile (< 1024px): Clean staggered vertical reveal
      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          '.drink-card',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center bg-white border-y border-shukery-espresso/8 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-shukery-caramel">
              {t.eyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.03] text-shukery-espresso">
              {t.heading}
            </h2>
            <p className="text-sm sm:text-base text-shukery-espresso/75 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-5 self-start md:self-auto">
            {/* Desktop Reel Progress */}
            <div className="hidden lg:flex items-center gap-3">
              <span className="font-editorial text-xs font-bold tabular-nums text-shukery-espresso/75">
                0{activeIndex} / 0{SIGNATURE_DRINKS.length}
              </span>
              <div className="w-24 h-1.5 rounded-full bg-shukery-cream-dark overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-shukery-yellow-deep origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>

            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-shukery-cream border border-shukery-espresso/15 text-xs font-bold tracking-[0.12em] uppercase text-shukery-espresso hover:bg-shukery-yellow transition-colors"
            >
              {t.viewAllMenu}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Horizontal Reel Stage (Desktop) / Responsive Grid (Mobile/Tablet) */}
        <div ref={stageRef} className="w-full overflow-visible">
          <div
            ref={trackRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:w-max lg:gap-7 gap-6 will-change-transform"
          >
            {SIGNATURE_DRINKS.map((drink, idx) => (
              <article
                key={drink.id}
                className="drink-card group rounded-3xl bg-shukery-cream border border-shukery-espresso/10 overflow-hidden flex flex-col hover:border-shukery-espresso/30 transition-colors duration-300 lg:w-[340px] xl:w-[375px] lg:shrink-0"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/4.1] lg:aspect-[4/3.65] overflow-hidden bg-shukery-cream-dark">
                  <img
                    src={drink.image}
                    alt={drink.name[lang]}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-shukery-espresso text-[10px] font-bold tracking-[0.16em] uppercase border border-shukery-espresso/10">
                    {drink.tag[lang]}
                  </span>
                  <span className="hidden lg:inline-flex absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-shukery-espresso/80 text-shukery-cream text-[10px] font-bold tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                {/* Card Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-shukery-espresso">
                        {drink.name[lang]}
                      </h3>
                      {drink.price !== null ? (
                        <span className="shrink-0 font-editorial text-sm sm:text-base font-bold tabular-nums bg-shukery-yellow text-shukery-espresso px-3 py-0.5 rounded-full">
                          {formatEuro(drink.price)}
                        </span>
                      ) : (
                        <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-shukery-caramel">
                          {drink.priceLabel?.[lang]}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-shukery-espresso/75 leading-relaxed">
                      {drink.description[lang]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
