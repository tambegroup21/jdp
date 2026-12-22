import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  type FieldErrorCode,
  type FieldErrorKey,
  type Language,
  PAINT_TYPES,
  type PaintType,
  PROJECT_TYPES,
  PROPERTY_CATEGORIES,
  validateQuotationInput,
} from '../shared/quotation';
import type { LocaleContent } from '../data/content';

interface QuotationSectionProps {
  lang: Language;
  content: LocaleContent['quotation'];
  preselectedPaintType?: PaintType | null;
}

interface FormState {
  name: string;
  phone: string;
  projectType: string;
  propertyCategory: string;
  paintType: string;
  areaSqFt: string;
  location: string;
  budget: string;
  notes: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  projectType: 'new_painting',
  propertyCategory: 'home',
  paintType: 'interior',
  areaSqFt: '',
  location: '',
  budget: 'not_decided',
  notes: '',
  website: '',
};

export function QuotationSection({
  lang,
  content,
  preselectedPaintType,
}: QuotationSectionProps) {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldErrorKey, FieldErrorCode>>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorBanner, setErrorBanner] = useState<string>('');
  const [referenceId, setReferenceId] = useState<string>('');

  useEffect(() => {
    if (preselectedPaintType) {
      setForm((prev) => ({ ...prev, paintType: preselectedPaintType }));
      setSubmitState('idle');
    }
  }, [preselectedPaintType]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as FieldErrorKey];
        return next;
      });
    }
    if (errorBanner) setErrorBanner('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorBanner('');

    const localValidation = validateQuotationInput(form);
    if (!localValidation.ok) {
      setFieldErrors(localValidation.errors);
      setSubmitState('error');
      return;
    }

    setFieldErrors({});
    setSubmitState('submitting');

    try {
      const response = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok: true; referenceId: string }
        | {
            ok: false;
            error?: string;
            message?: string;
            errors?: Partial<Record<FieldErrorKey, FieldErrorCode>>;
          }
        | null;

      if (response.status === 429) {
        setSubmitState('error');
        setErrorBanner(content.rateLimitBanner);
        return;
      }

      if (!response.ok || !payload || !payload.ok) {
        if (payload && 'errors' in payload && payload.errors) {
          setFieldErrors(payload.errors);
        }
        setSubmitState('error');
        setErrorBanner(
          (payload && 'message' in payload && payload.message) || content.errorBanner
        );
        return;
      }

      setReferenceId(payload.referenceId);
      setSubmitState('success');
      setForm(INITIAL_FORM);
    } catch {
      setSubmitState('error');
      setErrorBanner(content.errorBanner);
    }
  };

  return (
    <section
      id="quotation"
      className="py-24 sm:py-36 bg-white text-[#1D1D1F]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        {/* Left Calm Consultation Narrative */}
        <div className="lg:col-span-5">
          <p className="text-[13px] font-semibold tracking-[0.02em] text-[#84693D]">
            {content.eyebrow}
          </p>
          <h2
            className={`${
              lang === 'mr'
                ? 'font-display-mr leading-[1.22]'
                : 'font-display-en leading-[1.06]'
            } mt-4 text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold text-[#1D1D1F] text-balance`}
          >
            {content.heading}
          </h2>
          <p className="mt-5 text-[16px] sm:text-[17px] text-[#6E6E73] leading-relaxed max-w-md">
            {content.lead}
          </p>

          <ol className="mt-12 divide-y divide-[#1D1D1F]/10 border-t border-b border-[#1D1D1F]/10">
            {content.processSteps.map((s) => (
              <li key={s.step} className="py-5 flex gap-4">
                <span className="text-[12px] font-semibold text-[#84693D] tabular-nums mt-0.5 shrink-0">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1D1D1F]">{s.title}</h3>
                  <p className="mt-1 text-[14px] text-[#6E6E73] leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Soft Silver Minimal Quotation Form */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 bg-[#F5F5F7] rounded-[28px] p-7 sm:p-11 lg:p-12"
        >
          {submitState === 'success' ? (
            <div className="py-10 max-w-lg">
              <CheckCircle2 className="w-10 h-10 text-[#84693D] mb-6" />
              <h3
                className={`${
                  lang === 'mr' ? 'font-display-mr' : 'font-display-en'
                } text-3xl font-bold text-[#1D1D1F]`}
              >
                {content.successTitle}
              </h3>
              <p className="mt-4 text-[15px] text-[#424245] leading-relaxed">
                {content.successMessage}
              </p>

              <div className="mt-8 py-5 px-6 rounded-[18px] bg-white border border-[#1D1D1F]/8">
                <p className="text-[12px] font-semibold text-[#84693D]">
                  {content.referenceLabel}
                </p>
                <p className="mt-1 text-2xl font-bold tracking-wider text-[#1D1D1F] tabular-nums">
                  {referenceId}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitState('idle');
                  setReferenceId('');
                }}
                className="mt-8 px-7 py-3.5 rounded-full bg-[#1D1D1F] text-white text-[14px] font-semibold hover:bg-[#3A3A3C] transition-colors cursor-pointer"
              >
                {content.newRequestCta}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot spam trap */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="quote-website">Website</label>
                <input
                  id="quote-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </div>

              {errorBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-[14px] bg-[#FEF2F2] border border-[#DC2626]/20 text-[14px] text-[#991B1B]"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorBanner}</span>
                </div>
              )}

              {/* Name & Mobile */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                  >
                    {content.fields.name.label} *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder={content.fields.name.placeholder}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="minimal-input"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                      {content.errors[fieldErrors.name]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                  >
                    {content.fields.phone.label} *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder={content.fields.phone.placeholder}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className="minimal-input"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                      {content.errors[fieldErrors.phone]}
                    </p>
                  )}
                </div>
              </div>

              {/* Property Category Selector */}
              <fieldset>
                <legend className="block text-[12px] font-semibold text-[#1D1D1F] mb-2">
                  {content.fields.propertyCategory.label} *
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 rounded-[14px] bg-white border border-[#1D1D1F]/10">
                  {PROPERTY_CATEGORIES.map((category) => {
                    const active = form.propertyCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateField('propertyCategory', category)}
                        className={`py-2.5 px-3 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#1D1D1F] text-white'
                            : 'bg-transparent text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]'
                        }`}
                      >
                        {content.options.propertyCategories[category]}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.propertyCategory && (
                  <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                    {content.errors[fieldErrors.propertyCategory]}
                  </p>
                )}
              </fieldset>

              {/* Project & Paint Type */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-project-type"
                    className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                  >
                    {content.fields.projectType.label} *
                  </label>
                  <select
                    id="quote-project-type"
                    value={form.projectType}
                    onChange={(e) => updateField('projectType', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.projectType)}
                    className="minimal-input"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {content.options.projectTypes[type]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-paint-type"
                    className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                  >
                    {content.fields.paintType.label} *
                  </label>
                  <select
                    id="quote-paint-type"
                    value={form.paintType}
                    onChange={(e) => updateField('paintType', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.paintType)}
                    className="minimal-input"
                  >
                    {PAINT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {content.options.paintTypes[type]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Area & Location */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-area"
                    className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                  >
                    {content.fields.areaSqFt.label} ({content.fields.areaSqFt.unit}) *
                  </label>
                  <input
                    id="quote-area"
                    type="text"
                    inputMode="numeric"
                    required
                    value={form.areaSqFt}
                    onChange={(e) => updateField('areaSqFt', e.target.value)}
                    placeholder={content.fields.areaSqFt.placeholder}
                    aria-invalid={Boolean(fieldErrors.areaSqFt)}
                    className="minimal-input tabular-nums"
                  />
                  {fieldErrors.areaSqFt && (
                    <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                      {content.errors[fieldErrors.areaSqFt]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                  >
                    {content.fields.location.label} *
                  </label>
                  <input
                    id="quote-location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder={content.fields.location.placeholder}
                    aria-invalid={Boolean(fieldErrors.location)}
                    className="minimal-input"
                  />
                  {fieldErrors.location && (
                    <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                      {content.errors[fieldErrors.location]}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Budget */}
              <div>
                <label
                  htmlFor="quote-budget"
                  className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                >
                  {content.fields.budget.label}{' '}
                  <span className="font-normal text-[#6E6E73]">
                    ({content.fields.budget.optional})
                  </span>
                </label>
                <select
                  id="quote-budget"
                  value={form.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                  className="minimal-input"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {content.options.budgets[opt]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Additional Notes */}
              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-[12px] font-semibold text-[#1D1D1F] mb-2"
                >
                  {content.fields.notes.label}
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder={content.fields.notes.placeholder}
                  className="minimal-input resize-y"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1D1D1F] text-white text-[14px] font-semibold hover:bg-[#3A3A3C] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{content.submitting}</span>
                    </>
                  ) : (
                    <>
                      <span>{content.submit}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <p className="text-[12px] text-[#6E6E73] leading-relaxed">{content.privacyNote}</p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
