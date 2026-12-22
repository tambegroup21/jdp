import { isSafeExternalUrl } from '../shared/quotation';

function readEnv(key: string): string {
  const value = import.meta.env[key];
  return typeof value === 'string' ? value.trim() : '';
}

const rawInstagram = readEnv('VITE_INSTAGRAM_URL');

export const BUSINESS_CONFIG = {
  brandName: 'Jadhav Decor & Painting',
  whatsappNumber: readEnv('VITE_WHATSAPP_NUMBER'),
  phone: readEnv('VITE_BUSINESS_PHONE'),
  email: readEnv('VITE_BUSINESS_EMAIL'),
  locationMr: readEnv('VITE_BUSINESS_LOCATION_MR'),
  locationEn: readEnv('VITE_BUSINESS_LOCATION_EN'),
  instagramUrl: isSafeExternalUrl(rawInstagram) ? rawInstagram : '',
} as const;
