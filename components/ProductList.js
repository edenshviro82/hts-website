'use client';

import Link from 'next/link';
import { useState } from 'react';
import { products, stages } from '@/data/products';
import { getMaker } from '@/data/suppliers';
import { getText } from '@/lib/i18n';
import { matches } from '@/lib/search';
import ListControls from './ListControls';
import OutsideLink from './OutsideLink';

export default function ProductList({ lang }) {
  const t = getText(lang).products;
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState(null);
  const shown = products.filter(
    (p) => (!stage || p.stage === stage) && matches(query, [p.en, p.he, ...p.makers.map((id) => getMaker(id).name)]),
  );

  return (
    <>
      <ListControls
        lang={lang} label={t.search} query={query} setQuery={setQuery}
        options={stages} selected={stage} setSelected={setStage} count={shown.length}
      />
      {stages.map((s) => {
        const items = shown.filter((p) => p.stage === s.id);
        if (!items.length) return null;
        return (
          <section key={s.id} id={s.id} className="stage" aria-labelledby={`${s.id}-title`}>
            <h2 id={`${s.id}-title`}>{s[lang]}</h2>
            <ul className="rows">
              {items.map((p) => (
                <li key={p.id} className="row">
                  <h3>{p[lang]}</h3>
                  {p.makers.length ? (
                    <ul className="makers">
                      {p.makers.map((id) => {
                        const maker = getMaker(id);
                        return (
                          <li key={id}>
                            {maker.url
                              ? <OutsideLink lang={lang} href={maker.url}><bdi>{maker.name}</bdi></OutsideLink>
                              : <bdi>{maker.name}</bdi>}
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p><Link href={`/${lang}/contact`}>{t.ask}</Link></p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
