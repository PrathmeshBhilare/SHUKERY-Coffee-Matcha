import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from '../lib/motion';
import { Language, MenuCategoryId } from '../types';
import { COPY, MENU_CATEGORIES } from '../data/content';

interface MenuSectionProps {
  lang: Language;
}

const formatPrice = (price: number) => `€${price.toFixed(2)}`;

export const MenuSection: React.FC<MenuSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('CAFE');
  const t = COPY[lang].menu;

  useEffect(() => {
    // Recalculate downstream ScrollTrigger positions whenever category list height changes
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);
    return () => window.clearTimeout(timer);
  }, [activeCategory]);

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0];

  return (
    <section id="menu" className="py-20 md:py-28 bg-shukery-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-shukery-caramel">
              {t.eyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.03] text-shukery-espresso">
              {t.heading}
            </h2>
            <p className="text-base text-shukery-espresso/80 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Personalisation Pill */}
          <div className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-shukery-yellow border border-shukery-espresso/15 self-start lg:self-auto">
            <Sparkles className="w-4 h-4 text-shukery-espresso shrink-0" />
            <div className="text-xs sm:text-sm text-shukery-espresso">
              <span className="font-bold tracking-wider uppercase mr-2">
                {t.personalisationTitle} :
              </span>
              <span className="font-medium">{t.personalisationText}</span>
              <span className="ml-2 font-editorial font-bold tabular-nums bg-shukery-espresso text-shukery-yellow px-2 py-0.5 rounded-full text-xs">
                {t.personalisationPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Category Tabs with Shared Sliding Pill */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`relative shrink-0 px-5 py-3 rounded-full font-editorial text-xs sm:text-sm font-bold tracking-[0.12em] uppercase transition-colors duration-200 border ${
                  isActive
                    ? 'text-shukery-yellow border-shukery-espresso'
                    : 'bg-white text-shukery-espresso/80 border-shukery-espresso/12 hover:border-shukery-espresso/40 hover:text-shukery-espresso'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-shukery-espresso shadow-sm"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Menu Board */}
        <div className="rounded-3xl bg-white border border-shukery-espresso/12 p-6 sm:p-10 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-shukery-espresso/12">
                <div className="flex items-center gap-3">
                  <h3 className="font-wordmark text-2xl sm:text-3xl text-shukery-espresso tracking-tight">
                    {currentCategory.label}
                  </h3>
                  {currentCategory.badge && (
                    <span className="px-3 py-1 rounded-full bg-shukery-yellow text-shukery-espresso text-[11px] font-bold tracking-[0.14em] uppercase">
                      {currentCategory.badge[lang]}
                    </span>
                  )}
                </div>
                <p className="text-sm text-shukery-espresso/75">
                  {currentCategory.subtitle[lang]}
                </p>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1 pt-4">
                {currentCategory.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 py-4 border-b border-shukery-espresso/10"
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-base sm:text-lg font-medium text-shukery-espresso">
                        {item.name}
                        {item.vegan && (
                          <span
                            className="ml-1.5 text-shukery-matcha font-bold"
                            title="Vegan"
                          >
                            *
                          </span>
                        )}
                      </span>
                      {item.vegan && (
                        <span className="px-2 py-0.5 rounded-full bg-shukery-matcha-soft text-shukery-matcha text-[10px] font-bold uppercase tracking-wider">
                          Vegan
                        </span>
                      )}
                    </div>
                    <span className="font-editorial text-base sm:text-lg font-bold tabular-nums text-shukery-espresso shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Category Footer Note */}
              {currentCategory.footerNote && (
                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-shukery-cream text-xs sm:text-sm font-semibold text-shukery-espresso">
                  <span className="w-2 h-2 rounded-full bg-shukery-yellow-deep" />
                  {currentCategory.footerNote[lang]}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Disclaimer Footer */}
          <div className="mt-8 pt-5 border-t border-shukery-espresso/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-shukery-espresso/60">
            <span>{t.disclaimer}</span>
            <span className="font-medium text-shukery-matcha">{t.veganLegend}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
