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
const INDEX_PATH = path.resolve(__dirname, 'public', 'sitemap-index.xml');

function formatDate(value) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().split('T')[0];
}

/**
 * Prefer a real content date over the build date so lastmod reflects when the
 * page actually changed. Only pages that expose one get their own date.
 */
function lastmodFor(route) {
  if (route.source === 'blog' && route.pageData?.datePublished) {
    const d = new Date(route.pageData.datePublished);
    if (!Number.isNaN(d.getTime())) return formatDate(d);
  }
  // Do not refresh every static page on each build. A lastmod date should
  // represent a real content change, not the date the site was deployed.
  return null;
}

function escapeXml(s) {
  if (typeof s !== 'string') return '';
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function imageTag(image) {
  if (!image || typeof image !== 'string') return '';
  const loc = image.startsWith('http') ? image : `${SITE_BASE_URL}${encodeURI(image)}`;
  return `    <image:image>\n      <image:loc>${escapeXml(loc)}</image:loc>\n    </image:image>`;
}

/**
 * Build a schema-valid <video:video> block. Google requires title,
 * description, thumbnail_loc and player_loc (a URL for the player);
 * content_loc must point at the raw media file, so a watch URL is not usable
 * as content_loc — use player_loc for YouTube embeds.
 */
function videoTag(video) {
  if (!video) return '';
  const player = video.embedUrl || video.contentUrl;
  const content = video.contentUrl;
  const isValidYouTubePlayer =
    player && /youtube\.com\/(embed|playlist)/.test(player);
  if (!player || !isValidYouTubePlayer) return '';
  const thumb = video.thumbnailUrl
    ? video.thumbnailUrl.startsWith('http')
      ? video.thumbnailUrl
      : `${SITE_BASE_URL}${video.thumbnailUrl}`
    : `${SITE_BASE_URL}/images/brand/386566375_image.png`;
  const lines = [
    '    <video:video>',
    `      <video:thumbnail_loc>${escapeXml(thumb)}</video:thumbnail_loc>`,
    `      <video:title>${escapeXml(video.name || 'OPTM Healthcare')}</video:title>`,
    `      <video:description>${escapeXml(
      video.description || video.name || 'OPTM Healthcare'
    )}</video:description>`,
    `      <video:player_loc>${escapeXml(player)}</video:player_loc>`,
    '    </video:video>',
  ];
  if (content && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(content)) {
    lines.splice(1, 0, `      <video:content_loc>${escapeXml(content)}</video:content_loc>`);
  }
  return lines.join('\n');
}

function buildSitemapXml() {
  const routes = getSitemapRoutes();
  // Add standalone franchise page (served as static HTML from public/franchise/)
  routes.push({ path: '/franchise', changefreq: 'monthly', priority: 0.8, pageData: {} });
  const urls = routes
    .map((r) => {
      const loc = canonicalUrl(r.path);
      const pageData = r.pageData || {};
      const lastmod = lastmodFor(r);
      const extras = [imageTag(pageData.image), videoTag(pageData.video)].filter(Boolean);
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        `    <changefreq>${r.changefreq}</changefreq>`,
        `    <priority>${r.priority.toFixed(1)}</priority>`,
        extras.length ? `    ${extras.join('\n    ')}` : '',
        '  </url>',
      ]
        .filter((l) => l !== '')
        .join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildSitemapIndex() {
  // Single sitemap today; kept as an index so splitting later needs no change.
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <sitemap>',
    `    <loc>${SITE_BASE_URL}/sitemap.xml</loc>`,
    ...(formatDate(CLINICAL_LASTMOD) ? [`    <lastmod>${formatDate(CLINICAL_LASTMOD)}</lastmod>`] : []),
    '  </sitemap>',
    '</sitemapindex>',
    '',
  ].join('\n');
}

// The sitemap index represents the sitemap file itself. Keep this stable
// until the generated sitemap genuinely changes.
const CLINICAL_LASTMOD = null;

function main() {
  console.log('\u2550'.repeat(70));
  console.log('OPTM Healthcare \u2014 Sitemap Generator');
  console.log('\u2550'.repeat(70));
  const summary = summarize();
  console.log(`Routes: ${summary.indexable} indexable, ${summary.nonIndexable} non-indexable`);

  const xml = buildSitemapXml();
  fs.writeFileSync(OUTPUT_PATH, xml, 'utf8');
  const routeCount = (xml.match(/<url>/g) || []).length;
  console.log(`\u2713 Wrote public/sitemap.xml (${routeCount} URLs)`);

  fs.writeFileSync(INDEX_PATH, buildSitemapIndex(), 'utf8');
  console.log('\u2713 Wrote public/sitemap-index.xml');
  console.log('\u2550'.repeat(70));
}

main();
