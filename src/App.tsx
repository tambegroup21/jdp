import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language, PaintType } from './shared/quotation';
import { CONTENT } from './data/content';
import { BUSINESS_CONFIG } from './config/business';
import { formatWhatsAppUrl } from './shared/quotation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { MaterialShowcase } from './components/MaterialShowcase';
import { WhyUsSection } from './components/WhyUsSection';
import { QuotationSection } from './components/QuotationSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'jdp_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'mr';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'mr';
  });
  const [preselectedPaintType, setPreselectedPaintType] = useState<PaintType | null>(null);
  const [waSheetRequested, setWaSheetRequested] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);

  const content = CONTENT[lang];

  // Keep <html lang> synced while strictly preserving static SEO metadata in index.html
  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  // Subtle choreographed GSAP ScrollTrigger refresh on language change
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [lang]);

  const scrollToQuotation = (paintType?: PaintType) => {
    if (paintType) setPreselectedPaintType(paintType);
    document.getElementById('quotation')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenWhatsApp = () => {
    const directUrl = formatWhatsAppUrl(
      BUSINESS_CONFIG.whatsappNumber,
      content.whatsapp.prefilledMessage
    );
    if (directUrl) {
      const a = document.createElement('a');
      a.href = directUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }
    setWaSheetRequested(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1D1D1F] font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#1D1D1F] focus:text-white focus:text-xs"
        >
          {lang === 'mr' ? 'मुख्य मजकुरावर जा' : 'Skip to main content'}
        </a>

        <Navbar
          lang={lang}
          content={content}
          onLanguageChange={setLang}
          onRequestQuote={() => scrollToQuotation()}
        />

        <main id="main-content" ref={mainRef}>
          {/* Chapter 1: Product-Launch Hero */}
          <HeroSection
            lang={lang}
            content={content}
            onExploreWork={scrollToGallery}
            onRequestQuote={() => scrollToQuotation()}
          />

          {/* Chapter 2: Sticky Philosophy Storytelling */}
          <AboutSection lang={lang} content={content.about} />

          {/* Chapter 3: Signature Service Product Presentations */}
          <ServicesSection
            lang={lang}
            content={content.services}
            onSelectService={(paintType) => scrollToQuotation(paintType)}
          />

          {/* Chapter 4: Architectural Portfolio Gallery */}
          <GallerySection lang={lang} content={content.gallery} />

          {/* Chapter 5: Texture & Material Study + Comparison Slider */}
          <MaterialShowcase lang={lang} compareContent={content.gallery.compare} />

          {/* Chapter 6: Why Choose Us */}
          <WhyUsSection lang={lang} content={content.whyUs} />

          {/* Chapter 7: Minimal Quotation & Contact */}
          <QuotationSection
            lang={lang}
            content={content.quotation}
            preselectedPaintType={preselectedPaintType}
          />
        </main>

        <Footer
          lang={lang}
          content={content}
          onLanguageChange={setLang}
          onOpenWhatsApp={handleOpenWhatsApp}
        />

        <WhatsAppWidget
          content={content.whatsapp}
          onGoToForm={() => scrollToQuotation()}
          externalOpen={waSheetRequested}
          onExternalClose={() => setWaSheetRequested(false)}
        />
      </div>
    </MotionConfig>
  );
}
