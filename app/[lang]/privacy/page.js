import LegalPage from '@/components/LegalPage';
import { privacy } from '@/data/legal';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, blocks } = privacy[lang];
  return pageMetadata(lang, '/privacy', { title, description: blocks[0].p });
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <LegalPage lang={lang} page={privacy} />;
}
