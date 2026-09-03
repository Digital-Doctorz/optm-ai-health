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
  truncate,
  canonicalUrl,
} from './constants.js';

const DEFAULT_TITLE = `${SITE_NAME} | Non-Surgical Pain Management Clinics in India`;
const DEFAULT_DESCRIPTION =
  "India's leading AI-powered pain clinic. Non-surgical treatment for chronic pain, knee pain, back pain, sciatica & arthritis. AI diagnostics + physiotherapy + phytotherapy. 94%+ success. Clinics in Delhi, Kolkata & Panchkula. Book ₹990 assessment.";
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
    const suffix = ` — ${SITE_NAME}`;
    const composed = `${pageData.title}${suffix}`;
    if (composed.length <= MAX_TITLE) return composed;
    // Truncate the title part so the suffix is always intact
    const maxTitlePart = MAX_TITLE - suffix.length - 1;
    return pageData.title.slice(0, maxTitlePart).trimEnd() + '…' + suffix;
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
 */
export function getKeywords(path, pageData = {}) {
  const p = normalizePath(path);
  if (KEYWORDS_BY_PATH[p]) return KEYWORDS_BY_PATH[p];
  if (pageData.keywords) return pageData.keywords;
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
    url: pageData.ogImage || DEFAULT_OG_IMAGE,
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
 * Return hreflang alternates. Always include en (unversioned fallback)
 * alongside en-IN so non-regional language preferences also resolve correctly.
 */
export function getHreflangs(path) {
  const url = getCanonical(path);
  return [{ hreflang: 'en-in', href: url }, { hreflang: 'en', href: url }];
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
