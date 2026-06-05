/**
 * generate-sitemap.js — Build sitemap.xml from the unified SEO system.
 * Includes all indexable routes (pages + blog posts) with priority and
 * changefreq hints. Writes to public/sitemap.xml (which Vite copies to
 * dist/ at build time).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { getSitemapRoutes, summarize } from './src/seo/routes.js';
import { canonicalUrl, SITE_BASE_URL } from './src/seo/constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_PATH = path.resolve(__dirname, 'public', 'sitemap.xml');

function formatDate(d = new Date()) {
  return d.toISOString().split('T')[0];
}

function buildSitemapXml() {
  const routes = getSitemapRoutes();
  const today = formatDate();

  const urls = routes
    .map((r) => {
      const loc = canonicalUrl(r.path);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function buildSitemapIndex() {
  // Currently we have a single sitemap. If we ever split (e.g. blog, conditions),
  // this becomes the index file.
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_BASE_URL}/sitemap.xml</loc>
    <lastmod>${formatDate()}</lastmod>
  </sitemap>
</sitemapindex>
`;
}

function main() {
  console.log('═'.repeat(70));
  console.log('OPTM Healthcare — Sitemap Generator');
  console.log('═'.repeat(70));

  const summary = summarize();
  console.log(`Routes: ${summary.indexable} indexable, ${summary.nonIndexable} non-indexable`);

  const xml = buildSitemapXml();
  fs.writeFileSync(OUTPUT_PATH, xml, 'utf8');
  const routeCount = (xml.match(/<url>/g) || []).length;
  console.log(`✓ Wrote ${OUTPUT_PATH} (${routeCount} URLs)`);

  // Also write a sitemap index for future expansion
  const indexPath = path.resolve(__dirname, 'public', 'sitemap-index.xml');
  fs.writeFileSync(indexPath, buildSitemapIndex(), 'utf8');
  console.log(`✓ Wrote ${indexPath}`);

  console.log('═'.repeat(70));
}

main();
