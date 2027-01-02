import ContactLinks from './ContactLinks';

export default function LegalPage({ lang, page }) {
  const { title, updated, blocks } = page[lang];
  return (
    <article className="page legal band">
      <h1>{title}</h1>
      {blocks.map((b, i) => {
        if (b.h) return <h2 key={i}>{b.h}</h2>;
        if (b.ul) return <ul key={i}>{b.ul.map((item) => <li key={item}>{item}</li>)}</ul>;
        if (b.contact) return <ContactLinks key={i} lang={lang} emailsOnly={b.contact === 'emails'} />;
        return <p key={i}>{b.p}</p>;
      })}
      <p className="muted">{updated}</p>
    </article>
  );
}
