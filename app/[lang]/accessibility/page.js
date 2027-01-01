import LegalPage from '@/components/LegalPage';
import { accessibility } from '@/data/legal';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, blocks } = accessibility[lang];
  return pageMetadata(lang, '/accessibility', { title, description: blocks[0].p });
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <LegalPage lang={lang} page={accessibility} />;
}
