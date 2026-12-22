import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';
import { BUSINESS_CONFIG } from '../config/business';
import { LanguageToggle } from './LanguageToggle';

interface FooterProps {
  lang: Language;
  content: LocaleContent;
  onLanguageChange: (lang: Language) => void;
  onOpenWhatsApp: () => void;
}

export function Footer({ lang, content, onLanguageChange, onOpenWhatsApp }: FooterProps) {
  const locationText =
    lang === 'mr' ? BUSINESS_CONFIG.locationMr : BUSINESS_CONFIG.locationEn;

  return (
    <footer className="bg-[#F5F5F7] text-[#1D1D1F] border-t border-[#1D1D1F]/8 pt-16 sm:pt-20 pb-12">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#1D1D1F]/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display-en text-xl font-bold tracking-[-0.02em] text-[#1D1D1F]"
            >
              {BUSINESS_CONFIG.brandName}
            </a>
            <p className="mt-4 text-[14px] text-[#6E6E73] leading-relaxed max-w-sm">
              {content.footer.intro}
            </p>
            <div className="mt-6">
              <LanguageToggle
                lang={lang}
                content={content.langSwitcher}
                onChange={onLanguageChange}
                variant="footer"
              />
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-4">
              {content.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#6E6E73]">
              {content.services.items.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-[#1D1D1F] transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-4">
              {content.footer.navHeading}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#6E6E73]">
              <li>
                <a href="#home" className="hover:text-[#1D1D1F] transition-colors">
                  {content.nav.home}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1D1D1F] transition-colors">
                  {content.nav.services}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#1D1D1F] transition-colors">
                  {content.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#1D1D1F] transition-colors">
                  {content.nav.about}
                </a>
              </li>
              <li>
                <a href="#quotation" className="hover:text-[#1D1D1F] transition-colors">
                  {content.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column (Strictly truthful) */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] mb-4">
              {content.footer.contactHeading}
            </h3>
            <div className="space-y-2.5 text-[14px] text-[#6E6E73]">
              {BUSINESS_CONFIG.phone && (
                <p>
                  <a
                    href={`tel:${BUSINESS_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[#1D1D1F] transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.phone}
                  </a>
                </p>
              )}
              {BUSINESS_CONFIG.email && (
                <p>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </p>
              )}
              <p className="text-[13px] text-[#6E6E73] leading-relaxed">
                {locationText || content.footer.locationUnset}
              </p>
              {!BUSINESS_CONFIG.phone && !BUSINESS_CONFIG.email && (
                <p className="text-[13px] text-[#6E6E73] leading-relaxed">
                  {content.footer.contactUnset}
                </p>
              )}

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1D1D1F]/12 text-[12px] font-semibold text-[#1D1D1F] hover:border-[#84693D] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#84693D]" />
                  <span>{content.footer.whatsappCta}</span>
                </button>

                {BUSINESS_CONFIG.instagramUrl && (
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#84693D] hover:text-[#1D1D1F] transition-colors"
                  >
                    <span>{content.footer.instagramLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Signature Bottom Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#6E6E73]">
          <p>{content.footer.copyright}</p>
          <p className="font-display-en text-[14px] font-semibold text-[#1D1D1F]">
            {BUSINESS_CONFIG.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}
