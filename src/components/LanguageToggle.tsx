import type { Language } from '../shared/quotation';
import type { LocaleContent } from '../data/content';

interface LanguageToggleProps {
  lang: Language;
  content: LocaleContent['langSwitcher'];
  onChange: (lang: Language) => void;
  variant?: 'nav' | 'footer';
}

export function LanguageToggle({
  lang,
  content,
  onChange,
  variant = 'nav',
}: LanguageToggleProps) {
  const containerClass =
    variant === 'footer'
      ? 'inline-flex items-center p-0.5 rounded-full bg-white border border-[#1D1D1F]/12'
      : 'inline-flex items-center p-0.5 rounded-full bg-[#F5F5F7] border border-[#1D1D1F]/10';

  return (
    <div role="group" aria-label={content.label} className={containerClass}>
      <button
        type="button"
        onClick={() => onChange('mr')}
        aria-pressed={lang === 'mr'}
        className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
          lang === 'mr'
            ? 'bg-[#1D1D1F] text-white'
            : 'text-[#6E6E73] hover:text-[#1D1D1F]'
        }`}
      >
        {content.mr}
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
          lang === 'en'
            ? 'bg-[#1D1D1F] text-white'
            : 'text-[#6E6E73] hover:text-[#1D1D1F]'
        }`}
      >
        {content.en}
      </button>
    </div>
  );
}
