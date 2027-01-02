import SupplierList from '@/components/SupplierList';
import { getText } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, '/suppliers', getText(lang).suppliers);
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getText(lang).suppliers;
  return (
    <div className="page band">
      <h1>{t.heading}</h1>
      <p className="lead">{t.intro}</p>
      <SupplierList lang={lang} />
    </div>
  );
}
