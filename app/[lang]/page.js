import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import Clients from '@/components/Clients';
import { Email, Phone } from '@/components/ContactLinks';
import { HOME_CLIENTS, clients } from '@/data/clients';
import { company } from '@/data/company';
import { stages } from '@/data/products';
import { suppliers } from '@/data/suppliers';
import { getText } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import heroTall from '@/public/images/studio/hero-tall.jpg';
import heroWide from '@/public/images/studio/hero-wide.jpg';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, '', getText(lang).home);
}

function Hero({ alt }) {
  const shared = { alt, sizes: '100vw', quality: 75, loading: 'eager', fetchPriority: 'high' };
  const { props: wide } = getImageProps({ ...shared, src: heroWide });
  const { props: tall } = getImageProps({ ...shared, src: heroTall });
  return (
    <picture>
      <source media="(max-width: 820px)" srcSet={tall.srcSet} sizes="140vw" />
      <img {...wide} alt={alt} className="hero-image" />
    </picture>
  );
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getText(lang).home;
  return (
    <>
      <section className="hero">
        <Hero alt={t.heroAlt} />
        <div className="band">
          <h1>{t.heading}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <section className="section band">
        <h2 className="title">{t.stages}</h2>
        <ul className="steps">
          {stages.map((s) => (
            <li key={s.id}>
              <Link href={`/${lang}/products#${s.id}`}>
                <span className="step-image">
                  <Image src={s.image} alt={s.alt[lang]} width={800} height={1000} sizes="(max-width: 820px) 78vw, 25vw" />
                </span>
                <h3>{s[lang]}</h3>
                <p>{s.text[lang]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section band">
        <p className="statement">{t.about}</p>
      </section>

      <section className="section band">
        <h2 className="small-title">{t.clients}</h2>
        <Clients clients={clients.slice(0, HOME_CLIENTS)} note={t.clientsNote} />
      </section>

      <section className="section band">
        <h2 className="title">{t.suppliers}</h2>
        <ul className="rows">
          {suppliers.filter((s) => s.featured).map((s) => (
            <li key={s.id} className="row">
              <h3><bdi>{s.name}</bdi></h3>
              <p>{s[lang]}</p>
            </li>
          ))}
        </ul>
        <Link href={`/${lang}/suppliers`} className="more">{t.allSuppliers(suppliers.length)}</Link>
      </section>

      <section className="section band">
        <h2 className="big-title">{t.contact}</h2>
        <div className="calls">
          <Phone phone={company.phones[0]} lang={lang} className="pill" label={t.call} />
          {company.emails.map((e) => <Email key={e} address={e} />)}
          <Phone phone={company.phones[1]} lang={lang} />
        </div>
      </section>
    </>
  );
}
