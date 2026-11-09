/**
 * SEO metadata — pure data layer that turns a pathname + optional pageData
 * into the full set of head elements (title, description, canonical, OG,
 * Twitter, robots, hreflang, keywords).
 *
 * Importable from Node (prerender.js, generate-sitemap.js) and React
 * (MetaTagsManager, SEO components).
 */

import {
  SITE_BASE_URL,
  SITE_NAME,
  SITE_LOCALE,
  SITE_LANGUAGE,
  SITE_TWITTER,
  LOGO_URL,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  KEYWORDS_BY_PATH,
  STATIC_TITLES,
  STATIC_DESCRIPTIONS,
  INTERNAL_PATHS,
  shouldIndexPage as _shouldIndex,
  normalizePath,
  toCanonicalPath,
  getCitySuffixAliases,
  truncate,
  canonicalUrl,
} from './constants.js';
import { PAGE_KEYWORD_MAP } from './keywords.js';

const DEFAULT_TITLE = `${SITE_NAME} | Non-Surgical Pain Management Clinics in India`;
const DEFAULT_DESCRIPTION =
  "India's leading AI pain clinic. Non-surgical treatment for knee pain, back pain, sciatica & arthritis. 60+ biomarkers. 94%+ success. Book your assessment.";
const DEFAULT_KEYWORDS =
  'pain management india, non surgical pain treatment, chronic pain relief, knee pain specialist, back pain treatment, joint pain therapy, ai diagnostics, physiotherapy, spine care, arthritis relief, regenerative therapy, inflammation treatment, orthopedic care, wellness healthcare, pain clinic Kolkata, back pain treatment Kolkata, knee pain specialist Kolkata, neck pain doctor Kolkata, slipped disc treatment Kolkata, OPTM Healthcare';

const MAX_TITLE = 65;
const MAX_DESCRIPTION = 160;

/**
 * Return the per-route title. Falls back to a generated title from the path
 * slug if no static entry exists.
 */
export function getTitle(path, pageData = {}) {
  const p = normalizePath(path);
  const canonicalKey = toCanonicalPath(p);
  if (STATIC_TITLES[canonicalKey]) return STATIC_TITLES[canonicalKey];
  if (STATIC_TITLES[p]) return STATIC_TITLES[p];
  if (pageData.title) {
    // pageData titles (blog posts) already carry their own branding: only
    // append the site name when it is missing, and never slice mid-word.
    const raw = String(pageData.title).trim();
    if (raw.length === 0) return DEFAULT_TITLE;
    if (raw.includes(SITE_NAME)) {
      if (raw.length <= MAX_TITLE) return raw;
      const keep = raw.lastIndexOf(SITE_NAME);
      const trimmed = raw.slice(0, keep).trimEnd().replace(/[,:;\u2013\u2014|-]+$/, '');
      return trimmed + ' \u2014 ' + SITE_NAME;
    }
    const suffix = ' \u2014 ' + SITE_NAME;
    if (raw.length + suffix.length <= MAX_TITLE) return raw + suffix;
    if (raw.length <= MAX_TITLE) return raw;
    const budget = MAX_TITLE - suffix.length - 1;
    let cut = raw.slice(0, budget);
    const lastSpace = cut.lastIndexOf(' ');
    if (lastSpace > Math.floor(budget * 0.6)) cut = cut.slice(0, lastSpace);
    return cut.replace(/[,:;\u2013\u2014-]+$/, '') + '\u2026' + suffix;
  }
  return DEFAULT_TITLE;
}

/**
 * Return the per-route meta description (≤160 chars).
 */
export function getDescription(path, pageData = {}) {
  const p = normalizePath(path);
  const canonicalKey = toCanonicalPath(p);
  if (STATIC_DESCRIPTIONS[canonicalKey]) return truncate(STATIC_DESCRIPTIONS[canonicalKey], MAX_DESCRIPTION);
  if (STATIC_DESCRIPTIONS[p]) return truncate(STATIC_DESCRIPTIONS[p], MAX_DESCRIPTION);
  if (pageData.description) return truncate(pageData.description, MAX_DESCRIPTION);
  return truncate(DEFAULT_DESCRIPTION, MAX_DESCRIPTION);
}

/**
 * Return the per-route keywords string.
 *
 * Resolution order:
 *   1. KEYWORDS_BY_PATH at the canonical path
 *   2. KEYWORDS_BY_PATH at a legacy city-suffixed alias of the path
 *   3. PAGE_KEYWORD_MAP (the centralized keyword reference in keywords.js)
 *   4. the site-wide fallback list
 *
 * Every lookup is canonicalised first — the raw pathname can be a legacy
 * PascalCase or city-suffixed URL, while the keys in these maps use either the
 * current canonical path or one of its aliases.
 */
export function getKeywords(path, pageData = {}) {
  const canonical = toCanonicalPath(path);

  if (KEYWORDS_BY_PATH[canonical]) return KEYWORDS_BY_PATH[canonical];

  for (const alias of getCitySuffixAliases(canonical)) {
    if (KEYWORDS_BY_PATH[alias]) return KEYWORDS_BY_PATH[alias];
  }

  if (pageData.keywords) return pageData.keywords;

  const mapped = PAGE_KEYWORD_MAP[canonical];
  if (mapped && mapped.length) return mapped.join(', ');

  return DEFAULT_KEYWORDS;
}

/**
 * Return canonical URL for a path.
 */
export function getCanonical(path) {
  return canonicalUrl(path);
}

/**
 * Return OG image URL + alt for a path.
 */
export function getOgImage(path, pageData = {}) {
  return {
    url: pageData.ogImage || pageData.image || DEFAULT_OG_IMAGE,
    alt: pageData.ogImageAlt || DEFAULT_OG_IMAGE_ALT,
    width: 1200,
    height: 630,
  };
}

