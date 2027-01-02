'use client';

import Link from 'next/link';
import { useState } from 'react';
import { company } from '@/data/company';
import { getText } from '@/lib/i18n';
import { Email } from './ContactLinks';

// Public EmailJS ids, set in .env.local or in the hosting settings (see docs/CONTACT-FORM.md).
const emailjs = {
  service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};
const canSend = Object.values(emailjs).every(Boolean);

function openEmailApp(f) {
  const body = [f.message, '', `${f.first_name} ${f.last_name}`, f.email, f.phone].filter((line) => line !== undefined).join('\n');
  window.location.href = `mailto:${company.emails.join(',')}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ lang }) {
  const t = getText(lang).contact;
  const [status, setStatus] = useState('idle');

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (!canSend) return openEmailApp(fields);

    setStatus('sending');
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...emailjs, template_params: fields }),
      });
      if (!response.ok) throw new Error(`EmailJS answered ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  }

  const field = (name, label, props) => (
    <div className={props?.wide ? 'field wide' : 'field'}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={props?.type ?? 'text'} autoComplete={props?.autoComplete} required={!props?.optional} dir={props?.dir} />
    </div>
  );

  return (
    <form className="form" onSubmit={submit}>
      {field('first_name', t.firstName, { autoComplete: 'given-name' })}
      {field('last_name', t.lastName, { autoComplete: 'family-name' })}
      {field('email', t.email, { type: 'email', autoComplete: 'email', dir: 'ltr' })}
      {field('phone', t.phone, { type: 'tel', autoComplete: 'tel', dir: 'ltr', optional: true })}
      {field('subject', t.subject, { wide: true })}
      <div className="field wide">
        <label htmlFor="message">{t.message}</label>
        <textarea id="message" name="message" rows={6} required />
      </div>
      <div className="wide">
        {/* Section 11 of the Israeli Privacy Protection Law: shown before the details are sent. */}
        <p className="notice">
          {t.notice} <Email address={company.emails[0]} />. <Link href={`/${lang}/privacy`}>{t.noticeLink}</Link>
        </p>
        <button type="submit" className="pill" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.send}
        </button>
        {!canSend && <p className="note">{t.mailto}</p>}
        <p role="status" className="note">
          {status === 'sent' && t.sent}
          {status === 'failed' && <>{t.failed} <Email address={company.emails[0]} /></>}
        </p>
      </div>
    </form>
  );
}
