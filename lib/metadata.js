import { company } from '@/data/company';
import { getText, languages } from './i18n';

// path: '' for the home page, otherwise '/suppliers' and so on.
export function pageMetadata(lang, path, { title, description }) {
  const fullTitle = path === '' ? title : `${title} | HTS`;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: {
        ...Object.fromEntries(languages.map((l) => [l, `/${l}${path}`])),
        'x-default': `/en${path}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `/${lang}${path}`,
      siteName: company.name,
      locale: lang === 'he' ? 'he_IL' : 'en_US',
      type: 'website',
      images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: getText(lang).home.heroAlt }],
    },
  };
}
