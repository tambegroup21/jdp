import type {
  BudgetOption,
  FieldErrorCode,
  FieldErrorKey,
  Language,
  PaintType,
  ProjectType,
  PropertyCategory,
} from '../shared/quotation';
import { MEDIA_ASSETS } from './media';

export type GalleryCategory = 'all' | 'interior' | 'exterior' | 'texture' | 'decorative';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt: string;
  swatchClass?: string;
  swatchToneLabel?: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  finishLabel: string;
  paletteNote: string;
  description: string;
  image: string;
  imageAlt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface TrustPillar {
  index: string;
  title: string;
  description: string;
}

export interface LocaleContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    gallery: string;
    about: string;
    whyUs: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  langSwitcher: {
    label: string;
    mr: string;
    en: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    glassPanelCaption: string;
    glassPanelNote: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    lead: string;
    enquireLink: string;
    items: ServiceItem[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    lead: string;
    transparencyNote: string;
    filters: Record<GalleryCategory, string>;
    viewDetail: string;
    closeLightbox: string;
    conceptLabel: string;
    compare: {
      eyebrow: string;
      heading: string;
      lead: string;
      beforeLabel: string;
      afterLabel: string;
      sliderLabel: string;
      disclaimer: string;
    };
    items: GalleryItem[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    commitmentsHeading: string;
    commitments: string[];
    sampleCardTitle: string;
    sampleCardNote: string;
  };
  whyUs: {
    eyebrow: string;
    heading: string;
    lead: string;
    items: TrustPillar[];
  };
  quotation: {
    eyebrow: string;
    heading: string;
    lead: string;
    processSteps: Array<{ step: string; title: string; detail: string }>;
    fields: {
      name: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      projectType: { label: string; placeholder: string };
      propertyCategory: { label: string };
      paintType: { label: string; placeholder: string };
      areaSqFt: { label: string; placeholder: string; unit: string };
      location: { label: string; placeholder: string };
      budget: { label: string; optional: string };
      notes: { label: string; placeholder: string };
    };
    options: {
      projectTypes: Record<ProjectType, string>;
      propertyCategories: Record<PropertyCategory, string>;
      paintTypes: Record<PaintType, string>;
      budgets: Record<BudgetOption, string>;
    };
    submit: string;
    submitting: string;
    privacyNote: string;
    successTitle: string;
    successMessage: string;
    referenceLabel: string;
    newRequestCta: string;
    errorBanner: string;
    rateLimitBanner: string;
    errors: Record<FieldErrorCode, string>;
    fieldErrorLabels: Partial<Record<FieldErrorKey, Partial<Record<FieldErrorCode, string>>>>;
  };
  whatsapp: {
    floatingLabel: string;
    prefilledMessage: string;
    sheetTitle: string;
    sheetIntro: string;
    copyCta: string;
    copied: string;
    openFormCta: string;
    unconfiguredNote: string;
    openDirectCta: string;
    closeLabel: string;
  };
  footer: {
    intro: string;
    servicesHeading: string;
    navHeading: string;
    contactHeading: string;
    whatsappCta: string;
    instagramLabel: string;
    locationUnset: string;
    contactUnset: string;
    copyright: string;
  };
}

export const CONTENT: Record<Language, LocaleContent> = {
  mr: {
    meta: {
      title: 'Jadhav Decor & Painting — व्यावसायिक रंगकाम आणि डेकोरेशन सेवा',
      description:
        'अंतर्गत व बाह्य रंगकाम, टेक्स्चर पेंटिंग आणि भिंतींच्या सजावटीसाठी Jadhav Decor & Painting कडून आजच मोफत कोटेशन मिळवा.',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      services: 'सेवा',
      gallery: 'आमचे काम',
      about: 'आमच्याविषयी',
      whyUs: 'आमची वैशिष्ट्ये',
      contact: 'संपर्क',
      cta: 'कोटेशन मिळवा',
      menuOpen: 'मेनू उघडा',
      menuClose: 'मेनू बंद करा',
    },
    langSwitcher: {
      label: 'भाषा निवडा',
      mr: 'मराठी',
      en: 'English',
    },
    hero: {
      eyebrow: 'Jadhav Decor & Painting',
      headline: 'तुमच्या घराला एक नवी ओळख.',
      subheadline: 'रंगकाम आणि सजावटीचा अनुभव, एका नव्या स्तरावर.',
      primaryCta: 'आमचे काम पहा',
      secondaryCta: 'मोफत कोटेशन मिळवा',
      glassPanelCaption: 'मिनिमलिस्ट फिनिश संग्रह',
      glassPanelNote: 'प्युअर व्हाइट · सॉफ्ट सिल्व्हर · सटल शॅम्पेन',
    },
    services: {
      eyebrow: 'आमच्या सेवा',
      heading: 'निवासी व व्यावसायिक जागांसाठी निवडक रंगकाम सेवा',
      lead: 'प्रत्येक भिंतीचा पोत, प्रकाश आणि तुमच्या आवडीचा विचार करून स्वच्छ व टिकाऊ फिनिश दिला जातो.',
      enquireLink: 'कोटेशन विचारा',
      items: [
        {
          id: 'interior-painting',
          index: '01.',
          title: 'अंतर्गत रंगकाम',
          subtitle: 'Interior Painting',
          description:
            'लिव्हिंग रूम, बेडरूम व सिलिंगसाठी पृष्ठभागाची योग्य तयारी, स्मूथ पुट्टी आणि मॅट किंवा सॅटिन फिनिश.',
          image: MEDIA_ASSETS.appleServiceInterior,
          imageAlt: 'सॉफ्ट सिल्व्हर व गॅलरी व्हाइट रंगातील शांत अंतर्गत लिव्हिंग रूमचे नमुना डिझाइन',
          featured: true,
        },
        {
          id: 'exterior-painting',
          index: '02.',
          title: 'बाह्य रंगकाम',
          subtitle: 'Exterior Painting',
          description:
            'ऊन, पाऊस व दमट हवामानापासून इमारतीचे संरक्षण करणारे हवामान-प्रतिरोधक बाह्य कोटिंग आणि स्वच्छ बाह्यरंग.',
          image: MEDIA_ASSETS.appleServiceExterior,
          imageAlt: 'आधुनिक प्युअर व्हाइट व लाइमस्टोन बाह्य रंगकामाचे नमुना दृश्य',
          featured: true,
        },
        {
          id: 'texture-painting',
          index: '03.',
          title: 'टेक्स्चर पेंटिंग',
          subtitle: 'Texture Painting',
          description:
            'हातकाम केलेले लाइमवॉश, व्हेनेशियन प्लास्टर आणि मेटॅलिक शॅम्पेन टेक्स्चर ज्यामुळे भिंतींना नैसर्गिक खोली मिळते.',
          image: MEDIA_ASSETS.appleServiceTexture,
          imageAlt: 'पर्ल व्हाइट व सौम्य शॅम्पेन टेक्स्चर प्लास्टरचा जवळचा नमुना',
        },
        {
          id: 'decorative-wall-finishes',
          index: '04.',
          title: 'भिंतींची आकर्षक सजावट',
          subtitle: 'Decorative Wall Finishes',
          description:
            'फॉयर, हॉल आणि मुख्य भिंतींसाठी चारकोल, टोप व ब्रॉन्झ रेषांच्या सुबक सजावटीचे फिनिश.',
          image: MEDIA_ASSETS.decorativeWall,
          imageAlt: 'ब्रॉन्झ ट्रिम व चारकोल शेडमधील सजावटीची भिंत',
        },
        {
          id: 'commercial-painting',
          index: '05.',
          title: 'व्यावसायिक इमारतींचे रंगकाम',
          subtitle: 'Commercial Painting',
          description:
            'ऑफिस, शोरूम, दुकाने आणि व्यावसायिक स्टुडिओसाठी स्वच्छ, व्यवस्थित आणि वेळेचे भान ठेवून केलेले रंगकाम.',
          image: MEDIA_ASSETS.commercialSpace,
          imageAlt: 'आधुनिक व्यावसायिक ऑफिस रिसेप्शनचे रंगकाम नमुना दृश्य',
        },
        {
          id: 'residential-painting',
          index: '06.',
          title: 'घराचे रंगकाम',
          subtitle: 'Residential Painting',
          description:
            'नवीन फ्लॅट, बंगला किंवा जुन्या घरासाठी तुमच्या कुटुंबाच्या आवडीनुसार शांत आणि सुसंवादी रंगसंगती.',
          swatchClass: 'swatch-plaster-ivory',
          swatchToneLabel: 'वॉर्म आयव्हरी · सिल्की मॅट',
          imageAlt: 'घराच्या रंगकामासाठी वॉर्म आयव्हरी मॅट रंगसंगतीचा नमुना',
        },
        {
          id: 'wall-decoration',
          index: '07.',
          title: 'भिंतींचे डेकोरेशन',
          subtitle: 'Wall Decoration',
          description:
            'अॅक्सेंट वॉल, स्टेंसिल डिझाइन आणि सौम्य रंगछटांच्या मदतीने खोलीचा केंद्रबिंदू आकर्षक बनवणे.',
          swatchClass: 'swatch-plaster-bronze',
          swatchToneLabel: 'डीप चारकोल · म्युटेड ब्रॉन्झ',
          imageAlt: 'भिंतींच्या डेकोरेशनसाठी चारकोल व ब्रॉन्झ नमुना',
        },
        {
          id: 'renovation-painting',
          index: '08.',
          title: 'नूतनीकरणासाठी रंगकाम',
          subtitle: 'Renovation Painting',
          description:
            'जुन्या घराच्या नूतनीकरणात भिंतींचे क्रॅक दुरुस्त करून, प्रायमर व नवीन रंगांनी ताजेतवाने रूप देणे.',
          swatchClass: 'swatch-plaster-sand',
          swatchToneLabel: 'सॉफ्ट बेज · स्टोन फिनिश',
          imageAlt: 'नूतनीकरण रंगकामासाठी सॉफ्ट बेज फिनिश नमुना',
        },
      ],
    },
    gallery: {
      eyebrow: 'डिझाइन व फिनिश संग्रह',
      heading: 'रंगसंगती आणि फिनिशच्या काही संकल्पना',
      lead: 'वेगवेगळ्या प्रकारच्या अंतर्गत, बाह्य आणि टेक्स्चर फिनिशची कल्पना येण्यासाठी निवडक दृश्य नमुने.',
      transparencyNote:
        'टीप: येथे दर्शविलेल्या प्रतिमा या रंगकाम शैली व डिझाइन संकल्पनांचे नमुने (Reference Concepts) आहेत. प्रत्यक्ष पूर्ण झालेल्या कामांची छायाचित्रे भेटीदरम्यान किंवा संवादावेळी सादर केली जातात.',
      filters: {
        all: 'सर्व नमुने',
        interior: 'अंतर्गत',
        exterior: 'बाह्य',
        texture: 'टेक्स्चर',
        decorative: 'डेकोरेटिव्ह',
      },
      viewDetail: 'मोठ्या आकारात पहा',
      closeLightbox: 'बंद करा',
      conceptLabel: 'संकल्पना नमुना',
      compare: {
        eyebrow: 'फिनिश तुलना',
        heading: 'कच्च्या पृष्ठभागापासून आकर्षक फिनिशपर्यंत',
        lead: 'स्लायडर सरकवून साध्या प्रायमर पृष्ठभागाची आणि अंतिम टेक्स्चर फिनिशच्या संकल्पनेची तुलना पहा.',
        beforeLabel: 'प्राथमिक पृष्ठभाग (संकल्पना)',
        afterLabel: 'टेक्स्चर फिनिश (संकल्पना)',
        sliderLabel: 'पृष्ठभाग आणि अंतिम फिनिशची तुलना स्लायडर',
        disclaimer: 'ही तुलना केवळ फिनिशचा प्रभाव समजून घेण्यासाठी तयार केलेली दृश्य संकल्पना आहे.',
      },
      items: [
        {
          id: 'concept-ivory-arch',
          category: 'interior',
          title: 'पेन्टहाऊस सुइट व स्मोक्ड ग्रॅफाईट निश',
          finishLabel: 'वॉर्म आयव्हरी · स्मोक्ड ग्रॅफाईट',
          paletteNote: 'ट्रॅव्हर्टाईन व म्युटेड ब्रॉन्झ कॉन्ट्रास्ट',
          description:
            'शांत वॉर्म आयव्हरी लाइम प्लास्टर भिंती आणि आतमध्ये केलेली स्मोक्ड ग्रॅफाईट आर्किटेक्चरल निश रचना.',
          image: MEDIA_ASSETS.penthouseSuite,
          imageAlt: 'वॉर्म आयव्हरी आणि स्मोक्ड ग्रॅफाईट निशसह लक्झरी बेडरूम संकल्पना',
          aspect: 'wide',
        },
        {
          id: 'concept-sand-lounge',
          category: 'interior',
          title: 'शांत सिल्व्हर लाउंज फिनिश',
          finishLabel: 'सॉफ्ट सिल्व्हर · सॅटिन मॅट',
          paletteNote: 'निवासी हॉलसाठी सुसंवादी रंगसंगती',
          description:
            'साफसफाईस सोपी आणि डोळ्यांना शांत वाटणारी सॅटिन मॅट अंतर्गत भिंत जी नैसर्गिक प्रकाशात सुंदर खुलून दिसते.',
          image: MEDIA_ASSETS.appleServiceInterior,
          imageAlt: 'सॉफ्ट सिल्व्हर सॅटिन मॅट लाउंज भिंतींची संकल्पना',
          aspect: 'square',
        },
        {
          id: 'concept-villa-facade',
          category: 'exterior',
          title: 'समकालीन बाह्य दर्शनी रंगकाम',
          finishLabel: 'प्युअर व्हाइट · शॅम्पेन ट्रिम',
          paletteNote: 'बाह्य हवामान-प्रतिरोधक कोटिंग',
          description:
            'घराच्या बाह्य भिंतींना स्वच्छ, आधुनिक आणि टिकाऊ स्वरूप देणारी व्हाइट व लाइमस्टोनची जोडी.',
          image: MEDIA_ASSETS.appleServiceExterior,
          imageAlt: 'बाह्य इमारतीच्या प्युअर व्हाइट रंगकामाची संकल्पना',
          aspect: 'tall',
        },
        {
          id: 'concept-champagne-trowel',
          category: 'texture',
          title: 'शॅम्पेन प्लास्टर ट्रॉवेल टेक्स्चर',
          finishLabel: 'पर्ल व्हाइट · सौम्य शॅम्पेन शीन',
          paletteNote: 'जवळचा स्पर्शनीय टेक्स्चर नमुना',
          description:
            'साइड लाइटिंगमध्ये सूक्ष्म खोली व कलात्मक पोत देणारा हाताने घडवलेला व्हेनेशियन प्लास्टर नमुना.',
          image: MEDIA_ASSETS.appleServiceTexture,
          imageAlt: 'पर्ल व्हाइट व शॅम्पेन प्लास्टर टेक्स्चर नमुना',
          aspect: 'square',
        },
        {
          id: 'concept-bronze-foyer',
          category: 'decorative',
          title: 'ब्रॉन्झ इनलेसह डेकोरेटिव्ह फॉयर भिंत',
          finishLabel: 'टोप लाइमवॉश · म्युटेड ब्रॉन्झ',
          paletteNote: 'अॅक्सेंट व प्रवेशद्वार भिंतीसाठी',
          description:
            'साध्या भिंतीला आलिशान वास्तुरचनात्मक रूप देण्यासाठी सौम्य चारकोल पट्टा आणि पातळ ब्रॉन्झ रेषांची सजावट.',
          image: MEDIA_ASSETS.decorativeWall,
          imageAlt: 'ब्रॉन्झ इनलेसह डेकोरेटिव्ह फॉयर भिंतीची संकल्पना',
          aspect: 'square',
        },
        {
          id: 'concept-studio-charcoal',
          category: 'decorative',
          title: 'बुटिक ऑफिस रिसेप्शन कॉन्ट्रास्ट',
          finishLabel: 'डीप चारकोल · वॉर्म आयव्हरी',
          paletteNote: 'व्यावसायिक जागेसाठी संतुलित फिनिश',
          description:
            'गडद चारकोल गोलाकार भिंत आणि उबदार आयव्हरी पार्श्वभूमी यामुळे व्यावसायिक जागेत स्पष्ट व्यक्तिमत्त्व तयार होते.',
          image: MEDIA_ASSETS.commercialSpace,
          imageAlt: 'डीप चारकोल आणि वॉर्म आयव्हरी व्यावसायिक रिसेप्शन संकल्पना',
          aspect: 'wide',
        },
      ],
    },
    about: {
      eyebrow: 'आमच्याविषयी',
      heading: 'रंगकामात गुणवत्ता, सजावटीत कल्पकता!',
      paragraphs: [
        'Jadhav Decor & Painting मध्ये प्रत्येक प्रकल्पाकडे केवळ रंगकाम म्हणून न पाहता तुमच्या जागेला नवा श्वास देणारी कारागिरी म्हणून पाहिले जाते. पृष्ठभागाची अचूक तयारी, योग्य प्रायमर व साहित्याची निवड आणि स्वच्छ फिनिशिंग हा आमच्या कामाचा गाभा आहे.',
        'नवीन घर असो, फ्लॅटचे नूतनीकरण असो किंवा व्यावसायिक जागा — ग्राहकांची आवड, प्रकाशयोजना आणि बजेटचा समतोल साधत योग्य मार्गदर्शन देण्यासाठी आम्ही कटिबद्ध आहोत.',
      ],
      commitmentsHeading: 'आमची कार्यपद्धती',
      commitments: [
        'कामापूर्वी जागेची पाहणी आणि स्पष्ट मार्गदर्शन',
        'फर्निचर व फरशीची काळजी घेऊन स्वच्छ कामकाज',
        'बारीक-सारीक कडा, कोपरे व फिनिशिंगवर विशेष लक्ष',
        'प्रत्येक टप्प्यावर ग्राहकाशी पारदर्शक संवाद',
      ],
      sampleCardTitle: 'विचारपूर्वक केलेली रंगसंगती',
      sampleCardNote: 'तुमच्या जागेच्या नैसर्गिक प्रकाशानुसार मॅट, सिल्क आणि टेक्स्चर नमुन्यांची निवड.',
    },
    whyUs: {
      eyebrow: 'आमची वैशिष्ट्ये',
      heading: 'तुमच्या विश्वासास पात्र ठरणारी कार्यपद्धती',
      lead: 'कोणत्याही अनावश्यक आश्वासनांशिवाय, थेट दर्जेदार कारागिरी आणि नीटनेटके सेवेवर आमचा भर आहे.',
      items: [
        {
          index: '01.',
          title: 'गुणवत्तापूर्ण काम',
          description: 'पुट्टी, प्रायमर आणि अंतिम कोट या प्रत्येक टप्प्यावर योग्य पद्धत वापरून टिकाऊ फिनिश.',
        },
        {
          index: '02.',
          title: 'आकर्षक रंगसंगती',
          description: 'खोलीचा आकार, फर्निचर आणि प्रकाश यांचा विचार करून डोळ्यांना सुखावणाऱ्या रंगांचे संयोजन.',
        },
        {
          index: '03.',
          title: 'व्यावसायिक सेवा',
          description: 'कामाचे नियोजन, साहित्य हाताळणी आणि संवादात सुसूत्रता व जबाबदारी.',
        },
        {
          index: '04.',
          title: 'ग्राहकांच्या गरजेनुसार काम',
          description: 'साधे मॅट रंगकाम असो किंवा खास टेक्स्चर भिंत — तुमच्या आवडीनुसार सानुकूल पर्याय.',
        },
        {
          index: '05.',
          title: 'स्वच्छ आणि नीटनेटके काम',
          description: 'मास्किंग व कव्हरिंग करून रंगकाम आणि काम पूर्ण झाल्यावर परिसर स्वच्छ ठेवण्याची काळजी.',
        },
        {
          index: '06.',
          title: 'योग्य मार्गदर्शन',
          description: 'अंतर्गत व बाह्य भिंतींसाठी कोणते रंग व फिनिश अधिक योग्य ठरतील याबद्दल स्पष्ट सल्ला.',
        },
      ],
    },
    quotation: {
      eyebrow: 'मोफत कोटेशन',
      heading: 'तुमच्या प्रकल्पासाठी कोटेशनची विनंती करा',
      lead: 'खालील माहिती भरून पाठवा. आम्ही तुमची विनंती तपासून योग्य मार्गदर्शनासह संपर्क साधू.',
      processSteps: [
        {
          step: '01.',
          title: 'माहिती नोंदवा',
          detail: 'जागेचा प्रकार, अंदाजे क्षेत्रफळ व अपेक्षित रंगकामाची माहिती भरा.',
        },
        {
          step: '02.',
          title: 'पाहणी व चर्चा',
          detail: 'प्रत्यक्ष गरजेनुसार रंगसंगती, फिनिश आणि कामकाजाचा आराखडा ठरवला जातो.',
        },
        {
          step: '03.',
          title: 'स्पष्ट कोटेशन',
          detail: 'निवडलेल्या साहित्य व कामाच्या व्याप्तीनुसार पारदर्शक अंदाज दिला जातो.',
        },
      ],
      fields: {
        name: { label: 'ग्राहकाचे नाव', placeholder: 'उदा. रोहित कुलकर्णी' },
        phone: { label: 'मोबाईल नंबर', placeholder: '१० अंकी मोबाईल नंबर' },
        projectType: { label: 'प्रकल्पाचा प्रकार', placeholder: 'प्रकल्पाचा प्रकार निवडा' },
        propertyCategory: { label: 'जागेचा प्रकार (घर / फ्लॅट / ऑफिस / दुकान)' },
        paintType: { label: 'रंगकामाचा प्रकार', placeholder: 'रंगकामाचा प्रकार निवडा' },
        areaSqFt: { label: 'अंदाजे क्षेत्रफळ', placeholder: 'उदा. 1200', unit: 'चौ. फूट' },
        location: { label: 'ठिकाण', placeholder: 'परिसर व शहर' },
        budget: { label: 'अपेक्षित बजेट', optional: 'ऐच्छिक' },
        notes: { label: 'अतिरिक्त माहिती', placeholder: 'रंगसंगती, टेक्स्चर किंवा इतर काही विशेष गरज असल्यास येथे लिहा...' },
      },
      options: {
        projectTypes: {
          new_painting: 'नवीन बांधकामाचे रंगकाम',
          repainting: 'पुन्हा रंगकाम (Repainting)',
          renovation: 'नूतनीकरणासाठी रंगकाम',
          decorative_work: 'टेक्स्चर / डेकोरेटिव्ह भिंत',
          commercial_fitout: 'व्यावसायिक जागेचे रंगकाम',
        },
        propertyCategories: {
          home: 'घर',
          flat: 'फ्लॅट',
          office: 'ऑफिस',
          shop: 'दुकान',
        },
        paintTypes: {
          interior: 'अंतर्गत रंगकाम',
          exterior: 'बाह्य रंगकाम',
          texture: 'टेक्स्चर पेंटिंग',
          decorative_finish: 'भिंतींची आकर्षक सजावट',
          both_interior_exterior: 'अंतर्गत + बाह्य दोन्ही',
          wall_decoration: 'भिंतींचे डेकोरेशन',
        },
        budgets: {
          not_decided: 'अजून ठरलेले नाही',
          under_50k: '₹५०,००० च्या आत',
          '50k_to_1_5l': '₹५०,००० ते ₹१.५ लाख',
          '1_5l_to_3l': '₹१.५ लाख ते ₹३ लाख',
          above_3l: '₹३ लाखांपेक्षा जास्त',
        },
      },
      submit: 'कोटेशनसाठी विनंती पाठवा',
      submitting: 'विनंती पाठवत आहे...',
      privacyNote: 'तुमची माहिती सुरक्षितरीत्या जतन केली जाते आणि ती केवळ तुमच्या कोटेशन विनंतीसाठी वापरली जाईल.',
      successTitle: 'तुमची कोटेशन विनंती नोंदवली गेली आहे',
      successMessage:
        'धन्यवाद! तुमची माहिती आमच्या सर्व्हरवर सुरक्षितरीत्या जतन झाली आहे. पुढील मार्गदर्शनासाठी खालील संदर्भ क्रमांक जतन करून ठेवा.',
      referenceLabel: 'संदर्भ क्रमांक',
      newRequestCta: 'नवीन विनंती पाठवा',
      errorBanner: 'विनंती पाठवताना अडचण आली. कृपया माहिती तपासून पुन्हा प्रयत्न करा.',
      rateLimitBanner: 'अनेक विनंत्या एकाच वेळी पाठवल्या गेल्या आहेत. कृपया काही मिनिटांनी पुन्हा प्रयत्न करा.',
      errors: {
        required: 'कृपया ही माहिती भरा.',
        too_short: 'कृपया किमान २ अक्षरे लिहा.',
        too_long: 'मजकूर खूप मोठा आहे.',
        invalid_phone: 'कृपया वैध १० अंकी मोबाईल नंबर लिहा.',
        invalid_option: 'कृपया दिलेल्या पर्यायांतून निवड करा.',
        invalid_area: 'कृपया ५० ते ५,००,००० मधील योग्य क्षेत्रफळ लिहा.',
      },
      fieldErrorLabels: {},
    },
    whatsapp: {
      floatingLabel: 'WhatsApp वर संपर्क',
      prefilledMessage:
        'नमस्कार Jadhav Decor & Painting, मला माझ्या घर / जागेच्या रंगकाम आणि डेकोरेशनसाठी मोफत कोटेशन हवे आहे. कृपया माहिती व मार्गदर्शनासाठी संपर्क साधा.',
      sheetTitle: 'WhatsApp चौकशी संदेश',
      sheetIntro:
        'खालील तयार मराठी संदेश वापरून तुम्ही थेट चौकशी करू शकता किंवा कोटेशन फॉर्म भरून तुमची विनंती नोंदवू शकता.',
      copyCta: 'संदेश कॉपी करा',
      copied: 'संदेश कॉपी झाला',
      openFormCta: 'कोटेशन फॉर्म भरा',
      unconfiguredNote:
        'टीप: व्यवसाय मालकाचा अधिकृत WhatsApp क्रमांक अद्याप जोडलेला नाही (VITE_WHATSAPP_NUMBER). तो कॉन्फिगर होताच हे बटण थेट WhatsApp चॅट उघडेल.',
      openDirectCta: 'WhatsApp उघडा',
      closeLabel: 'बंद करा',
    },
    footer: {
      intro:
        'व्यावसायिक अंतर्गत व बाह्य रंगकाम, टेक्स्चर पेंटिंग आणि भिंतींच्या आकर्षक सजावटीसाठी गुणवत्ता व नीटनेटकेपणावर भर देणारी सेवा.',
      servicesHeading: 'सेवा',
      navHeading: 'महत्त्वाचे दुवे',
      contactHeading: 'संपर्क',
      whatsappCta: 'WhatsApp संदेश',
      instagramLabel: 'Instagram',
      locationUnset: 'सेवा क्षेत्र मालकाकडून निश्चित केल्यावर येथे दर्शविले जाईल.',
      contactUnset: 'थेट चौकशीसाठी कृपया कोटेशन फॉर्मचा वापर करा.',
      copyright: '© 2026 Jadhav Decor & Painting. सर्व हक्क राखीव.',
    },
  },
  en: {
    meta: {
      title: 'Jadhav Decor & Painting — Professional Painting & Decoration Services',
      description:
        'Request a free quotation from Jadhav Decor & Painting for interior painting, exterior finishes, texture painting, and decorative walls.',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      gallery: 'Our Work',
      about: 'About',
      whyUs: 'Why Us',
      contact: 'Contact',
      cta: 'Get Quote',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    langSwitcher: {
      label: 'Select language',
      mr: 'मराठी',
      en: 'English',
    },
    hero: {
      eyebrow: 'Jadhav Decor & Painting',
      headline: 'A New Identity for Your Home.',
      subheadline: 'Painting and decorative finishing, elevated to a new standard.',
      primaryCta: 'View Our Work',
      secondaryCta: 'Request a Quote',
      glassPanelCaption: 'Minimalist Finish Collection',
      glassPanelNote: 'Pure White · Soft Silver · Subtle Champagne',
    },
    services: {
      eyebrow: 'Our Services',
      heading: 'Selected Painting & Decoration Offerings',
      lead: 'Every space is prepared with proper putty, primer, and clean finishing tailored to your lighting and preferred palette.',
      enquireLink: 'Request quote',
      items: [
        {
          id: 'interior-painting',
          index: '01.',
          title: 'Interior Painting',
          subtitle: 'अंतर्गत रंगकाम',
          description:
            'Careful surface preparation, smooth putty leveling, and silky matte or satin finishes for living rooms, bedrooms, and ceilings.',
          image: MEDIA_ASSETS.appleServiceInterior,
          imageAlt: 'Concept view of a soft silver and gallery-white contemporary living room',
          featured: true,
        },
        {
          id: 'exterior-painting',
          index: '02.',
          title: 'Exterior Painting',
          subtitle: 'बाह्य रंगकाम',
          description:
            'Weather-resistant exterior coatings designed to protect building facades from sun and rain while keeping lines crisp.',
          image: MEDIA_ASSETS.appleServiceExterior,
          imageAlt: 'Concept view of a crisp pure white minimalist residential facade',
          featured: true,
        },
        {
          id: 'texture-painting',
          index: '03.',
          title: 'Texture Painting',
          subtitle: 'टेक्स्चर पेंटिंग',
          description:
            'Hand-troweled limewash, Venetian plaster, and subtle champagne metallic textures that bring tactile depth to feature walls.',
          image: MEDIA_ASSETS.appleServiceTexture,
          imageAlt: 'Macro concept sample of pearl-white and subtle champagne lime plaster',
        },
        {
          id: 'decorative-wall-finishes',
          index: '04.',
          title: 'Decorative Wall Finishes',
          subtitle: 'भिंतींची आकर्षक सजावट',
          description:
            'Sculpted accent finishes for foyers and feature walls pairing charcoal, warm taupe limewash, and refined bronze detailing.',
          image: MEDIA_ASSETS.decorativeWall,
          imageAlt: 'Concept foyer feature wall with bronze inlay and muted taupe plaster',
        },
        {
          id: 'commercial-painting',
          index: '05.',
          title: 'Commercial Painting',
          subtitle: 'व्यावसायिक इमारतींचे रंगकाम',
          description:
            'Clean, well-coordinated painting services for offices, showrooms, studios, and retail spaces with minimal disruption.',
          image: MEDIA_ASSETS.commercialSpace,
          imageAlt: 'Concept view of an upscale office reception painted in charcoal and warm ivory',
        },
        {
          id: 'residential-painting',
          index: '06.',
          title: 'Residential Painting',
          subtitle: 'घराचे रंगकाम',
          description:
            'Full-home painting for new flats, bungalows, and family residences guided by calm, harmonious color palettes.',
          swatchClass: 'swatch-plaster-ivory',
          swatchToneLabel: 'Warm Ivory · Silky Matte',
          imageAlt: 'Warm ivory silky matte material swatch sample',
        },
        {
          id: 'wall-decoration',
          index: '07.',
          title: 'Wall Decoration',
          subtitle: 'भिंतींचे डेकोरेशन',
          description:
            'Accent walls, subtle tonal layering, and tasteful stencil work to give living areas a distinctive focal surface.',
          swatchClass: 'swatch-plaster-bronze',
          swatchToneLabel: 'Deep Charcoal · Muted Bronze',
          imageAlt: 'Deep charcoal and muted bronze decorative wall swatch sample',
        },
        {
          id: 'renovation-painting',
          index: '08.',
          title: 'Renovation Painting',
          subtitle: 'नूतनीकरणासाठी रंगकाम',
          description:
            'Surface restoration, crack treatment, fresh priming, and full repainting to renew older interiors and exteriors.',
          swatchClass: 'swatch-plaster-sand',
          swatchToneLabel: 'Soft Beige · Stone Wash',
          imageAlt: 'Soft beige stone wash finish swatch sample for renovations',
        },
      ],
    },
    gallery: {
      eyebrow: 'Design & Finish Gallery',
      heading: 'Selected Finish Concepts & Palettes',
      lead: 'Explore interior, exterior, texture, and decorative wall concepts to guide your material and color selection.',
      transparencyNote:
        'Note: These visuals are design and finish reference concepts rather than completed customer sites. Actual site photographs are shared directly during consultation.',
      filters: {
        all: 'All Concepts',
        interior: 'Interior',
        exterior: 'Exterior',
        texture: 'Texture',
        decorative: 'Decorative',
      },
      viewDetail: 'View full frame',
      closeLightbox: 'Close',
      conceptLabel: 'Finish Concept',
      compare: {
        eyebrow: 'Finish Comparison',
        heading: 'From Raw Primer Surface to Refined Finish',
        lead: 'Drag the divider to compare a raw primed wall texture against a layered champagne limewash concept.',
        beforeLabel: 'Raw Primer Surface (Concept)',
        afterLabel: 'Textured Finish (Concept)',
        sliderLabel: 'Before and after finish preview slider',
        disclaimer: 'Visual preview concept illustrating surface transformation rather than a customer site photo.',
      },
      items: [
        {
          id: 'concept-ivory-arch',
          category: 'interior',
          title: 'Penthouse Suite & Smoked Graphite Niche',
          finishLabel: 'Warm Ivory · Smoked Graphite',
          paletteNote: 'Travertine & brushed bronze contrast',
          description:
            'Seamless warm ivory lime plaster framing a recessed smoked graphite headboard niche lit by warm indirect coving.',
          image: MEDIA_ASSETS.penthouseSuite,
          imageAlt: 'Minimalist penthouse bedroom concept with warm ivory plaster and smoked graphite niche',
          aspect: 'wide',
        },
        {
          id: 'concept-sand-lounge',
          category: 'interior',
          title: 'Calm Silver Lounge Finish',
          finishLabel: 'Soft Silver · Satin Matte',
          paletteNote: 'Harmonious palette for living rooms',
          description:
            'A washable satin-matte wall treatment that diffuses natural daylight cleanly across living areas.',
          image: MEDIA_ASSETS.appleServiceInterior,
          imageAlt: 'Soft silver satin matte living room wall finish concept',
          aspect: 'square',
        },
        {
          id: 'concept-villa-facade',
          category: 'exterior',
          title: 'Contemporary Exterior Facade',
          finishLabel: 'Pure White · Champagne Trim',
          paletteNote: 'Weather-resistant exterior coating',
          description:
            'Crisp pure white exterior stucco balanced with pale limestone base planes for timeless architectural poise.',
          image: MEDIA_ASSETS.appleServiceExterior,
          imageAlt: 'Contemporary house facade finished in pure white architectural stucco concept',
          aspect: 'tall',
        },
        {
          id: 'concept-champagne-trowel',
          category: 'texture',
          title: 'Champagne Plaster Trowel Texture',
          finishLabel: 'Pearl White · Soft Champagne Sheen',
          paletteNote: 'Close-up tactile sample',
          description:
            'Fine organic trowel movement crafted to reveal subtle depth under soft grazing daylight.',
          image: MEDIA_ASSETS.appleServiceTexture,
          imageAlt: 'Close-up pearl-white and champagne lime plaster texture wall concept',
          aspect: 'square',
        },
        {
          id: 'concept-bronze-foyer',
          category: 'decorative',
          title: 'Bronze-Inlaid Feature Foyer Wall',
          finishLabel: 'Taupe Limewash · Muted Bronze',
          paletteNote: 'For entryways & statement walls',
          description:
            'Soft charcoal top wash transitioning into muted taupe lime plaster divided by slim inlaid bronze trim lines.',
          image: MEDIA_ASSETS.decorativeWall,
          imageAlt: 'Bronze-inlaid decorative foyer feature wall concept',
          aspect: 'square',
        },
        {
          id: 'concept-studio-charcoal',
          category: 'decorative',
          title: 'Boutique Reception Wall Contrast',
          finishLabel: 'Deep Charcoal · Warm Ivory',
          paletteNote: 'Balanced finish for commercial spaces',
          description:
            'A curved charcoal feature partition anchored beside smooth warm ivory walls for calm executive presence.',
          image: MEDIA_ASSETS.commercialSpace,
          imageAlt: 'Boutique commercial reception painted in deep charcoal and warm ivory concept',
          aspect: 'wide',
        },
      ],
    },
    about: {
      eyebrow: 'About Us',
      heading: 'Quality in Craftsmanship, Imagination in Decor',
      paragraphs: [
        'At Jadhav Decor & Painting, every wall is approached with patience, preparation, and respect for your living or working space. From careful sanding and primer application to crisp edges and clean finish coats, workmanship comes first.',
        'Whether refreshing a single residence, renovating a flat, or finishing a commercial interior, we work closely with you to align shades, textures, and materials with your space and budget.',
      ],
      commitmentsHeading: 'How We Work',
      commitments: [
        'Site walkthrough and clear finish guidance before starting',
        'Careful covering of floors and furniture throughout the job',
        'Dedicated focus on crisp edges, corners, and even coating',
        'Transparent communication from inquiry to final handover',
      ],
      sampleCardTitle: 'Curated Color Pairing',
      sampleCardNote: 'Thoughtful selection of matte, satin, and textured samples matched to your room’s natural light.',
    },
    whyUs: {
      eyebrow: 'Why Choose Us',
      heading: 'A Dependable Approach to Every Project',
      lead: 'Grounded in honest workmanship, neat execution, and clear guidance—without exaggerated promises.',
      items: [
        {
          index: '01.',
          title: 'Quality Workmanship',
          description: 'Consistent putty, priming, and finishing steps for smooth, enduring painted surfaces.',
        },
        {
          index: '02.',
          title: 'Attractive Color Palettes',
          description: 'Balanced shade recommendations that complement natural lighting, flooring, and furnishings.',
        },
        {
          index: '03.',
          title: 'Professional Service',
          description: 'Organized scheduling, respectful site conduct, and attentive project coordination.',
        },
        {
          index: '04.',
          title: 'Tailored to Your Needs',
          description: 'From simple interior repaints to custom decorative walls shaped around your preferences.',
        },
        {
          index: '05.',
          title: 'Clean & Neat Execution',
          description: 'Thorough masking, careful material handling, and tidy handover once work is complete.',
        },
        {
          index: '06.',
          title: 'Honest Guidance',
          description: 'Clear advice on selecting finishes suited for interior durability, textures, or exterior exposure.',
        },
      ],
    },
    quotation: {
      eyebrow: 'Free Quotation',
      heading: 'Request a Quotation for Your Space',
      lead: 'Share your project details below. Your request is validated and saved securely on our server so we can follow up accurately.',
      processSteps: [
        {
          step: '01.',
          title: 'Share Details',
          detail: 'Tell us the property type, approximate area, and desired painting finish.',
        },
        {
          step: '02.',
          title: 'Site Review & Discussion',
          detail: 'We review surface condition, preferred palettes, and project scope with you.',
        },
        {
          step: '03.',
          title: 'Clear Estimate',
          detail: 'Receive a straightforward quotation aligned with your chosen finishes.',
        },
      ],
      fields: {
        name: { label: 'Customer Name', placeholder: 'e.g. Rohit Kulkarni' },
        phone: { label: 'Mobile Number', placeholder: '10-digit Indian mobile number' },
        projectType: { label: 'Project Type', placeholder: 'Select project type' },
        propertyCategory: { label: 'Property Category (Home / Flat / Office / Shop)' },
        paintType: { label: 'Painting Type', placeholder: 'Select painting type' },
        areaSqFt: { label: 'Approximate Area', placeholder: 'e.g. 1200', unit: 'sq. ft.' },
        location: { label: 'Location', placeholder: 'Area and city' },
        budget: { label: 'Expected Budget', optional: 'Optional' },
        notes: { label: 'Additional Details', placeholder: 'Mention color preferences, textures, or timeline notes...' },
      },
      options: {
        projectTypes: {
          new_painting: 'New Construction Painting',
          repainting: 'Repainting',
          renovation: 'Renovation Painting',
          decorative_work: 'Texture / Decorative Wall',
          commercial_fitout: 'Commercial Space Painting',
        },
        propertyCategories: {
          home: 'Home',
          flat: 'Flat',
          office: 'Office',
          shop: 'Shop',
        },
        paintTypes: {
          interior: 'Interior Painting',
          exterior: 'Exterior Painting',
          texture: 'Texture Painting',
          decorative_finish: 'Decorative Wall Finishes',
          both_interior_exterior: 'Interior & Exterior',
          wall_decoration: 'Wall Decoration',
        },
        budgets: {
          not_decided: 'Not decided yet',
          under_50k: 'Under ₹50,000',
          '50k_to_1_5l': '₹50,000 to ₹1.5 Lakh',
          '1_5l_to_3l': '₹1.5 Lakh to ₹3 Lakh',
          above_3l: 'Above ₹3 Lakh',
        },
      },
      submit: 'Send Quotation Request',
      submitting: 'Submitting request...',
      privacyNote: 'Your details are securely stored and used solely to respond to your quotation request.',
      successTitle: 'Quotation Request Received',
      successMessage:
        'Thank you. Your enquiry has been saved securely on our server. Please keep this reference ID for your records.',
      referenceLabel: 'Reference ID',
      newRequestCta: 'Submit Another Request',
      errorBanner: 'Could not submit your request. Please review your details and try again.',
      rateLimitBanner: 'Too many requests sent recently. Please wait a few minutes and try again.',
      errors: {
        required: 'This field is required.',
        too_short: 'Please enter at least 2 characters.',
        too_long: 'This entry is too long.',
        invalid_phone: 'Please enter a valid 10-digit mobile number.',
        invalid_option: 'Please choose a valid option.',
        invalid_area: 'Please enter an area between 50 and 500,000 sq. ft.',
      },
      fieldErrorLabels: {},
    },
    whatsapp: {
      floatingLabel: 'WhatsApp Enquiry',
      prefilledMessage:
        'Hello Jadhav Decor & Painting, I would like a free quotation for painting and decoration work. Please contact me with details.',
      sheetTitle: 'WhatsApp Enquiry Message',
      sheetIntro:
        'Use the prepared message below to enquire directly, or submit your project details through our quotation form.',
      copyCta: 'Copy Message',
      copied: 'Message Copied',
      openFormCta: 'Go to Quotation Form',
      unconfiguredNote:
        'Note: The owner’s WhatsApp number is not yet configured (VITE_WHATSAPP_NUMBER). Once added, this button will open WhatsApp directly.',
      openDirectCta: 'Open WhatsApp',
      closeLabel: 'Close',
    },
    footer: {
      intro:
        'Professional interior and exterior painting, texture finishes, and wall decoration focused on neat workmanship and lasting aesthetics.',
      servicesHeading: 'Services',
      navHeading: 'Quick Links',
      contactHeading: 'Contact',
      whatsappCta: 'WhatsApp Enquiry',
      instagramLabel: 'Instagram',
      locationUnset: 'Service area will appear here once configured by the owner.',
      contactUnset: 'Please use the quotation form to send your enquiry.',
      copyright: '© 2026 Jadhav Decor & Painting. All rights reserved.',
    },
  },
};
