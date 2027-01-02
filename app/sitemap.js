import { SITE_URL } from '@/data/company';
import { languages } from '@/lib/i18n';

const paths = ['', '/products', '/suppliers', '/about-us', '/contact', '/accessibility', '/privacy'];

export default function sitemap() {
  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(languages.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
