'use client';

import { useState } from 'react';
import { supplierCategories, suppliers } from '@/data/suppliers';
import { getText } from '@/lib/i18n';
import { matches } from '@/lib/search';
import ListControls from './ListControls';
import OutsideLink from './OutsideLink';

export default function SupplierList({ lang }) {
  const t = getText(lang).suppliers;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(null);
  const shown = suppliers.filter(
    (s) => (!category || s.category === category) && matches(query, [s.name, s.en, s.he]),
  );

  return (
    <>
      <ListControls
        lang={lang} label={t.search} query={query} setQuery={setQuery}
        options={supplierCategories} selected={category} setSelected={setCategory} count={shown.length}
      />
      <ul className="rows">
        {shown.map((s) => (
          <li key={s.id} className="row row-three">
            <h2><bdi>{s.name}</bdi></h2>
            <p>{s[lang]}</p>
            {s.url && <OutsideLink lang={lang} href={s.url} context={s.name}>{t.visit}</OutsideLink>}
          </li>
        ))}
      </ul>
    </>
  );
}
