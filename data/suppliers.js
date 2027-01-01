// The manufacturers HTS represents.
// url: null = no working link is known, so the site shows the supplier without one.
// featured: true = shown on the home page.

export const supplierCategories = [
  { id: 'processing', en: 'Processing equipment', he: 'ציוד עיבוד' },
  { id: 'filling-packaging', en: 'Filling & packaging', he: 'מילוי ואריזה' },
  { id: 'serialization', en: 'Serialization', he: 'סריאליזציה' },
  { id: 'tooling', en: 'Tooling & components', he: 'כלים ורכיבים' },
  { id: 'glass', en: 'Glass & containers', he: 'זכוכית ומכלים' },
  { id: 'general', en: 'General machinery', he: 'מכונות כלליות' },
];

export const suppliers = [
  {
    id: 'antares-vision',
    name: 'Antares Vision',
    category: 'serialization',
    url: 'https://antaresvisiongroup.com/lifescience/',
    featured: true,
    en: 'Inspection and track & trace systems for pharmaceutical security and traceability.',
    he: 'מערכות בדיקה, מעקב ואיתור לאבטחת תרופות ולעקיבות.',
  },
  {
    id: 'ballerstaedt',
    name: 'Ballerstaedt',
    category: 'filling-packaging',
    url: 'https://www.ballerstaedt.de/en/',
    en: 'Aluminum heat sealing systems.',
    he: 'מערכות איטום בחום לאלומיניום.',
  },
  {
    id: 'feton',
    name: 'Feton',
    category: 'filling-packaging',
    url: 'https://www.feton.com',
    en: 'Manual capsule filling and loading machines.',
    he: 'מכונות ידניות למילוי ולטעינה של כמוסות.',
  },
  {
    id: 'griso-tec',
    name: 'Griso Tec',
    category: 'general',
    url: 'https://www.grisotec.com',
    en: 'Manual and semiautomatic tabletop machines for filling, closing, and coding across various industries.',
    he: 'מכונות שולחניות ידניות וחצי אוטומטיות למילוי, סגירה וקידוד במגוון תעשיות.',
  },
  {
    id: 'ima-sarong',
    name: 'IMA Sarong',
    category: 'filling-packaging',
    url: 'https://imagroup.com/brands/ima-sarong-s-r-l/',
    en: 'Thermoforming machines, packaging materials, and contract services.',
    he: 'מכונות תרמופורמינג, חומרי אריזה ושירותי קבלנות.',
  },
  {
    id: 'ima-active',
    name: 'IMA Active',
    category: 'processing',
    url: 'https://imagroup.com/brands/ima-active/',
    featured: true,
    en: 'Full range of machines for processing and producing solid dose products including granulation, tablet pressing, and capsule filling.',
    he: 'מגוון מלא של מכונות לעיבוד ולייצור של מוצרים במינון מוצק, כולל גרנולציה, כבישת טבליות ומילוי כמוסות.',
  },
  {
    id: 'ima-industries',
    name: 'IMA Industries',
    category: 'filling-packaging',
    url: 'https://imagroup.com/',
    en: 'Packaging machines for tea, coffee, confectionery, food, and cosmetics.',
    he: 'מכונות אריזה לתה, קפה, ממתקים, מזון וקוסמטיקה.',
  },
  {
    id: 'ima-life',
    name: 'IMA Life',
    category: 'processing',
    url: 'https://imagroup.com/brands/ima-life/',
    featured: true,
    en: 'Machines for pharmaceutical washing, sterilizing, filling, freeze-drying, and labeling in aseptic environments.',
    he: 'מכונות לשטיפה, עיקור, מילוי, ייבוש בהקפאה ותיוג של תרופות בסביבה אספטית.',
  },
  {
    id: 'ima-safe',
    name: 'IMA Safe',
    category: 'filling-packaging',
    url: 'https://imagroup.com/brands/ima-safe/',
    featured: true,
    en: 'Complete primary and secondary packaging lines for the pharmaceutical and extra-pharma industries.',
    he: 'קווי אריזה ראשונית ומשנית מלאים לתעשיית התרופות ולתעשיות נוספות.',
  },
  {
    id: 'iso',
    name: 'ISO',
    category: 'glass',
    // The old address no longer belongs to the company. Waiting for a current one.
    url: null,
    en: 'Glass vials, bottles, and containers for pharma industries.',
    he: 'בקבוקונים, בקבוקים ומכלי זכוכית לתעשיית התרופות.',
  },
  {
    id: 'lytzen',
    name: 'Lytzen',
    category: 'processing',
    url: 'https://www.lytzen.com',
    en: 'Specialist in ovens for pharmaceutical and plastic industries.',
    he: 'מומחית לתנורים לתעשיות התרופות והפלסטיק.',
  },
  {
    id: 'maschinpex',
    name: 'Maschinpex',
    category: 'general',
    url: 'https://www.maschinpex.de',
    en: 'Inspection, sorting, and feeding equipment for pharmaceuticals and confectionery.',
    he: 'ציוד לבדיקה, מיון והזנה לתרופות ולממתקים.',
  },
  {
    id: 'mucon',
    name: 'Mucon',
    category: 'tooling',
    url: 'https://fhn.coperion.com/brands/mucon/',
    en: 'Valves and discharge aids for processing systems.',
    he: 'שסתומים ועזרי פריקה למערכות עיבוד.',
  },
  {
    id: 'mueller',
    name: 'Mueller',
    category: 'processing',
    url: 'https://www.mueller-group.com/drumtec',
    en: 'Dust-free powder handling and process equipment modules.',
    he: 'שינוע אבקות ללא פיזור אבק ומודולים של ציוד תהליך.',
  },
  {
    id: 'mueller-mueller',
    name: 'Mueller + Mueller',
    category: 'glass',
    url: 'https://www.mmjoh-glas.com',
    en: 'Primary packaging from tubular glass for pharmaceuticals.',
    he: 'אריזה ראשונית לתרופות מזכוכית צינורית.',
  },
  {
    id: 'rbp',
    name: 'RBP',
    category: 'filling-packaging',
    url: 'https://www.rbp.de/en',
    en: 'Specialized in emptying pharmaceutical blister packs.',
    he: 'מתמחה בריקון אריזות בליסטר של תרופות.',
  },
  {
    id: 'roeltgen',
    name: 'Roeltgen',
    category: 'tooling',
    url: 'https://www.roeltgen.de',
    en: 'Signing, marking, and coding systems for demanding clients.',
    he: 'מערכות הטבעה, סימון וקידוד ללקוחות תובעניים.',
  },
  {
    id: 'russell-finex',
    name: 'Russell Finex',
    category: 'processing',
    url: 'https://www.russellfinex.com',
    featured: true,
    en: 'Mesh separation tech including sieves, separators, and filters.',
    he: 'טכנולוגיית הפרדה ברשת: נפות, מפרידים ומסננים.',
  },
  {
    id: 'silverson',
    name: 'Silverson',
    category: 'processing',
    url: 'https://www.silverson.com/',
    featured: true,
    en: 'High shear mixers for global processing and manufacturing.',
    he: 'מערבלי גזירה גבוהה לעיבוד ולייצור.',
  },
];

// Named on products only; they are not on the suppliers page.
export const otherMakers = [
  { id: 'ima', name: 'IMA', url: 'https://imagroup.com/' },
  { id: 'romaco-kilian', name: 'Romaco Kilian', url: 'https://www.romaco.com/' },
];

const byId = new Map([...suppliers, ...otherMakers].map((s) => [s.id, s]));

export function getMaker(id) {
  const maker = byId.get(id);
  if (!maker) throw new Error(`Unknown supplier id "${id}" in data/products.js`);
  return maker;
}
