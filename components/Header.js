'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { getText } from '@/lib/i18n';
import logo from '@/public/images/hts-logo.png';

const pages = [
  ['products', '/products'],
  ['suppliers', '/suppliers'],
  ['about', '/about-us'],
  ['contact', '/contact'],
  ['accessibility', '/accessibility'],
];

export default function Header({ lang }) {
  const t = getText(lang);
  const pathname = usePathname();
  const menu = useRef(null);
  const other = lang === 'he' ? 'en' : 'he';
  const otherHref = pathname.replace(/^\/[^/]+/, `/${other}`);

  // Moving to another page closes the menu.
  useEffect(() => menu.current?.close(), [pathname]);

  const links = (
    <>
      {pages.map(([key, path]) => (
        <Link key={key} href={`/${lang}${path}`} aria-current={pathname === `/${lang}${path}` ? 'page' : undefined}>
          {t.nav[key]}
        </Link>
      ))}
      {/* A full page load, so that the new language and direction apply to the whole document. */}
      <a href={otherHref} lang={other} hrefLang={other}>
        {t.header.otherLanguage}
      </a>
    </>
  );

  return (
    <header className="header band">
      <Link href={`/${lang}`} aria-label={t.header.home} className="logo">
        <Image src={logo} alt="" height={46} loading="eager" />
      </Link>
      <nav className="nav-wide" aria-label={t.header.main}>
        {links}
      </nav>
      <button type="button" className="icon-button menu-button" aria-label={t.header.menu} aria-haspopup="dialog" onClick={() => menu.current.showModal()}>
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
          <path d="M2 9h22M2 17h22" />
        </svg>
      </button>
      <dialog ref={menu} className="menu" aria-label={t.header.menu}>
        <button type="button" className="icon-button menu-close" aria-label={t.header.close} onClick={() => menu.current.close()}>
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
            <path d="M4 4l18 18M22 4L4 22" />
          </svg>
        </button>
        <nav aria-label={t.header.menu}>{links}</nav>
      </dialog>
    </header>
  );
}
