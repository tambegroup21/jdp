export type Language = 'mr' | 'en';

export const PROJECT_TYPES = [
  'new_painting',
  'repainting',
  'renovation',
  'decorative_work',
  'commercial_fitout',
] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

export const PROPERTY_CATEGORIES = [
  'home',
  'flat',
  'office',
  'shop',
] as const;
export type PropertyCategory = (typeof PROPERTY_CATEGORIES)[number];

export const PAINT_TYPES = [
  'interior',
  'exterior',
  'texture',
  'decorative_finish',
  'both_interior_exterior',
  'wall_decoration',
] as const;
export type PaintType = (typeof PAINT_TYPES)[number];

export const BUDGET_OPTIONS = [
  'not_decided',
  'under_50k',
  '50k_to_1_5l',
  '1_5l_to_3l',
  'above_3l',
] as const;
export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export interface QuotationInput {
  name: string;
  phone: string;
  projectType: string;
  propertyCategory: string;
  paintType: string;
  areaSqFt: string;
  location: string;
  budget?: string;
  notes?: string;
  website?: string; // honeypot field for spam bots
}

export interface SanitizedQuotation {
  name: string;
  phone: string;
  projectType: ProjectType;
  propertyCategory: PropertyCategory;
  paintType: PaintType;
  areaSqFt: number;
  location: string;
  budget: BudgetOption;
  notes: string;
}

export type FieldErrorKey =
  | 'name'
  | 'phone'
  | 'projectType'
  | 'propertyCategory'
  | 'paintType'
  | 'areaSqFt'
  | 'location'
  | 'budget'
  | 'notes';

export type FieldErrorCode =
  | 'required'
  | 'too_short'
  | 'too_long'
  | 'invalid_phone'
  | 'invalid_option'
  | 'invalid_area';

export type ValidationResult =
  | { ok: true; data: SanitizedQuotation; isSpam: boolean }
  | { ok: false; errors: Partial<Record<FieldErrorKey, FieldErrorCode>> };

export function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '');
  if (digits.startsWith('+91') && digits.length === 13) {
    return digits.slice(3);
  }
  if (digits.startsWith('91') && digits.length === 12) {
    return digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return digits.slice(1);
  }
  return digits.replace(/^\+/, '');
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function validateQuotationInput(input: Partial<QuotationInput>): ValidationResult {
  const websiteTrap = typeof input.website === 'string' ? stripControlChars(input.website) : '';
  const errors: Partial<Record<FieldErrorKey, FieldErrorCode>> = {};

  const name = typeof input.name === 'string' ? stripControlChars(input.name) : '';
  if (!name) {
    errors.name = 'required';
  } else if (name.length < 2) {
    errors.name = 'too_short';
  } else if (name.length > 100) {
    errors.name = 'too_long';
  }

  const rawPhone = typeof input.phone === 'string' ? stripControlChars(input.phone) : '';
  const phone = normalizeIndianPhone(rawPhone);
  if (!rawPhone) {
    errors.phone = 'required';
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'invalid_phone';
  }

  const projectType = typeof input.projectType === 'string' ? input.projectType.trim() : '';
  if (!PROJECT_TYPES.includes(projectType as ProjectType)) {
    errors.projectType = projectType ? 'invalid_option' : 'required';
  }

  const propertyCategory =
    typeof input.propertyCategory === 'string' ? input.propertyCategory.trim() : '';
  if (!PROPERTY_CATEGORIES.includes(propertyCategory as PropertyCategory)) {
    errors.propertyCategory = propertyCategory ? 'invalid_option' : 'required';
  }

  const paintType = typeof input.paintType === 'string' ? input.paintType.trim() : '';
  if (!PAINT_TYPES.includes(paintType as PaintType)) {
    errors.paintType = paintType ? 'invalid_option' : 'required';
  }

  const areaRaw =
    typeof input.areaSqFt === 'string'
      ? input.areaSqFt.replace(/,/g, '').trim()
      : String(input.areaSqFt ?? '').trim();
  let areaSqFt = 0;
  if (!areaRaw) {
    errors.areaSqFt = 'required';
  } else if (!/^\d{1,7}(\.\d{1,2})?$/.test(areaRaw)) {
    errors.areaSqFt = 'invalid_area';
  } else {
    areaSqFt = Math.round(Number(areaRaw));
    if (!Number.isFinite(areaSqFt) || areaSqFt < 50 || areaSqFt > 500000) {
      errors.areaSqFt = 'invalid_area';
    }
  }

  const location = typeof input.location === 'string' ? stripControlChars(input.location) : '';
  if (!location) {
    errors.location = 'required';
  } else if (location.length < 2) {
    errors.location = 'too_short';
  } else if (location.length > 160) {
    errors.location = 'too_long';
  }

  const rawBudget =
    typeof input.budget === 'string' && input.budget.trim() ? input.budget.trim() : 'not_decided';
  if (!BUDGET_OPTIONS.includes(rawBudget as BudgetOption)) {
    errors.budget = 'invalid_option';
  }

  const notes = typeof input.notes === 'string' ? stripControlChars(input.notes) : '';
  if (notes.length > 1000) {
    errors.notes = 'too_long';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    isSpam: websiteTrap.length > 0,
    data: {
      name,
      phone,
      projectType: projectType as ProjectType,
      propertyCategory: propertyCategory as PropertyCategory,
      paintType: paintType as PaintType,
      areaSqFt,
      location,
      budget: rawBudget as BudgetOption,
      notes,
    },
  };
}

export function formatWhatsAppUrl(rawNumber: string, message: string): string | null {
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return null;
  }
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function isSafeExternalUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildQuotationReference(timestampMs: number, suffix: string): string {
  const d = new Date(timestampMs);
  const yy = String(d.getUTCFullYear()).slice(-2);
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const cleanSuffix = suffix.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 6) || '000000';
  return `JDP-${yy}${mm}${dd}-${cleanSuffix}`;
}
