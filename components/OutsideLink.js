import { getText } from '@/lib/i18n';

// context is read out by screen readers only, for links whose text repeats ("Visit website").
export default function OutsideLink({ lang, href, context, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="outside">
      {children}
      <span className="hidden"> {context} {getText(lang).list.newTab}</span>
    </a>
  );
}
