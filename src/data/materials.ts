import type { Language } from '../shared/quotation';

export interface MaterialStudy {
  id: string;
  index: string;
  hex: string;
  swatchClass: string;
  name: Record<Language, string>;
  originNote: Record<Language, string>;
  sheen: Record<Language, string>;
  lightBehavior: Record<Language, string>;
  bestFor: Record<Language, string>;
  description: Record<Language, string>;
}

export const MATERIAL_STUDIES: MaterialStudy[] = [
  {
    id: 'pure-white-matte',
    index: '01',
    hex: '#FFFFFF',
    swatchClass: 'swatch-plaster-ivory',
    name: {
      mr: 'प्युअर व्हाइट अल्ट्रा मॅट',
      en: 'Pure White Ultra Matte',
    },
    originNote: {
      mr: 'गॅलरी-ग्रेड मॅट फिनिश संकल्पना',
      en: 'Gallery-grade matte finish concept',
    },
    sheen: {
      mr: 'अल्ट्रा मॅट',
      en: 'Ultra Matte',
    },
    lightBehavior: {
      mr: 'दिवसाचा प्रकाश स्वच्छ व समान पसरवते',
      en: 'Reflects daylight evenly without glare',
    },
    bestFor: {
      mr: 'लिव्हिंग रूम · सिलिंग · मिनिमलिस्ट हॉल',
      en: 'Living Salons · Ceilings · Open Galleries',
    },
    description: {
      mr: 'प्रशस्त व शांत घरांसाठी निर्मळ, उजळ आणि कालातीत पार्श्वभूमी तयार करणारी स्मूथ मॅट फिनिश.',
      en: 'A serene, zero-glare architectural white designed to expand perceived volume and soften natural shadows.',
    },
  },
  {
    id: 'soft-silver-satin',
    index: '02',
    hex: '#F5F5F7',
    swatchClass: 'swatch-plaster-sand',
    name: {
      mr: 'सॉफ्ट सिल्व्हर सॅटिन',
      en: 'Soft Silver Satin',
    },
    originNote: {
      mr: 'वॉशेबल मिनरल सॅटिन संकल्पना',
      en: 'Washable mineral satin concept',
    },
    sheen: {
      mr: 'सॉफ्ट सॅटिन',
      en: 'Soft Satin',
    },
    lightBehavior: {
      mr: 'भिंतींना सौम्य थंडावा आणि स्वच्छ खोली देते',
      en: 'Adds quiet architectural tonal relief',
    },
    bestFor: {
      mr: 'बेडरूम · कॉरिडॉर · ऑफिस स्पेसेस',
      en: 'Bedrooms · Corridors · Studio Spaces',
    },
    description: {
      mr: 'पांढऱ्या रंगापेक्षा किंचित मऊ आणि डोळ्यांना शांत वाटणारी सिल्व्हर छटा — साफसफाईस सोपी व दैनंदिन वापरासाठी आदर्श.',
      en: 'A whisper-soft cool neutral that sits effortlessly between crisp daylight and modern architectural joinery.',
    },
  },
  {
    id: 'subtle-champagne',
    index: '03',
    hex: '#C5A572',
    swatchClass: 'swatch-plaster-bronze',
    name: {
      mr: 'सटल शॅम्पेन लाइमवॉश',
      en: 'Subtle Champagne Limewash',
    },
    originNote: {
      mr: 'हातकामाची टेक्सचर संकल्पना',
      en: 'Hand-troweled texture concept',
    },
    sheen: {
      mr: 'म्युटेड सिल्क',
      en: 'Muted Silk',
    },
    lightBehavior: {
      mr: 'तिरक्या प्रकाशात हलका उबदार पोत उलगडते',
      en: 'Reveals delicate organic texture in raking light',
    },
    bestFor: {
      mr: 'फॉयर भिंती · मुख्य अॅक्सेंट पॅनेल · लाउंज',
      en: 'Foyer Features · Statement Walls · Lounges',
    },
    description: {
      mr: 'अतिरिक्त चकाकी टाळून मोजक्या भिंतींवर सौम्य उबदारपणा व स्पर्शनीय पोत आणणारी शॅम्पेन फिनिश.',
      en: 'Restrained champagne warmth crafted for singular accent planes without excessive metallic gloss.',
    },
  },
  {
    id: 'deep-charcoal-matte',
    index: '04',
    hex: '#1D1D1F',
    swatchClass: 'swatch-graphite-glass',
    name: {
      mr: 'डीप चारकोल वेल्वेट मॅट',
      en: 'Deep Charcoal Velvet Matte',
    },
    originNote: {
      mr: 'निवडक कॉन्ट्रास्ट फिनिश संकल्पना',
      en: 'Selective contrast finish concept',
    },
    sheen: {
      mr: 'वेल्वेट मॅट',
      en: 'Velvet Matte',
    },
    lightBehavior: {
      mr: 'पांढऱ्या भिंती आणि कोव्ह लाइटला उठाव देते',
      en: 'Anchors bright walls and indirect cove lighting',
    },
    bestFor: {
      mr: 'स्टडी वॉल · रिसेप्शन · हेडबोर्ड निश',
      en: 'Study Walls · Receptions · Headboard Niches',
    },
    description: {
      mr: 'मुख्यतः उजळ जागेत संतुलित कॉन्ट्रास्ट निर्माण करण्यासाठी वापरली जाणारी अचूक चारकोल छटा.',
      en: 'Applied sparingly in recessed niches or architectural frames to lend quiet grounding contrast.',
    },
  },
];
