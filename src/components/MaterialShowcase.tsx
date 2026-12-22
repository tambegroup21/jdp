import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';
import { MEDIA_ASSETS } from '../data/media';
import { MATERIAL_STUDIES } from '../data/materials';

interface MaterialShowcaseProps {
  lang: Language;
  compareContent: LocaleContent['gallery']['compare'];
}

export function MaterialShowcase({ lang, compareContent }: MaterialShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(MATERIAL_STUDIES[0].id);
  const [comparePos, setComparePos] = useState(50);
  const [flatlayFailed, setFlatlayFailed] = useState(false);

  const selected =
    MATERIAL_STUDIES.find((m) => m.id === selectedId) ?? MATERIAL_STUDIES[0];

  const sectionEyebrow =
    lang === 'mr' ? 'टेक्स्चर व साहित्य संग्रह' : 'Texture & Material Study';
  const sectionHeading =
    lang === 'mr'
      ? 'प्रकाशाशी जुळणारे सूक्ष्म पोत आणि रंगसंगती.'
      : 'Surfaces sculpted for natural light.';
  const sheenLabel = lang === 'mr' ? 'फिनिश चमक' : 'Surface Sheen';
  const lightLabel = lang === 'mr' ? 'प्रकाश परिणाम' : 'Light Response';
  const bestForLabel = lang === 'mr' ? 'योग्य जागा' : 'Ideal Placement';

  return (
    <section
      id="materials"
      className="py-24 sm:py-36 bg-white text-[#1D1D1F]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <p className="text-[13px] font-semibold tracking-[0.02em] text-[#84693D]">
            {sectionEyebrow}
          </p>
          <h2
            className={`${
              lang === 'mr'
                ? 'font-display-mr leading-[1.22]'
                : 'font-display-en leading-[1.06]'
            } mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)] font-bold text-[#1D1D1F] text-balance`}
          >
            {sectionHeading}
          </h2>
        </div>

        {/* Part 1: Minimal Material Flat-lay + Interactive Specimen Inspector */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch pb-20 sm:pb-28 border-b border-[#1D1D1F]/10">
          <div className="lg:col-span-6 overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#F5F5F7]">
            {!flatlayFailed ? (
              <img
                src={MEDIA_ASSETS.materialFlatlay}
                alt={
                  lang === 'mr'
                    ? 'नैसर्गिक ट्रॅव्हर्टाईन स्टोन, लाइम प्लास्टर आणि शॅम्पेन फिनिश नमुने'
                    : 'Overhead material study of honed travertine, ivory lime plaster, and subtle champagne metal'
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setFlatlayFailed(true)}
                className="w-full h-full object-cover min-h-[300px] lg:min-h-[460px]"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] swatch-plaster-sand" />
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Interactive Material Swatch Selector */}
              <div
                role="tablist"
                aria-label={sectionEyebrow}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
              >
                {MATERIAL_STUDIES.map((study) => {
                  const active = study.id === selected.id;
                  return (
                    <button
                      key={study.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedId(study.id)}
                      className={`text-left cursor-pointer transition-opacity ${
                        active ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                      }`}
                    >
                      <div
                        className={`h-16 w-full rounded-[14px] mb-2.5 border transition-all ${
                          study.swatchClass
                        } ${
                          active
                            ? 'border-[#1D1D1F] ring-2 ring-[#C5A572]/45'
                            : 'border-[#1D1D1F]/12'
                        }`}
                      />
                      <p className="text-[11px] font-semibold text-[#84693D] tabular-nums">
                        {study.index}
                      </p>
                      <p className="text-[12px] font-medium text-[#1D1D1F] truncate mt-0.5">
                        {study.hex}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Specimen Details */}
              <motion.div
                key={selected.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
              >
                <p className="text-[13px] font-medium text-[#84693D]">
                  {selected.originNote[lang]}
                </p>
                <h3
                  className={`${
                    lang === 'mr' ? 'font-display-mr' : 'font-display-en'
                  } mt-2 text-[28px] sm:text-[34px] font-bold text-[#1D1D1F] leading-tight`}
                >
                  {selected.name[lang]}
                </h3>
                <p className="mt-4 text-[16px] text-[#424245] leading-relaxed max-w-xl">
                  {selected.description[lang]}
                </p>
              </motion.div>
            </div>

            {/* Clean Hairline Specification List */}
            <dl className="mt-10 divide-y divide-[#1D1D1F]/10 border-t border-b border-[#1D1D1F]/10 text-[14px]">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#6E6E73]">{sheenLabel}</dt>
                <dd className="text-[#1D1D1F] font-semibold text-right">{selected.sheen[lang]}</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#6E6E73]">{lightLabel}</dt>
                <dd className="text-[#1D1D1F] font-semibold text-right">
                  {selected.lightBehavior[lang]}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#6E6E73]">{bestForLabel}</dt>
                <dd className="text-[#1D1D1F] font-semibold text-right">{selected.bestFor[lang]}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Part 2: Interactive Before/After Finish Transformation Slider */}
        <div className="pt-20 sm:pt-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#84693D] mb-3">
              {compareContent.eyebrow}
            </p>
            <h3
              className={`${
                lang === 'mr' ? 'font-display-mr leading-[1.26]' : 'font-display-en leading-[1.1]'
              } text-[clamp(1.85rem,3vw,2.6rem)] font-bold text-[#1D1D1F] text-balance`}
            >
              {compareContent.heading}
            </h3>
            <p className="mt-4 text-[16px] text-[#424245] leading-relaxed">
              {compareContent.lead}
            </p>
            <p className="mt-5 text-[13px] text-[#6E6E73] leading-relaxed">
              {compareContent.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] aspect-[16/10] bg-[#F5F5F7] select-none">
              <img
                src={MEDIA_ASSETS.appleServiceTexture}
                alt={compareContent.afterLabel}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div
                className="absolute inset-0 raw-primer-surface"
                style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
                aria-hidden="true"
              />

              <span className="pointer-events-none absolute top-4 left-4 text-[11px] font-semibold text-[#1D1D1F] bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full">
                {compareContent.beforeLabel}
              </span>
              <span className="pointer-events-none absolute top-4 right-4 text-[11px] font-semibold text-[#1D1D1F] bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full">
                {compareContent.afterLabel}
              </span>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-white shadow-sm"
                style={{ left: `${comparePos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#1D1D1F] shadow-lg flex items-center justify-center border border-[#1D1D1F]/10">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={comparePos}
                aria-label={compareContent.sliderLabel}
                onChange={(e) => setComparePos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
