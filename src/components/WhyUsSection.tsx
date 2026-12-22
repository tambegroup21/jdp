import { motion, useReducedMotion } from 'framer-motion';
import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';

interface WhyUsSectionProps {
  lang: Language;
  content: LocaleContent['whyUs'];
}

export function WhyUsSection({ lang, content }: WhyUsSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-us"
      className="py-24 sm:py-36 bg-[#F5F5F7] text-[#1D1D1F]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <p className="text-[13px] font-semibold tracking-[0.02em] text-[#84693D]">
            {content.eyebrow}
          </p>
          <h2
            className={`${
              lang === 'mr'
                ? 'font-display-mr leading-[1.22]'
                : 'font-display-en leading-[1.06]'
            } mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)] font-bold text-[#1D1D1F] text-balance`}
          >
            {content.heading}
          </h2>
          <p className="mt-4 text-[17px] text-[#6E6E73] leading-relaxed">{content.lead}</p>
        </div>

        {/* Minimalist Hairline Typographic Grid (No Card Boxes) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-[#1D1D1F]/10">
          {content.items.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-12 pr-0 sm:pr-8 lg:pr-10 border-b border-[#1D1D1F]/10 flex flex-col justify-between"
            >
              <div>
                <span className="text-[12px] font-semibold text-[#84693D] tabular-nums">
                  {item.index}
                </span>
                <h3
                  className={`${
                    lang === 'mr' ? 'font-display-mr' : 'font-display-en'
                  } mt-4 text-[22px] sm:text-[24px] font-bold text-[#1D1D1F] leading-snug`}
                >
                  {item.title}
                </h3>
              </div>

              <p className="mt-3 text-[15px] text-[#6E6E73] leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
