'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getText } from '@/lib/i18n';

export default function NotFound() {
  const { lang } = useParams();
  const t = getText(lang).notFound;
  return (
    <div className="page band">
      <h1>{t.heading}</h1>
      <Link href={`/${lang}`} className="more">{t.back}</Link>
    </div>
  );
}
