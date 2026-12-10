import React, { useState, useEffect } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Language } from '../types';
import { BUSINESS_INFO, COPY } from '../data/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#story', label: t.story },
    { href: '#menu', label: t.menu },
    { href: '#gallery', label: t.gallery },
    { href: '#contact', label: t.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-shukery-cream/95 backdrop-blur-md border-b border-shukery-espresso/10 shadow-sm'
          : 'bg-shukery-cream border-b border-shukery-espresso/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left: Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Shukery Coffee & Matcha"
          >
            <span className="inline-flex items-center justify-center bg-shukery-yellow text-shukery-espresso font-wordmark text-sm sm:text-base tracking-tight px-3 py-1.5 rounded-full border border-shukery-espresso/15 group-hover:bg-shukery-espresso group-hover:text-shukery-yellow transition-colors duration-200">
              SHUKERY
            </span>
            <span className="hidden sm:inline-block font-editorial text-xs font-bold tracking-[0.18em] uppercase text-shukery-espresso/80">
              Coffee &amp; Matcha
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-shukery-espresso/80 hover:text-shukery-espresso relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-shukery-yellow-deep hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Language Toggle, Instagram, CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div
              className="flex items-center bg-white rounded-full p-1 border border-shukery-espresso/10"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLang('fr')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider transition-colors ${
                  lang === 'fr'
                    ? 'bg-shukery-espresso text-shukery-yellow'
                    : 'text-shukery-espresso/60 hover:text-shukery-espresso'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider transition-colors ${
                  lang === 'en'
                    ? 'bg-shukery-espresso text-shukery-yellow'
                    : 'text-shukery-espresso/60 hover:text-shukery-espresso'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @shukerycoffee"
              className="w-10 h-10 rounded-full border border-shukery-espresso/15 bg-white flex items-center justify-center text-shukery-espresso hover:bg-shukery-yellow hover:border-shukery-espresso/20 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-shukery-espresso text-shukery-cream text-xs font-bold tracking-[0.12em] uppercase hover:bg-shukery-yellow hover:text-shukery-espresso border border-shukery-espresso transition-colors duration-200"
            >
              {t.cta}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="flex items-center bg-white rounded-full p-0.5 border border-shukery-espresso/10">
              <button
                type="button"
                onClick={() => onToggleLang('fr')}
                className={`px-2 py-1 rounded-full text-[11px] font-bold ${
                  lang === 'fr' ? 'bg-shukery-espresso text-shukery-yellow' : 'text-shukery-espresso/60'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2 py-1 rounded-full text-[11px] font-bold ${
                  lang === 'en' ? 'bg-shukery-espresso text-shukery-yellow' : 'text-shukery-espresso/60'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-full bg-white border border-shukery-espresso/15 flex items-center justify-center text-shukery-espresso"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-shukery-cream border-t border-shukery-espresso/10"
          >
            <div className="px-4 py-6 space-y-4">
              <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="px-3 py-2.5 rounded-xl font-editorial text-lg font-semibold text-shukery-espresso hover:bg-shukery-yellow/50 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="pt-3 border-t border-shukery-espresso/10 flex items-center gap-3">
                <a
                  href="#menu"
                  onClick={handleNavClick}
                  className="flex-1 text-center px-5 py-3 rounded-full bg-shukery-espresso text-shukery-cream text-xs font-bold tracking-[0.12em] uppercase"
                >
                  {t.cta}
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @shukerycoffee"
                  className="w-11 h-11 rounded-full bg-white border border-shukery-espresso/15 flex items-center justify-center text-shukery-espresso"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
