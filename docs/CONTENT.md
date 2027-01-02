# Changing content

| To change | Edit |
| --- | --- |
| A supplier, its link or category | `data/suppliers.js` |
| A product or who makes it | `data/products.js` |
| A client logo | `data/clients.js` and `public/images/clients/` |
| Phones and emails | `data/company.js` |
| Headings, buttons, the about text | `lib/i18n.js` |
| Accessibility statement and privacy policy | `data/legal.js` |

**Supplier:** `url: null` shows the supplier without a link. `featured: true` puts it on the home page. Run `npm run check:links` after changing links.

**Product:** `stage` is `process`, `filling`, `packaging` or `inspection`. `makers` is a list of supplier ids; an empty list shows "Contact us for supplier information".

**Client logo:** a PNG on white, trimmed to the logo. Give the file's real width and height. The site turns logos gray and removes the white. The first 15 are on the home page.

## What changed from the previous site

- Products are grouped by production stage instead of the old categories (for example, granulation was under filling machines and washing was under packing material).
- "IMA Safe - North America" and "IMA Safe PG" are both shown as IMA Safe; all three had the same link.
- The "Soon" product was removed.
- ISO was removed from the suppliers and from vials.
- The accessibility statement and privacy policy were rewritten; see [LEGAL.md](LEGAL.md).
- Romaco Kilian is no longer named on tablet presses; the site says "Contact us for supplier information" there.
- "Machinpex" is spelled Maschinpex, as the company writes it.
- Hebrew machine-translation errors were corrected, such as חביות for drums and שפופרות for tubes.
