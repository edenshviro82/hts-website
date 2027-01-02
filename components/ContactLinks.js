import { company } from '@/data/company';

export function Phone({ phone, lang, className, label }) {
  return (
    <a href={`tel:${phone.tel}`} className={className}>
      {label && <>{label} </>}
      <bdi dir="ltr">{phone[lang]}</bdi>
    </a>
  );
}

export function Email({ address }) {
  return (
    <a href={`mailto:${address}`}>
      <bdi dir="ltr">{address}</bdi>
    </a>
  );
}

export default function ContactLinks({ lang, emailsOnly = false }) {
  return (
    <ul className="contact-links">
      {!emailsOnly && company.phones.map((p) => (
        <li key={p.tel}><Phone phone={p} lang={lang} /></li>
      ))}
      {company.emails.map((e) => (
        <li key={e}><Email address={e} /></li>
      ))}
    </ul>
  );
}
