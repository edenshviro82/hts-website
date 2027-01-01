import Link from 'next/link';
import { company } from '@/data/company';
import { getText } from '@/lib/i18n';

export default function Footer({ lang }) {
  const t = getText(lang);
  return (
    <footer className="footer band">
      <span>
        © {new Date().getFullYear()} <bdi>{company.name}</bdi>
      </span>
      <div className="footer-links">
        <Link href={`/${lang}/accessibility`}>{t.footer.accessibility}</Link>
        <Link href={`/${lang}/privacy`}>{t.footer.privacy}</Link>
      </div>
    </footer>
  );
}
