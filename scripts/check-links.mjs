// Opens every supplier link and reports the ones that fail or moved to another address.
// Run: npm run check:links
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../data/suppliers.js', import.meta.url), 'utf8');
const urls = [...new Set([...source.matchAll(/url: '([^']+)'/g)].map((m) => m[1]))];

let failed = 0;
for (const url of urls) {
  try {
    const response = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (HTS link check)' },
      signal: AbortSignal.timeout(20000),
    });
    const moved = new URL(response.url).host !== new URL(url).host ? ` -> moved to ${response.url}` : '';
    if (!response.ok) failed += 1;
    console.log(`${response.ok ? 'OK    ' : 'FAILED'} ${response.status} ${url}${moved}`);
  } catch (error) {
    failed += 1;
    console.log(`FAILED ${url} (${error.cause?.code ?? error.message})`);
  }
}
console.log(`\n${urls.length - failed} of ${urls.length} links work.`);
console.log('A site can refuse automatic checks, and a domain for sale still answers 200: open doubtful links by hand.');
process.exitCode = failed ? 1 : 0;
