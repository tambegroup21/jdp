import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';
import { MEDIA_ASSETS } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  lang: Language;
  content: LocaleContent;
  onExploreWork: () => void;
  onRequestQuote: () => void;
}

export function HeroSection({
  lang,
  content,
  onExploreWork,
  onRequestQuote,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Scroll-driven image zoom & expanding showcase frame
  useEffect(() => {
    if (prefersReduced || !heroRef.current || !frameRef.current) return;

    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.0 },
          {
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        frameRef.current,
        { scale: 0.96, borderRadius: '28px' },
        {
          scale: 1,
          borderRadius: '18px',
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 85%',
            end: 'top 20%',
            scrub: 0.5,
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full bg-white text-[#1D1D1F] pt-[80px] sm:pt-[90px] pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Centered Monumental Product-Launch Copy */}
      <div className="max-w-[1040px] mx-auto px-6 sm:px-10 text-center">
        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-[13px] sm:text-[14px] font-semibold tracking-[0.02em] text-[#84693D]"
        >
          {content.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`${
            lang === 'mr'
              ? 'font-display-mr leading-[1.15] tracking-[-0.015em]'
              : 'font-display-en leading-[1.04] tracking-[-0.038em]'
          } mt-2.5 text-[clamp(2.35rem,5.2vw,4.6rem)] font-bold text-[#1D1D1F] text-balance`}
        >
          {content.hero.headline}
        </motion.h1>

        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3.5 text-[17px] sm:text-[21px] text-[#6E6E73] font-medium leading-[1.45] max-w-2xl mx-auto text-balance"
        >
          {content.hero.subheadline}
        </motion.p>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
        >
          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1D1D1F] text-white text-[14px] font-semibold hover:bg-[#3A3A3C] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{content.hero.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-semibold text-[#84693D] hover:text-[#1D1D1F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{content.hero.secondaryCta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>

      {/* Massive Sunlit Architectural Showcase Frame */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10 mt-9 sm:mt-11">
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[52vh] lg:min-h-[430px] lg:max-h-[560px] bg-[#F5F5F7] will-change-transform"
        >
          {!imgFailed ? (
            <img
              ref={imgRef}
              src={MEDIA_ASSETS.appleHeroWhiteSalon}
              alt={
                lang === 'mr'
                  ? 'शुद्ध पांढऱ्या लाइम प्लास्टर भिंती आणि नैसर्गिक सकाळच्या प्रकाशातील आधुनिक आलिशान हॉल संकल्पना'
                  : 'Sunlit minimalist pure white matte plaster salon with travertine floor and subtle champagne side table'
              }
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-[center_72%] will-change-transform"
            />
          ) : (
            <div className="w-full h-full swatch-plaster-ivory" />
          )}
        </div>

        {/* Quiet Scroll Invitation */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label={lang === 'mr' ? 'पुढे पहा' : 'Scroll to explore'}
            className="inline-flex flex-col items-center gap-2 text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
          >
            <span className="text-[12px] font-medium tracking-[0.02em]">
              {lang === 'mr' ? 'कहाणी उलगडा' : 'Scroll to explore'}
            </span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
