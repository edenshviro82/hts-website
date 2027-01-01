import { company } from './company';

// Accessibility statement and privacy policy.
// The English text comes from the previous site. The Hebrew text is a translation that HTS has to approve.
// A block is a heading (h), a paragraph (p), a list (ul) or the company's contact details (contact).

export const accessibility = {
  en: {
    title: 'Accessibility statement',
    updated: 'Last updated: October 14, 2026',
    blocks: [
      { p: `At ${company.name} (HTS), we place great importance on making our website accessible to all users, including individuals with disabilities. We strive to ensure that everyone can enjoy an equal, respectful, and accessible browsing experience.` },
      { h: 'Accessibility measures implemented' },
      { ul: [
        'The website complies with the Israeli accessibility standard IS 5568, aligned with the international WCAG 2.1 Level AA guidelines.',
        'The website supports popular browsers and mobile accessibility.',
        'Text size can be increased or decreased using keyboard shortcuts (Ctrl +/−).',
        'Images include descriptive alternative text (alt).',
        'The site structure is clear and allows navigation via keyboard.',
        'Colors were selected to ensure sufficient contrast between text and background.',
      ] },
      { h: 'Additional accessibility features' },
      { ul: [
        'Semantic headings and HTML tags are used to support screen readers.',
        'Forms include clear labels and field instructions.',
        'A “Skip to content” option allows users to jump directly to the main section.',
      ] },
      { h: 'Ongoing commitment' },
      { p: 'We continuously invest efforts and resources to improve the accessibility of our website, ensuring equal service for all members of the public, including people with disabilities.' },
      { h: 'Contact for support' },
      { p: 'If you encounter any accessibility issue or have suggestions for improvement, please contact us:' },
      { contact: true },
    ],
  },
  he: {
    title: 'הצהרת נגישות',
    updated: 'עודכן לאחרונה: 14 באוקטובר 2026',
    blocks: [
      { p: 'ב-Hanin Technical Supply (HTS) אנחנו מייחסים חשיבות רבה להנגשת האתר לכלל המשתמשים, ובהם אנשים עם מוגבלות. אנחנו פועלים כדי שכל אדם ייהנה מחוויית גלישה שוויונית, מכבדת ונגישה.' },
      { h: 'התאמות הנגישות באתר' },
      { ul: [
        'האתר עומד בתקן הנגישות הישראלי ת״י 5568, בהתאם להנחיות הבינלאומיות WCAG 2.1 ברמה AA.',
        'האתר תומך בדפדפנים הנפוצים ובשימוש נגיש בטלפון הנייד.',
        'אפשר להגדיל ולהקטין את הטקסט בקיצורי מקלדת (Ctrl +/−).',
        'לתמונות יש טקסט חלופי (alt) המתאר אותן.',
        'מבנה האתר ברור ומאפשר ניווט במקלדת.',
        'הצבעים נבחרו כך שיהיה ניגוד מספיק בין הטקסט לרקע.',
      ] },
      { h: 'התאמות נוספות' },
      { ul: [
        'האתר בנוי בכותרות ובתגיות HTML סמנטיות, לתמיכה בקוראי מסך.',
        'בטפסים יש תוויות ברורות והנחיות למילוי השדות.',
        'קישור ״דילוג לתוכן״ מאפשר לעבור ישירות לאזור המרכזי.',
      ] },
      { h: 'מחויבות מתמשכת' },
      { p: 'אנחנו ממשיכים להשקיע מאמצים ומשאבים בשיפור נגישות האתר, כדי לתת שירות שוויוני לכלל הציבור, ובו אנשים עם מוגבלות.' },
      { h: 'פנייה בנושא נגישות' },
      { p: 'נתקלתם בבעיית נגישות או שיש לכם הצעה לשיפור? אפשר לפנות אלינו:' },
      { contact: true },
    ],
  },
};

