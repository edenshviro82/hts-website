import ProductList from '@/components/ProductList';
import { getText } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, '/products', getText(lang).products);
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getText(lang).products;
  return (
    <div className="page band">
      <h1>{t.heading}</h1>
      <p className="lead">{t.intro}</p>
      <ProductList lang={lang} />
    </div>
  );
}
