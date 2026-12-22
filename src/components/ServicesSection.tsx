import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import type { Language, PaintType } from '../shared/quotation';
import type { LocaleContent } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  lang: Language;
  content: LocaleContent['services'];
  onSelectService: (paintType: PaintType) => void;
}

const SERVICE_TO_PAINT_TYPE: Record<string, PaintType> = {
  'interior-painting': 'interior',
  'exterior-painting': 'exterior',
  'texture-painting': 'texture',
  'decorative-wall-finishes': 'decorative_finish',
  'commercial-painting': 'both_interior_exterior',
  'residential-painting': 'interior',
  'wall-decoration': 'wall_decoration',
  'renovation-painting': 'both_interior_exterior',
};

export function ServicesSection({ lang, content, onSelectService }: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);

  const flagshipServices = content.items.filter((item) => Boolean(item.image));
  const specialtyServices = content.items.filter((item) => !item.image);

  // Subtle scroll-driven image zoom on every flagship service launch chapter
  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLImageElement>('.service-hero-img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.07 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.65,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="services"
      ref={containerRef}
      className="py-24 sm:py-36 bg-white text-[#1D1D1F]"
    >
      {/* Chapter Intro */}
      <div className="max-w-[1040px] mx-auto px-6 sm:px-10 text-center mb-20 sm:mb-28">
        <p className="text-[13px] font-semibold tracking-[0.02em] text-[#84693D]">
          {content.eyebrow}
        </p>
        <h2
          className={`${
            lang === 'mr'
              ? 'font-display-mr leading-[1.22]'
              : 'font-display-en leading-[1.06]'
          } mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-bold text-[#1D1D1F] text-balance`}
        >
          {content.heading}
        </h2>
        <p className="mt-5 text-[17px] sm:text-[19px] text-[#6E6E73] leading-relaxed max-w-2xl mx-auto">
          {content.lead}
        </p>
      </div>

      {/* Product-Launch Style Full-Width Service Chapters */}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 space-y-24 sm:space-y-32">
        {flagshipServices.map((service, idx) => (
          <motion.article
            key={service.id}
            initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Copy Column (Alternating rhythm on desktop) */}
            <div
              className={`lg:col-span-5 ${
                idx % 2 === 1 ? 'lg:order-2 lg:pl-6' : 'lg:pr-6'
              }`}
            >
              <p className="text-[12px] font-semibold text-[#84693D] tabular-nums">
                {service.index}{' '}
                <span className="text-[#6E6E73] font-medium ml-1">{service.subtitle}</span>
              </p>

              <h3
                className={`${
                  lang === 'mr'
                    ? 'font-display-mr leading-[1.24]'
                    : 'font-display-en leading-[1.08]'
                } mt-3 text-[clamp(1.9rem,3.1vw,2.75rem)] font-bold text-[#1D1D1F] text-balance`}
              >
                {service.title}
              </h3>

              <p className="mt-4 text-[16px] sm:text-[17px] text-[#424245] leading-[1.7] max-w-md">
                {service.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  onSelectService(SERVICE_TO_PAINT_TYPE[service.id] ?? 'interior')
                }
                className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-[#84693D] hover:text-[#1D1D1F] transition-colors cursor-pointer group"
              >
                <span>{content.enquireLink}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Massive Photographic Presentation Stage */}
            <div
              className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
            >
              <div className="overflow-hidden rounded-[24px] sm:rounded-[30px] aspect-[16/10] bg-[#F5F5F7]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="service-hero-img w-full h-full object-cover will-change-transform"
                />
              </div>
            </div>
          </motion.article>
        ))}

        {/* Additional Specialized Services — Clean Hairline Typographic Row (Zero Card Boxes) */}
        {specialtyServices.length > 0 && (
          <div className="pt-14 sm:pt-20 border-t border-[#1D1D1F]/10">
            <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
              {specialtyServices.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between pb-6 border-b border-[#1D1D1F]/10 md:border-b-0"
                >
                  <div>
                    <div
                      className={`h-24 w-full rounded-[16px] mb-6 ${
                        service.swatchClass || 'swatch-plaster-ivory'
                      }`}
                    />
                    <p className="text-[12px] font-semibold text-[#84693D] tabular-nums">
                      {service.index}{' '}
                      <span className="text-[#6E6E73] font-medium ml-1">
                        {service.subtitle}
                      </span>
                    </p>
                    <h3
                      className={`${
                        lang === 'mr' ? 'font-display-mr' : 'font-display-en'
                      } mt-2 text-[22px] sm:text-[24px] font-bold text-[#1D1D1F] leading-snug`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] text-[#6E6E73] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(SERVICE_TO_PAINT_TYPE[service.id] ?? 'interior')
                    }
                    className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#84693D] hover:text-[#1D1D1F] transition-colors cursor-pointer self-start group"
                  >
                    <span>{content.enquireLink}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