export const privacy = {
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: October 14, 2026',
    blocks: [
      { p: `${company.name} (“HTS”, “we”, “us”, or “our”) respects your privacy and processes personal data in accordance with the Israeli Privacy Protection Law, 1981, and its Amendment No. 13.` },
      { h: '1. Information we collect' },
      { ul: [
        'Information you voluntarily provide: name, email address, phone number, and details submitted via contact forms.',
        'Automatically collected data: IP address, browser type, operating system, visit duration, and site usage patterns (via cookies and analytics tools).',
      ] },
      { h: '2. Purpose of data processing' },
      { ul: ['Providing and improving our services.', 'Responding to inquiries and maintaining customer relations.', 'Compliance with legal obligations.'] },
      { h: '3. Data sharing and storage' },
      { p: 'We do not sell or transfer personal data to third parties, except:' },
      { ul: ['Authorized service providers (e.g., hosting or analytics).', 'Authorities as required by law.'] },
      { h: '4. Data security' },
      { p: 'We take reasonable organizational and technological measures to protect personal data from unauthorized access, loss, or misuse.' },
      { h: '5. Your rights' },
      { p: 'In accordance with Amendment No. 13 to the Privacy Protection Law, users are entitled to:' },
      { ul: ['Access their personal data.', 'Request correction or deletion of information.', 'Withdraw consent to data processing.'] },
      { p: 'Requests should be sent to:' },
      { contact: 'emails' },
      { h: '6. Changes to this policy' },
      { p: 'We reserve the right to update this policy from time to time. Updates will be published on this page and will take effect upon publication.' },
    ],
  },
  he: {
    title: 'מדיניות פרטיות',
    updated: 'עודכן לאחרונה: 14 באוקטובר 2026',
    blocks: [
      { p: 'Hanin Technical Supply (״HTS״, ״אנחנו״) מכבדת את פרטיותכם ומעבדת מידע אישי בהתאם לחוק הגנת הפרטיות, התשמ״א-1981, ולתיקון מס׳ 13 לחוק.' },
      { h: '1. המידע שאנחנו אוספים' },
      { ul: [
        'מידע שאתם מוסרים מרצונכם: שם, כתובת דוא״ל, מספר טלפון ופרטים שנשלחים בטופסי יצירת קשר.',
        'מידע שנאסף אוטומטית: כתובת IP, סוג הדפדפן, מערכת ההפעלה, משך הביקור ודפוסי השימוש באתר (באמצעות עוגיות וכלי ניתוח).',
      ] },
      { h: '2. מטרות עיבוד המידע' },
      { ul: ['מתן השירותים שלנו ושיפורם.', 'מענה לפניות ושמירה על קשרי לקוחות.', 'עמידה בחובות על פי דין.'] },
      { h: '3. שיתוף מידע ואחסונו' },
      { p: 'איננו מוכרים או מעבירים מידע אישי לצדדים שלישיים, למעט:' },
      { ul: ['ספקי שירות מורשים (למשל אחסון או ניתוח נתונים).', 'רשויות, כנדרש על פי דין.'] },
      { h: '4. אבטחת מידע' },
      { p: 'אנחנו נוקטים אמצעים ארגוניים וטכנולוגיים סבירים כדי להגן על מידע אישי מפני גישה לא מורשית, אובדן או שימוש לרעה.' },
      { h: '5. הזכויות שלכם' },
      { p: 'בהתאם לתיקון מס׳ 13 לחוק הגנת הפרטיות, המשתמשים רשאים:' },
      { ul: ['לעיין במידע האישי שלהם.', 'לבקש לתקן או למחוק מידע.', 'לחזור בהם מהסכמתם לעיבוד המידע.'] },
      { p: 'בקשות יש לשלוח אל:' },
      { contact: 'emails' },
      { h: '6. שינויים במדיניות' },
      { p: 'אנחנו רשאים לעדכן מדיניות זו מעת לעת. עדכונים יפורסמו בדף זה וייכנסו לתוקף עם פרסומם.' },
    ],
  },
};
