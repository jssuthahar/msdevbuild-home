#!/usr/bin/env node
/**
 * Refresh the committed catalog snapshots from the live sites:
 *   azure.msdevbuild.com/catalog.json  -> src/data/snapshots/azure-catalog.json
 *   blog.msdevbuild.com/series.json    -> src/data/snapshots/blog-series.json
 * The build reads the live endpoints first; these snapshots are the fallback.
 * Usage: npm run sync:catalog   (or pass base URLs: --azure http://localhost:4321 --blog ...)
 */
import { writeFileSync } from 'node:fs';
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const jobs = [
  [`${arg('azure', 'https://azure.msdevbuild.com')}/catalog.json`, 'src/data/snapshots/azure-catalog.json', (d) => Array.isArray(d?.courses)],
  [`${arg('blog', 'https://blog.msdevbuild.com')}/series.json`, 'src/data/snapshots/blog-series.json', (d) => Array.isArray(d)],
];
let failed = 0;
for (const [url, out, ok] of jobs) {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const d = await r.json();
    if (!ok(d)) throw new Error('unexpected shape');
    writeFileSync(out, JSON.stringify(d, null, 2) + '\n');
    console.log(`✓ ${out} from ${url}`);
  } catch (e) { failed++; console.error(`✗ ${url}: ${e.message} (snapshot left as it was)`); }
}
process.exit(failed ? 1 : 0);
