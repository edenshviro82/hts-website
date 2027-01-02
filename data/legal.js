import { company } from './company';

// Accessibility statement and privacy policy. docs/LEGAL.md says which law each part answers.
// Describe only what is true of the site today: change this file when analytics, cookies,
// form providers or accessibility change, and update the date.
// A block is a heading (h), a paragraph (p), a list (ul) or the company's contact details (contact).

export const accessibility = {
  en: {
    title: 'Accessibility statement',
    updated: 'Last updated: January 2, 2027',
    blocks: [
      { p: `${company.name} (HTS) wants everyone to be able to use this website, including people with disabilities.` },
      { h: 'Accessibility level' },
      { p: 'The website was built to follow Israeli standard IS 5568 at level AA, which is based on the international WCAG guidelines. On January 2, 2027 all its pages were checked with an automatic accessibility tool, and keyboard use and enlarged display were tested. The website has not yet been checked by an accessibility expert, so some problems may remain.' },
      { h: 'What was done' },
      { ul: [
        'The menu, search, filters and contact form work with a keyboard, and the focused item is marked.',
        'A “Skip to content” link leads past the menu.',
        'Headings, lists and regions are marked for screen readers, and the language and direction of each page are defined.',
        'Images have a text description.',
        'Every form field has a label.',
        'Text and background colors have sufficient contrast.',
        'The display adapts to phones and to enlargement in the browser (Ctrl and +).',
        'Motion is reduced for visitors who chose this in their device settings.',
      ] },
      { h: 'What is not covered' },
      { ul: [
        'Links to suppliers lead to websites that HTS does not run, and their accessibility may differ.',
      ] },
      { h: 'Meeting us' },
      { p: 'HTS has no office that receives visitors. The service is given by phone, by email and in meetings arranged in advance. If you need an accessible meeting place or another adjustment, tell us when we arrange the meeting.' },
      { h: 'Help, and reporting a problem' },
      { p: 'If something on the website is not accessible to you, or you need the information in another way, contact us by phone or email. Please tell us which page it was, what you tried to do, and which browser or assistive technology you use.' },
      { contact: true },
    ],
  },
  he: {
    title: 'הצהרת נגישות',
    updated: 'עודכן לאחרונה: 2 בינואר 2027',
    blocks: [
      { p: 'חברת Hanin Technical Supply Ltd. (HTS) רוצה שכל אדם יוכל להשתמש באתר, ובכלל זה אנשים עם מוגבלות.' },
      { h: 'רמת הנגישות' },
      { p: 'האתר נבנה לפי תקן ישראלי ת״י 5568 ברמה AA, המבוסס על ההנחיות הבינלאומיות WCAG. ב-2 בינואר 2027 נבדקו כל דפי האתר בכלי אוטומטי לבדיקת נגישות, ונבדקו גם השימוש במקלדת והתצוגה המוגדלת. האתר עוד לא נבדק בידי מומחה נגישות, ולכן ייתכן שנשארו בו בעיות.' },
      { h: 'ההתאמות שבוצעו' },
      { ul: [
        'התפריט, החיפוש, הסינון וטופס יצירת הקשר פועלים במקלדת, והפריט הפעיל מסומן.',
        'קישור ״דילוג לתוכן״ מאפשר לעבור מעבר לתפריט.',
        'הכותרות, הרשימות והאזורים מסומנים לקוראי מסך, והשפה והכיוון של כל דף מוגדרים.',
        'לתמונות יש תיאור טקסט.',
        'לכל שדה בטופס יש תווית.',
        'יש ניגוד מספיק בין צבע הטקסט לרקע.',
        'התצוגה מתאימה את עצמה לטלפון ולהגדלה בדפדפן (Ctrl ו-+).',
        'התנועה מצומצמת למי שבחר בכך בהגדרות המכשיר.',
      ] },
      { h: 'מה לא כלול' },
      { ul: [
        'הקישורים לספקים מובילים לאתרים ש-HTS אינה מפעילה, ורמת הנגישות בהם עשויה להיות שונה.',
      ] },
      { h: 'פגישות' },
      { p: 'ל-HTS אין משרד שמקבל קהל. השירות ניתן בטלפון, בדוא״ל ובפגישות שנקבעות מראש. אם דרוש לך מקום פגישה נגיש או התאמה אחרת, אפשר לומר לנו כשקובעים את הפגישה.' },
      { h: 'עזרה ודיווח על בעיה' },
      { p: 'אם משהו באתר לא נגיש לך, או שדרוש לך המידע בדרך אחרת, אפשר לפנות אלינו בטלפון או בדוא״ל. כדאי לציין באיזה דף מדובר, מה ניסית לעשות, ובאיזה דפדפן או טכנולוגיה מסייעת השתמשת.' },
      { contact: true },
    ],
  },
};

