import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';
import { MEDIA_ASSETS } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  lang: Language;
  content: LocaleContent['about'];
}

export function AboutSection({ lang, content }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [firstImgFailed, setFirstImgFailed] = useState(false);
  const [secondImgFailed, setSecondImgFailed] = useState(false);

  // Scroll-linked subtle parallax zoom on story plates
  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLImageElement>('.story-plate-img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.06, y: -12 },
          {
            scale: 1.0,
            y: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 sm:py-36 bg-[#F5F5F7] text-[#1D1D1F]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Sticky Storytelling Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
              className="text-[13px] font-semibold tracking-[0.02em] text-[#84693D]"
            >
              {content.eyebrow}
            </motion.p>

            <motion.h2
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`${
                lang === 'mr'
                  ? 'font-display-mr leading-[1.24]'
                  : 'font-display-en leading-[1.08]'
              } mt-4 text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold text-[#1D1D1F] text-balance`}
            >
              {content.heading}
            </motion.h2>

            <div className="mt-7 space-y-5 text-[16px] sm:text-[17px] text-[#424245] leading-[1.75]">
              {content.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Clean Hairline Working Process */}
            <div className="mt-12 pt-8 border-t border-[#1D1D1F]/12">
              <h3 className="text-[12px] font-semibold tracking-[0.04em] text-[#84693D] mb-4">
                {content.commitmentsHeading}
              </h3>

              <div className="divide-y divide-[#1D1D1F]/10 border-b border-[#1D1D1F]/10">
                {content.commitments.map((item, idx) => (
                  <div
                    key={item}
                    className="py-3.5 flex items-baseline gap-4 text-[14px] sm:text-[15px] text-[#1D1D1F]"
                  >
                    <span className="text-[12px] font-semibold text-[#84693D] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Scroll-Driven Architectural Plates */}
          <div className="lg:col-span-7 space-y-10 sm:space-y-12">
            <figure>
              <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] aspect-[4/5] bg-[#E8E8ED]">
                {!firstImgFailed ? (
                  <img
                    src={MEDIA_ASSETS.philosophyArch}
                    alt={
                      lang === 'mr'
                        ? 'नैसर्गिक प्रकाशातील लाइम प्लास्टर कमानी व स्वच्छ फिनिशिंग संकल्पना'
                        : 'Sculpted lime plaster arched corridor in calm natural daylight'
                    }
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setFirstImgFailed(true)}
                    className="story-plate-img w-full h-full object-cover will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full swatch-plaster-sand" />
                )}
              </div>
              <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[13px]">
                <span className="font-semibold text-[#1D1D1F]">{content.sampleCardTitle}</span>
                <span className="text-[#6E6E73] max-w-sm sm:text-right">
                  {content.sampleCardNote}
                </span>
              </figcaption>
            </figure>

            <figure>
              <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] aspect-[16/10] bg-[#E8E8ED]">
                {!secondImgFailed ? (
                  <img
                    src={MEDIA_ASSETS.penthouseSuite}
                    alt={
                      lang === 'mr'
                        ? 'किमान रंगांचा संतुलित वापर केलेली शांत बेडरूम संकल्पना'
                        : 'Minimalist serene bedroom suite illustrating balanced matte plaster and shadow tones'
                    }
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSecondImgFailed(true)}
                    className="story-plate-img w-full h-full object-cover will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full swatch-plaster-ivory" />
                )}
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