/**
 * Return robots directive. Internal pages get noindex.
 */
export function getRobots(path) {
  const p = normalizePath(path);
  if (!_shouldIndex(p)) return 'noindex, nofollow, noarchive';
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}

/**
 * Return the OG type for a path. Blog posts and articles use 'article'.
 */
export function getOgType(path) {
  const p = normalizePath(path);
  if (p.startsWith('/blog/')) return 'article';
  return 'website';
}

/**
 * Return hreflang alternates.
 *
 * The language selector currently changes content in localStorage and does
 * not create crawlable locale URLs. Emitting several hreflang records that
 * all point to the same canonical URL is invalid and can confuse crawlers.
 * Add locale URLs before enabling these alternates.
 */
export function getHreflangs(path) {
  return [];
}

/**
 * The canonical metadata object for a path. Single source of truth.
 */
export function getMetadata(path, pageData = {}) {
  const p = normalizePath(path);
  const og = getOgImage(p, pageData);
  return {
    path: p,
    title: getTitle(p, pageData),
    description: getDescription(p, pageData),
    keywords: getKeywords(p, pageData),
    canonical: getCanonical(p),
    robots: getRobots(p),
    ogType: getOgType(p),
    ogImage: og.url,
    ogImageAlt: og.alt,
    ogImageWidth: og.width,
    ogImageHeight: og.height,
    locale: SITE_LOCALE,
    language: SITE_LANGUAGE,
    siteName: SITE_NAME,
    twitterSite: SITE_TWITTER,
    twitterCard: 'summary_large_image',
    hreflangs: getHreflangs(p),
    shouldIndex: _shouldIndex(p),
  };
}

/* ---------------------------------------------------------------- *
 * HTML serialization — turns a metadata object into raw head tags. *
 * ---------------------------------------------------------------- */

/**
 * Escape attribute values to prevent HTML injection.
 */
function escapeAttr(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Escape text content.
 */
function escapeText(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Render the <head> tag fragments for a given path. Returns a single string
 * of <title>, <meta>, <link> tags that can be injected into the existing
 * head via string replace or via page.evaluate.
 *
 * Used by:
 *   - prerender.js: replaces existing head tags with these
 *   - MetaTagsManager.jsx (optional): can use as a base before adding dynamic schemas
 */
export function buildHeadFragments(path, pageData = {}) {
  const m = getMetadata(path, pageData);
  const lines = [];

  // Title
  lines.push(`<title>${escapeText(m.title)}</title>`);

  // Description
  lines.push(`<meta name="description" content="${escapeAttr(m.description)}" />`);

  // Keywords
  lines.push(`<meta name="keywords" content="${escapeAttr(m.keywords)}" />`);

  // Robots
  lines.push(`<meta name="robots" content="${escapeAttr(m.robots)}" />`);

  // Googlebot (re-affirm for clarity)
  lines.push(`<meta name="googlebot" content="${escapeAttr(m.robots)}" />`);

  // Canonical
  lines.push(`<link rel="canonical" href="${escapeAttr(m.canonical)}" />`);

  // hreflang
  for (const alt of m.hreflangs) {
    lines.push(`<link rel="alternate" hreflang="${escapeAttr(alt.hreflang)}" href="${escapeAttr(alt.href)}" />`);
  }

  // Open Graph
  lines.push(`<meta property="og:type" content="${escapeAttr(m.ogType)}" />`);
  lines.push(`<meta property="og:site_name" content="${escapeAttr(m.siteName)}" />`);
  lines.push(`<meta property="og:locale" content="${escapeAttr(m.locale)}" />`);
  lines.push(`<meta property="og:title" content="${escapeAttr(m.title)}" />`);
  lines.push(`<meta property="og:description" content="${escapeAttr(m.description)}" />`);
  lines.push(`<meta property="og:url" content="${escapeAttr(m.canonical)}" />`);
  lines.push(`<meta property="og:image" content="${escapeAttr(m.ogImage)}" />`);
  lines.push(`<meta property="og:image:secure_url" content="${escapeAttr(m.ogImage)}" />`);
  lines.push(`<meta property="og:image:width" content="${m.ogImageWidth}" />`);
  lines.push(`<meta property="og:image:height" content="${m.ogImageHeight}" />`);
  lines.push(`<meta property="og:image:alt" content="${escapeAttr(m.ogImageAlt)}" />`);

  // Twitter
  lines.push(`<meta name="twitter:card" content="${escapeAttr(m.twitterCard)}" />`);
  lines.push(`<meta name="twitter:site" content="${escapeAttr(m.twitterSite)}" />`);
  lines.push(`<meta name="twitter:title" content="${escapeAttr(m.title)}" />`);
  lines.push(`<meta name="twitter:description" content="${escapeAttr(m.description)}" />`);
  lines.push(`<meta name="twitter:image" content="${escapeAttr(m.ogImage)}" />`);
  lines.push(`<meta name="twitter:image:alt" content="${escapeAttr(m.ogImageAlt)}" />`);

  return lines.join('\n    ');
}

/**
 * Selectors for tags we want to remove before injecting new ones.
 * Returned as a regex that matches opening tags only.
 */
export const REPLACEABLE_HEAD_TAGS_REGEX = /<title[^>]*>[\s\S]*?<\/title>|<meta\s+(?:name|property)="(?:description|keywords|robots|googlebot)"[^>]*\/?>|<meta\s+property="og:[^"]*"[^>]*\/?>|<meta\s+name="twitter:[^"]*"[^>]*\/?>|<link\s+rel="canonical"[^>]*>|<link\s+rel="alternate"[^>]*\/?>|<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi;
