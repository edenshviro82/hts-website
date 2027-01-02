import Clients from '@/components/Clients';
import { clients } from '@/data/clients';
import { getText } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, '/about-us', getText(lang).about);
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getText(lang);
  return (
    <div className="page band">
      <h1>{t.about.heading}</h1>
      <div className="story">
        {t.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
      <h2 className="small-title">{t.home.clients}</h2>
      <Clients clients={clients} note={t.home.clientsNote} />
    </div>
  );
}
