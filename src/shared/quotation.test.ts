import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuotationReference,
  formatWhatsAppUrl,
  isSafeExternalUrl,
  isValidIndianMobile,
  normalizeIndianPhone,
  validateQuotationInput,
} from './quotation';

test('normalizeIndianPhone strips +91, 91, and leading 0 cleanly', () => {
  assert.equal(normalizeIndianPhone('+91 98220 12345'), '9822012345');
  assert.equal(normalizeIndianPhone('09822012345'), '9822012345');
  assert.equal(normalizeIndianPhone('919822012345'), '9822012345');
  assert.equal(normalizeIndianPhone('9822012345'), '9822012345');
});

test('isValidIndianMobile accepts valid 10-digit Indian mobiles and rejects invalid values', () => {
  assert.equal(isValidIndianMobile('9822012345'), true);
  assert.equal(isValidIndianMobile('+91 7012345678'), true);
  assert.equal(isValidIndianMobile('5123456789'), false);
  assert.equal(isValidIndianMobile('12345'), false);
  assert.equal(isValidIndianMobile(''), false);
});

test('validateQuotationInput passes valid Marathi submission and defaults optional budget', () => {
  const result = validateQuotationInput({
    name: 'रोहित कुलकर्णी',
    phone: '+91 98220 12345',
    projectType: 'new_painting',
    propertyCategory: 'flat',
    paintType: 'texture',
    areaSqFt: '1,250',
    location: 'कोथरूड, पुणे',
    notes: 'हॉलमध्ये गोल्डन टेक्स्चर हवे आहे.',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.isSpam, false);
    assert.equal(result.data.phone, '9822012345');
    assert.equal(result.data.areaSqFt, 1250);
    assert.equal(result.data.budget, 'not_decided');
  }
});

test('validateQuotationInput catches missing fields, invalid phone, and out-of-range area', () => {
  const result = validateQuotationInput({
    name: 'A',
    phone: '123',
    projectType: 'invalid',
    propertyCategory: '',
    paintType: 'interior',
    areaSqFt: '10',
    location: '',
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.errors.name, 'too_short');
    assert.equal(result.errors.phone, 'invalid_phone');
    assert.equal(result.errors.projectType, 'invalid_option');
    assert.equal(result.errors.propertyCategory, 'required');
    assert.equal(result.errors.areaSqFt, 'invalid_area');
    assert.equal(result.errors.location, 'required');
  }
});

test('validateQuotationInput flags honeypot submissions as spam', () => {
  const result = validateQuotationInput({
    name: 'Spam Bot',
    phone: '9822012345',
    projectType: 'new_painting',
    propertyCategory: 'home',
    paintType: 'interior',
    areaSqFt: '1000',
    location: 'Pune',
    website: 'https://spam.example',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.isSpam, true);
  }
});

test('formatWhatsAppUrl builds safe wa.me link and rejects blank numbers', () => {
  assert.equal(formatWhatsAppUrl('', 'नमस्कार'), null);
  assert.equal(formatWhatsAppUrl('12345', 'नमस्कार'), null);
  const url = formatWhatsAppUrl('9822012345', 'नमस्कार!');
  assert.equal(url, 'https://wa.me/919822012345?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%95%E0%A4%BE%E0%A4%B0!');
});

test('isSafeExternalUrl allows http/https and rejects javascript/data schemes', () => {
  assert.equal(isSafeExternalUrl('https://instagram.com/example'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,<script>'), false);
});

test('buildQuotationReference generates consistent uppercase ID format', () => {
  const ts = Date.UTC(2026, 11, 22, 10, 0, 0);
  assert.equal(buildQuotationReference(ts, 'a1b2c3d4'), 'JDP-261222-A1B2C3');
});