export const privacy = {
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: January 2, 2027',
    blocks: [
      { p: `This policy explains what personal information ${company.name} (HTS) collects on this website and what it does with it, under the Israeli Privacy Protection Law, 1981, including Amendment No. 13. HTS controls the information. To contact us:` },
      { contact: true },
      { h: '1. What we collect' },
      { ul: [
        'What you send us in the contact form, by email or by phone: your name, email address, phone number if you gave it, the subject and your message.',
        'Technical information, such as the IP address and browser type, which the company that hosts the website may record in order to run and protect it.',
      ] },
      { p: 'The website sets no cookies and uses no analytics or advertising tools.' },
      { h: '2. Do you have to give it?' },
      { p: 'No law requires you to give us information; it is your choice. Without your name, a way to reply and your message, we cannot answer you. The phone number is optional.' },
      { h: '3. What we use it for' },
      { ul: ['Answering your inquiry and staying in contact about it.', 'Running and protecting the website.', 'Meeting our legal obligations.'] },
      { h: '4. Who receives it' },
      { p: 'We do not sell personal information. We pass it only to:' },
      { ul: [
        'Providers that work for us: website hosting, email and delivery of form messages. Some of them may store information outside Israel.',
        'Authorities, when the law requires it.',
      ] },
      { h: '5. How long we keep it' },
      { p: 'We keep an inquiry for up to 30 days and then delete it. If a business contact follows, or the law requires it, we keep the information for as long as that lasts. The website itself has no database and stores no inquiries.' },
      { h: '6. Security' },
      { p: 'We take reasonable steps to protect the information from access without permission, loss and misuse. No method is completely secure, so please do not send sensitive information in the form.' },
      { h: '7. Your rights' },
      { ul: [
        'To see the information we hold about you.',
        'To ask us to correct or delete information that is wrong, incomplete, unclear or out of date.',
        'To withdraw your consent to our using the information.',
        'To complain to the Privacy Protection Authority in the Israeli Ministry of Justice.',
      ] },
      { p: 'To use these rights, write to:' },
      { contact: 'emails' },
      { h: '8. Changes' },
      { p: 'When this policy changes, the new version and its date will appear on this page.' },
    ],
  },
  he: {
    title: 'מדיניות פרטיות',
    updated: 'עודכן לאחרונה: 2 בינואר 2027',
    blocks: [
      { p: 'המדיניות מסבירה איזה מידע אישי חברת Hanin Technical Supply Ltd. (HTS) אוספת באתר ומה היא עושה בו, לפי חוק הגנת הפרטיות, התשמ״א-1981, ובכלל זה תיקון מס׳ 13. HTS היא בעלת השליטה במידע. אפשר לפנות אלינו כאן:' },
      { contact: true },
      { h: '1. מה אנחנו אוספים' },
      { ul: [
        'מה ששלחתם בטופס יצירת הקשר, בדוא״ל או בטלפון: שם, כתובת דוא״ל, מספר טלפון אם מסרתם אותו, נושא ותוכן ההודעה.',
        'מידע טכני, כמו כתובת IP וסוג הדפדפן, שהחברה שמאחסנת את האתר עשויה לרשום כדי להפעיל אותו ולהגן עליו.',
      ] },
      { p: 'האתר לא שומר עוגיות ולא משתמש בכלי ניתוח או פרסום.' },
      { h: '2. האם חובה למסור את המידע?' },
      { p: 'אין חובה חוקית למסור לנו מידע, והדבר תלוי ברצונכם. בלי שם, דרך לחזור אליכם ותוכן הפנייה לא נוכל לענות. מספר הטלפון אינו חובה.' },
      { h: '3. למה המידע משמש' },
      { ul: ['מענה לפנייה ושמירה על קשר בעניינה.', 'הפעלת האתר והגנה עליו.', 'עמידה בחובות שלנו על פי דין.'] },
      { h: '4. למי המידע נמסר' },
      { p: 'איננו מוכרים מידע אישי. אנחנו מעבירים אותו רק אל:' },
      { ul: [
        'ספקים שעובדים עבורנו: אחסון האתר, דוא״ל ומשלוח ההודעות מהטופס. חלקם עשויים לשמור מידע מחוץ לישראל.',
        'רשויות, כשהחוק מחייב.',
      ] },
      { h: '5. כמה זמן המידע נשמר' },
      { p: 'אנחנו שומרים פנייה עד 30 יום, ואז מוחקים אותה. אם נוצר בעקבותיה קשר עסקי, או שהחוק מחייב, המידע נשמר כל עוד הדבר נמשך. לאתר עצמו אין מסד נתונים, והוא לא שומר פניות.' },
      { h: '6. אבטחת מידע' },
      { p: 'אנחנו נוקטים אמצעים סבירים כדי להגן על המידע מפני גישה ללא רשות, אובדן ושימוש לרעה. אין שיטה בטוחה לחלוטין, ולכן נבקש לא לשלוח בטופס מידע רגיש.' },
      { h: '7. הזכויות שלכם' },
      { ul: [
        'לעיין במידע שיש לנו עליכם.',
        'לבקש לתקן או למחוק מידע שגוי, חלקי, לא ברור או לא מעודכן.',
        'לחזור בכם מההסכמה לשימוש במידע.',
        'להתלונן ברשות להגנת הפרטיות במשרד המשפטים.',
      ] },
      { p: 'כדי לממש את הזכויות, אפשר לכתוב אל:' },
      { contact: 'emails' },
      { h: '8. שינויים' },
      { p: 'כשהמדיניות תשתנה, הנוסח החדש והתאריך שלו יופיעו בדף זה.' },
    ],
  },
};
