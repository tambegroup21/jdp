import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Language } from '../shared/quotation';
import type { GalleryCategory, GalleryItem, LocaleContent } from '../data/content';

interface GallerySectionProps {
  lang: Language;
  content: LocaleContent['gallery'];
}

const FILTER_ORDER: GalleryCategory[] = ['all', 'interior', 'exterior', 'texture', 'decorative'];

export function GallerySection({ lang, content }: GallerySectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? content.items
      : content.items.filter((item) => item.category === activeFilter);

  const lightboxItem: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeFilter]);

  return (
    <section
      id="gallery"
      className="py-24 sm:py-36 bg-[#F5F5F7] text-[#1D1D1F]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Centered Header + Minimal Segmented Filter Tabs */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[13px] font-semibold tracking-[0.02em] text-[#84693D]">
            {content.eyebrow}
          </p>
          <h2
            className={`${
              lang === 'mr'
                ? 'font-display-mr leading-[1.22]'
                : 'font-display-en leading-[1.06]'
            } mt-4 text-[clamp(2.2rem,4.5vw,3.85rem)] font-bold text-[#1D1D1F] text-balance`}
          >
            {content.heading}
          </h2>
          <p className="mt-4 text-[17px] text-[#6E6E73] leading-relaxed">{content.lead}</p>

          <div
            role="tablist"
            aria-label={content.eyebrow}
            className="mt-9 inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-white border border-[#1D1D1F]/8"
          >
            {FILTER_ORDER.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryActivePill"
                      className="absolute inset-0 rounded-full bg-[#1D1D1F]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{content.filters[cat]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Reference Concept Disclaimer */}
        <p className="mt-8 mb-14 text-center text-[13px] text-[#6E6E73] leading-relaxed max-w-2xl mx-auto">
          {content.transparencyNote}
        </p>

        {/* Balanced Editorial Gallery Plates (7+5, 6+6, 5+7) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const spanPattern = [
                'lg:col-span-7',
                'lg:col-span-5',
                'lg:col-span-6',
                'lg:col-span-6',
                'lg:col-span-5',
                'lg:col-span-7',
              ];
              const spanClass = spanPattern[idx % spanPattern.length];
              return (
                <motion.figure
                  layout={!prefersReduced}
                  key={item.id}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col h-full ${
                    activeFilter === 'all' ? spanClass : 'lg:col-span-6'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${item.title} — ${content.viewDetail}`}
                    className="relative h-[260px] sm:h-[320px] lg:h-[400px] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#E8E8ED] text-left cursor-pointer shrink-0 focus-visible:outline-offset-[-3px]"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/92 backdrop-blur-md text-[#1D1D1F] text-[12px] font-semibold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{content.viewDetail}</span>
                    </span>
                  </button>

                  <figcaption className="pt-4 px-1 flex items-start justify-between gap-4 flex-1">
                    <div>
                      <p className="text-[12px] font-medium text-[#84693D] mb-1">
                        {item.finishLabel}
                      </p>
                      <h3
                        className={`${
                          lang === 'mr' ? 'font-display-mr' : 'font-display-en'
                        } text-[20px] sm:text-[22px] font-bold text-[#1D1D1F] leading-snug`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#6E6E73] leading-relaxed">
                        {item.paletteNote}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Crisp Light Architectural Lightbox */}
      <AnimatePresence>
        {lightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#1D1D1F]/72 backdrop-blur-xl p-4 sm:p-10 flex items-center justify-center"
          >
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-white text-[#1D1D1F] rounded-[24px] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label={content.closeLightbox}
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/92 backdrop-blur-md text-[#1D1D1F] flex items-center justify-center hover:bg-[#F5F5F7] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous concept"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="absolute top-1/2 -translate-y-1/2 left-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-[#1D1D1F] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next concept"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="absolute top-1/2 -translate-y-1/2 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-[#1D1D1F] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="aspect-[16/9] w-full bg-[#F5F5F7]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <p className="text-[12px] font-semibold text-[#84693D] mb-1.5">
                    {content.conceptLabel} · {lightboxItem.finishLabel}
                  </p>
                  <h3
                    className={`${
                      lang === 'mr' ? 'font-display-mr' : 'font-display-en'
                    } text-2xl sm:text-3xl font-bold text-[#1D1D1F]`}
                  >
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#6E6E73] leading-relaxed max-w-2xl">
                    {lightboxItem.description}
                  </p>
                </div>
                <span className="text-[13px] font-medium text-[#6E6E73] tabular-nums shrink-0">
                  0{lightboxIndex + 1} / 0{visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
