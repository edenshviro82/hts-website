# HTS website

Website of Hanin Technical Supply Ltd. (HTS), an Israeli agency that represents makers of production and packaging machinery. Next.js App Router, plain JavaScript, one CSS file, no UI library.

## Map

| Path | What it is |
| --- | --- |
| `app/[lang]/` | The pages. `lang` is `en` or `he`; every page is static |
| `app/globals.css` | All styles. Uses logical properties, so one file serves both directions |
| `components/` | Shared parts. `'use client'` only for the header menu, the two lists and the form |
| `data/suppliers.js`, `data/products.js`, `data/clients.js`, `data/company.js`, `data/legal.js` | All content that changes |
| `lib/i18n.js` | Interface text in both languages |
| `lib/metadata.js` | Titles, canonical and hreflang |
| `next.config.mjs` | Redirects addresses without a language (`/suppliers`) to `/en` or `/he` by browser language |
| `scripts/check-links.mjs` | Checks the supplier links |

## Rules

- Every text exists in English and Hebrew. Never add one without the other.
- Products refer to suppliers by id. An unknown id fails the build on purpose.
- Use `margin-inline`, `padding-inline`, `inset-inline`, never left/right.
- Red is for the one red object in each image, hover and focus. Nothing else is red.
- Phone numbers and emails live only in `data/company.js`.
- The legal texts describe what the site really does. Adding analytics, cookies or a form provider means changing them too (`docs/LEGAL.md`).
- Every PR also updates this file and `docs/` when they change.

## Hosting

Netlify publishes `main` to https://hts-hanin.com automatically, so merging a PR changes the live site. See `docs/HOSTING.md`.

## Before a PR

`npm run lint && npm run build`, then look at `/en` and `/he` at 390px and 1280px.

## Still to do

See `docs/LAUNCH.md`.
