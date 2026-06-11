/**
 * Pre-render helpers — bridge between the React app and Puppeteer-driven
 * static HTML generation. Used by prerender.js.
 *
 * Functions:
 *   - getRouteToMetadataMap(): returns Map<path, pageData> for all indexable routes
 *   - getRouteHeadInjectScript(path): returns JS that mutates the live <head>
 *   - injectRouteMetadataIntoHtml(html, path, pageData): string-level replacement
 *     (for the case where we already have the rendered HTML and just need to
 *     correct the static head tags)
 */

import { getMetadata, buildHeadFragments, REPLACEABLE_HEAD_TAGS_REGEX } from './metadata.js';
import { buildSchemaHtml, buildSchemaGraph } from './schema.js';
import { getAllIndexableRoutes, getBlogRoutes } from './routes.js';
import { normalizePath } from './constants.js';

export { buildHeadFragments, getMetadata, buildSchemaHtml, buildSchemaGraph };

/**
 * Build a map of path → pageData for all indexable routes.
 * - Static routes from pages.config.js get {} pageData (metadata constants fill in)
 * - Blog routes get the blog post's title/description/etc.
 */
export function getRouteToPageDataMap() {
  const map = new Map();
  for (const r of getAllIndexableRoutes()) {
    map.set(normalizePath(r.path), r.pageData || {});
  }
  return map;
}

/**
 * Build the full per-route <head> HTML to inject — includes title, meta,
 * OG, Twitter, canonical, hreflang. Used both for the prerender and as a
 * reference for the live React app.
 */
export function buildRouteHeadHtml(path, pageData = {}) {
  return buildHeadFragments(path, pageData);
}

/**
 * Build a JS snippet (as a string) that, when executed inside a Puppeteer
 * page, replaces the page's <head> with the route's head fragments and
 * injects the schema script before the closing </head>.
 *
 * Returns: "(() => { ... })()"
 */
export function buildHeadInjectionScript(path, pageData = {}) {
  const headFragments = buildRouteHeadHtml(path, pageData);
  const schemaHtml = buildSchemaHtml(path, pageData);

  return `
(() => {
  const HEAD_FRAGMENTS = ${JSON.stringify(headFragments)};
  const SCHEMA_HTML = ${JSON.stringify(schemaHtml)};
  const REPLACEABLE = ${REPLACEABLE_HEAD_TAGS_REGEX.toString()};

  const head = document.head;
  if (!head) return;

  // Remove existing title/meta/link tags that we're going to replace.
  // This must happen BEFORE we add the new tags.
  const html = head.innerHTML;
  const cleaned = html.replace(REPLACEABLE, '');
  head.innerHTML = cleaned + '\\n    ' + HEAD_FRAGMENTS + '\\n    ' + SCHEMA_HTML;
})();
`;
}

/**
 * String-level HTML manipulation: take a fully-rendered HTML document
 * and replace its <head> contents with route-specific head fragments +
 * schema script.
 *
 * This is the most reliable approach: it doesn't require Puppeteer to
 * evaluate in a page, and produces deterministic output.
 */
export function injectRouteMetadataIntoHtml(html, path, pageData = {}) {
  const headFragments = buildRouteHeadHtml(path, pageData);
  const schemaHtml = buildSchemaHtml(path, pageData);

  // 1. Replace replaceable tags
  let out = html.replace(REPLACEABLE_HEAD_TAGS_REGEX, '');

  // 2. Inject the new tags immediately before </head>
  //    If </head> isn't found (malformed HTML), append at end of <head>
  const injection = `\n    ${headFragments}\n    ${schemaHtml}\n  `;
  if (out.includes('</head>')) {
    out = out.replace('</head>', `${injection}</head>`);
  } else {
    out = out.replace(/<head[^>]*>/, (match) => `${match}${injection}`);
  }

  return out;
}

/**
 * Strip dev-only / runtime-only attributes that don't belong in the
 * static pre-rendered HTML (e.g., the GTM noscript iframe is fine to keep;
 * the dev server HMR is not — but Vite output already excludes that).
 *
 * This also removes the shell noscript main block that was previously used
 * as a fallback for non-JS crawlers. This block contained duplicate H1
 * tags that appeared on every prerendered page.
 */
export function sanitizeStaticHtml(html) {
  // Remove the shell noscript main block that contained duplicate H1 tags
  // This block was previously used as a fallback for non-JS crawlers
  // but caused duplicate H1 tags on every prerendered page
  html = html.replace(/<noscript>\s*<main>[\s\S]*?<\/main>\s*<\/noscript>/g, '');
  
  // Also remove any stray H1 with the exact shell title to be safe
  html = html.replace(/<h1[^>]*>Non-Surgical Pain Management India — OPTM Healthcare<\/h1>/g, '');
  
  return html;
}
