import { notFound } from 'next/navigation';

// Any unknown address under /en or /he shows not-found.js inside the site's layout.
export default function Page() {
  notFound();
}
