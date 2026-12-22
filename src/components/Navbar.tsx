import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';
import { BUSINESS_CONFIG } from '../config/business';
import { LanguageToggle } from './LanguageToggle';

interface NavbarProps {
  lang: Language;
  content: LocaleContent;
  onLanguageChange: (lang: Language) => void;
  onRequestQuote: () => void;
}

export function Navbar({ lang, content, onLanguageChange, onRequestQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#home', label: content.nav.home },
    { href: '#services', label: content.nav.services },
    { href: '#gallery', label: content.nav.gallery },
    { href: '#about', label: content.nav.about },
    { href: '#quotation', label: content.nav.contact },
  ];

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-2xl border-b border-[#1D1D1F]/10 text-[#1D1D1F]'
          : 'bg-white/75 backdrop-blur-xl border-b border-transparent text-[#1D1D1F]'
      }`}
    >
      {/* Minimal 3-Zone Top Bar */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 h-[58px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display-en text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-[#1D1D1F] whitespace-nowrap shrink-0"
        >
          {BUSINESS_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 concise single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#6E6E73]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#1D1D1F] transition-colors duration-200 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center">
            <LanguageToggle
              lang={lang}
              content={content.langSwitcher}
              onChange={onLanguageChange}
              variant="nav"
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? content.nav.menuClose : content.nav.menuOpen}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Champagne Scroll Progress Hairline */}
      <div aria-hidden="true" className="h-[1.5px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[#C5A572] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Clean Pure White Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-[#1D1D1F]/10 text-[#1D1D1F] px-6 pb-8 pt-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleMobileNav(link.href)}
                  className="py-4 text-left text-[19px] font-medium border-b border-[#1D1D1F]/8 text-[#1D1D1F] hover:text-[#84693D] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 flex items-center justify-between gap-4">
              <LanguageToggle
                lang={lang}
                content={content.langSwitcher}
                onChange={onLanguageChange}
                variant="nav"
              />

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestQuote();
                }}
                className="px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A3A3C] transition-colors"
              >
                {content.nav.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
