import ContactForm from '@/components/ContactForm';
import ContactLinks from '@/components/ContactLinks';
import { getText } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, '/contact', getText(lang).contact);
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getText(lang).contact;
  return (
    <div className="page band">
      <h1>{t.heading}</h1>
      <p className="lead">{t.intro}</p>
      <div className="contact">
        <ContactForm lang={lang} />
        <div>
          <h2 className="small-title">{t.direct}</h2>
          <ContactLinks lang={lang} />
        </div>
      </div>
    </div>
  );
}
