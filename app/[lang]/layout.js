import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/heebo';
import '../globals.css';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { SITE_URL } from '@/data/company';
import { direction, getText, isLanguage, languages } from '@/lib/i18n';

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));
export const metadata = { metadataBase: new URL(SITE_URL) };
export const viewport = { themeColor: '#e4e5e7' };

export default async function Layout({ children, params }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <html lang={lang} dir={direction(lang)}>
      <body>
        <a href="#content" className="skip">{getText(lang).header.skip}</a>
        <Header lang={lang} />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
