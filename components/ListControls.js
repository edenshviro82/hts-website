'use client';

import { getText } from '@/lib/i18n';

// Search box, category buttons and result count, shared by the suppliers and products pages.
export default function ListControls({ lang, label, query, setQuery, options, selected, setSelected, count }) {
  const t = getText(lang).list;
  return (
    <div className="controls">
      <div className="search">
        <label htmlFor="list-search">{label}</label>
        <input id="list-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
      </div>
      <div className="chips" role="group" aria-label={t.filter}>
        {[{ id: null, [lang]: t.all }, ...options].map((o) => (
          <button key={o.id ?? 'all'} type="button" aria-pressed={selected === o.id} onClick={() => setSelected(o.id)}>
            {o[lang]}
          </button>
        ))}
      </div>
      <p className="count" role="status">
        {count ? t.count(count) : t.none}
      </p>
      {!count && (
        <button type="button" className="text-button" onClick={() => { setQuery(''); setSelected(null); }}>
          {t.clear}
        </button>
      )}
    </div>
  );
}
