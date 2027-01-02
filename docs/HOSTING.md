# Hosting

| What | Where |
| --- | --- |
| Live site | https://hts-hanin.com, Netlify project `hts-website` in the HTS team |
| Code that goes live | The `main` branch. **Every merge to `main` is published automatically**, usually within a minute |
| Pull requests | Netlify builds a preview with its own address for each one |
| Domain | Registered at Domain The Net, which also holds the DNS. `hts-hanin.com` points to Netlify's address, and `www` points to `hts-web.netlify.app` |
| HTTPS | Let's Encrypt certificate, renewed by Netlify |

## Settings changed from the default

- Production branch is `main`.
- The "Powered by Netlify" badge is off: it covered text and is not part of the site's accessibility checks.
- HTTP addresses move to HTTPS.

## Going back

- To the version before the last change: Netlify, project `hts-website`, Deploys, open an earlier one and publish it.
- To the site from before January 2027: it is kept in the Netlify projects `hts-hanin.com` (`stalwart-jalebi-981331`) and `hts-web`. Move the domain back to the first one. Do not delete `hts-web` while `www` points to it.
