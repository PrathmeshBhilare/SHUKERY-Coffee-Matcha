import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Language } from '../types';
import { COPY, GALLERY_PHOTOS } from '../data/content';

interface GalleryProps {
  lang: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ lang }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const t = COPY[lang].gallery;

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-tile',
        {
          clipPath: 'inset(14% 0% 0% 0% round 1.5rem)',
          y: 26,
          opacity: 0,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.gallery-img',
        { scale: 1.08 },
        {
          scale: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const selectedPhoto =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-20 md:py-28 bg-white border-t border-shukery-espresso/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="space-y-3 max-w-2xl mb-12">
          <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-shukery-caramel">
            {t.eyebrow}
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.03] text-shukery-espresso">
            {t.heading}
          </h2>
          <p className="text-base text-shukery-espresso/75 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="gallery-grid grid grid-cols-1 md:grid-cols-12 auto-rows-[250px] md:auto-rows-[240px] gap-5">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`gallery-tile group relative rounded-3xl overflow-hidden border border-shukery-espresso/12 bg-shukery-cream text-left focus:outline-none focus:ring-2 focus:ring-shukery-espresso ${photo.spanClass}`}
            >
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                loading="lazy"
                className="gallery-img w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
              />

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-shukery-espresso/75 via-shukery-espresso/10 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-shukery-yellow text-shukery-espresso text-[10px] font-bold tracking-[0.15em] uppercase">
                {photo.tag[lang]}
              </div>

              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-shukery-espresso flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                <p className="text-sm font-medium leading-snug">
                  {photo.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-shukery-espresso/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt[lang]}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-shukery-cream rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-shukery-espresso text-white flex items-center justify-center hover:bg-shukery-yellow hover:text-shukery-espresso transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-shukery-espresso flex items-center justify-center max-h-[75vh]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt[lang]}
                  className="max-h-[75vh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_PHOTOS.length) %
                        GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-shukery-espresso flex items-center justify-center hover:bg-shukery-yellow transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-shukery-espresso flex items-center justify-center hover:bg-shukery-yellow transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-4 flex items-center justify-between gap-4 bg-shukery-cream">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-shukery-caramel">
                    {selectedPhoto.tag[lang]}
                  </span>
                  <p className="text-sm sm:text-base font-medium text-shukery-espresso">
                    {selectedPhoto.caption[lang]}
                  </p>
                </div>
                <span className="text-xs font-bold tabular-nums text-shukery-espresso/60 shrink-0">
                  {selectedIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
