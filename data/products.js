// stage = where the product belongs in production. The same four stages are on the home page.
// makers = ids from data/suppliers.js. Empty = the site says "contact us".

export const stages = [
  {
    id: 'process',
    image: '/images/studio/process.jpg',
    en: 'Process',
    he: 'עיבוד',
    text: {
      en: 'Granulation, mixers, sieves, tablet presses and valves',
      he: 'גרנולציה, מערבלים, נפות, מכבשי טבליות ושסתומים',
    },
    alt: {
      en: 'Rows of white tablets with one red tablet',
      he: 'שורות של טבליות לבנות וביניהן טבלייה אדומה אחת',
    },
  },
  {
    id: 'filling',
    image: '/images/studio/filling.jpg',
    en: 'Filling',
    he: 'מילוי',
    text: {
      en: 'Capsule, liquid, powder and tube filling machines',
      he: 'מכונות למילוי כמוסות, נוזלים, אבקות ושפופרות',
    },
    alt: {
      en: 'Clear capsules standing in steel rings, one of them red',
      he: 'כמוסות שקופות בטבעות פלדה, אחת מהן אדומה',
    },
  },
  {
    id: 'packaging',
    image: '/images/studio/packaging.jpg',
    en: 'Packaging',
    he: 'אריזה',
    text: {
      en: 'Packing, capping and labelling machines, vials and caps',
      he: 'מכונות אריזה, סגירה ותיוג, בקבוקונים ומכסים',
    },
    alt: {
      en: 'Blister packs of white tablets with one red tablet',
      he: 'אריזות בליסטר של טבליות לבנות וביניהן טבלייה אדומה אחת',
    },
  },
  {
    id: 'inspection',
    image: '/images/studio/inspection.jpg',
    en: 'Inspection',
    he: 'בדיקה',
    text: {
      en: 'Inspection, counting, and track & trace systems',
      he: 'מערכות בדיקה, ספירה, מעקב ואיתור',
    },
    alt: {
      en: 'White cartons with barcodes around one red carton',
      he: 'קרטונים לבנים עם ברקוד סביב קרטון אדום אחד',
    },
  },
];

export const products = [
  { id: 'granulation', stage: 'process', en: 'Granulation', he: 'גרנולציה', makers: [] },
  { id: 'mixers', stage: 'process', en: 'Mixers', he: 'מערבלים', makers: ['silverson'] },
  { id: 'sieves', stage: 'process', en: 'Sieves', he: 'נפות', makers: ['russell-finex'] },
  { id: 'tablet-press', stage: 'process', en: 'Tablet presses', he: 'מכבשי טבליות', makers: ['romaco-kilian'] },
  { id: 'valves', stage: 'process', en: 'Valves', he: 'שסתומים', makers: ['ima-active', 'mucon', 'mueller'] },
  { id: 'containers', stage: 'process', en: 'Containers', he: 'מכלים', makers: ['mueller'] },
  { id: 'drums', stage: 'process', en: 'Drums', he: 'חביות', makers: ['mueller'] },
  { id: 'washing', stage: 'process', en: 'Washing and cleaning', he: 'שטיפה וניקוי', makers: ['ima-active', 'mueller', 'maschinpex'] },

  { id: 'capsule-filling', stage: 'filling', en: 'Capsule filling', he: 'מילוי כמוסות', makers: ['ima-active', 'feton'] },
  { id: 'liquid-filling', stage: 'filling', en: 'Liquid filling', he: 'מילוי נוזלים', makers: ['ima-industries', 'ima-life', 'ima-safe', 'griso-tec'] },
  { id: 'powder-filling', stage: 'filling', en: 'Powder filling', he: 'מילוי אבקות', makers: ['ima-active'] },
  { id: 'tube-filling', stage: 'filling', en: 'Tube filling', he: 'מילוי שפופרות', makers: ['ima-active', 'ima-safe', 'griso-tec'] },

  { id: 'packing-machines', stage: 'packaging', en: 'Packing machines', he: 'מכונות אריזה', makers: ['ima-industries', 'ima-safe'] },
  { id: 'capping', stage: 'packaging', en: 'Capping machines', he: 'מכונות סגירה', makers: ['ima-safe', 'ima-industries'] },
  { id: 'labelling', stage: 'packaging', en: 'Labelling', he: 'תיוג', makers: ['ima'] },
  { id: 'lifting-columns', stage: 'packaging', en: 'Lifting columns', he: 'עמודי הרמה', makers: ['ima'] },
  { id: 'vials', stage: 'packaging', en: 'Vials', he: 'בקבוקונים', makers: ['mueller-mueller', 'iso'] },
  { id: 'caps', stage: 'packaging', en: 'Caps', he: 'מכסים', makers: [] },
  { id: 'capsules', stage: 'packaging', en: 'Capsules', he: 'כמוסות', makers: [] },

  { id: 'inspection', stage: 'inspection', en: 'Inspection', he: 'בדיקה', makers: ['antares-vision', 'maschinpex'] },
  { id: 'counting', stage: 'inspection', en: 'Counting machines', he: 'מכונות ספירה', makers: ['ima'] },
  { id: 'track-trace', stage: 'inspection', en: 'Track & trace', he: 'מעקב ואיתור', makers: ['antares-vision', 'maschinpex'] },
];
