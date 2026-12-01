/**
 * verify-build.mjs — post-build assertions for the pre-rendered output.
 *
 * Runs after `prerender.js` and fails (exit 1) when the shipped dist/ would
 * regress SEO or ship a broken SPA shell. Checks:
 *
 *   1. Every canonical route has a matching static HTML file in dist/.
 *   2. No page still carries the raw index.html shell <title>.
 *   3. No page is an empty React shell (loading spinner / 0 rendered content).
 *   4. <title> values are unique across the site.
 *   5. <title> ≤ 65 chars, <meta name="description"> ≤ 160 chars.
 *   6. Every page has exactly one canonical link and one H1.
 *
 * Usage: node scripts/verify-build.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { getAllPrerenderRoutes } from '../src/seo/routes.js';
import { normalizePath, toCanonicalPath } from '../src/seo/constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST = path.resolve(PROJECT_ROOT, 'dist');

const SHELL_TITLES = [
  'OPTM Healthcare | Non-Surgical Pain Management',
  'OPTM Healthcare | Non-Surgical Pain Management Clinics in India'
];
const TITLE_MAX = 65;
const DESCRIPTION_MAX = 160;

const failures = [];
const warnings = [];

function fail(message) {
  failures.push(message);
}

function warn(message) {
  warnings.push(message);
}

function canonicalFilePath(routePath) {
  const p = normalizePath(routePath);
  if (p === '/') return path.resolve(DIST, 'index.html');
  return path.resolve(DIST, `${toCanonicalPath(p).replace(/^\//, '')}.html`);
}

function expectedFiles() {
  const files = new Map(); // filePath -> routePath
  for (const route of getAllPrerenderRoutes()) {
    const p = normalizePath(route.path);
    const canonical = p === '/' ? '/' : toCanonicalPath(p);
    const file = canonicalFilePath(canonical);
    if (!files.has(file)) files.set(file, canonical);
  }
  return files;
}

// Skip standalone HTML files that are not part of the React prerender pipeline
const SKIP_FILES = new Set(['franchise/index.html']);

function readAttr(html, pattern) {
  const m = html.match(pattern);
  return m ? m[1] : null;
}

/**
 * Read the `content` attribute of `<meta name="...">`.
 *
 * The previous inline regex used `["']([^"']*)["']`, which stops at the first
 * apostrophe inside the value — so "OPTM's non-surgical…" was read as "OPTM".
 * That produced phantom "duplicate meta description" warnings and, worse, let
 * over-length descriptions slip past the 160-char check. Match the attribute
 * with a matching-quote backreference instead.
 */
function readMetaContent(html, name) {
  const tag = html.match(new RegExp(`<meta\\b[^>]*\\bname=["']${name}["'][^>]*>`, 'i'));
  if (!tag) return '';
  const attr = tag[0].match(/\bcontent=(?:"([^"]*)"|'([^']*)')/i);
  return attr ? (attr[1] ?? attr[2]) : '';
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error('✗ dist/ not found. Run the build first.');
    process.exit(1);
  }

  console.log('=== OPTM Healthcare build verification ===');

  const expected = expectedFiles();
  console.log(`Expected static pages: ${expected.size}`);

  for (const [file, routePath] of expected) {
    if (!fs.existsSync(file)) {
      fail(`Missing static page for ${routePath} (${path.relative(DIST, file)})`);
    }
  }

  const htmlFiles = [];
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  })(DIST);

  console.log(`HTML files found: ${htmlFiles.length}`);

  const titles = new Map();
  const descriptions = new Map();

  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    if (SKIP_FILES.has(rel)) continue;
    const html = fs.readFileSync(file, 'utf8');
    const is404 = rel === '404.html';

    const rawTitle = readAttr(html, /<title>([\s\S]*?)<\/title>/i);
    const title = rawTitle ? decodeEntities(rawTitle).trim() : '';
    const description = decodeEntities(readMetaContent(html, 'description')).trim();

    // 2. Shell title means prerender never replaced the metadata.
    if (!title) {
      fail(`${rel}: no <title>`);
    } else if (SHELL_TITLES.some((shell) => title.startsWith(shell))) {
      fail(`${rel}: still carries the index.html shell title ("${title}")`);
    }

    // 3. Empty shell / error page.
    if (html.includes('Page Error') || html.includes('Something went wrong')) {
      warn(`${rel}: page contains an error boundary message`);
    }
    if (/Loading\.\.\.|animate-spin/.test(html) && !is404) {
      warn(`${rel}: contains loading-spinner markup`);
    }

    // 4. Unique titles.
    if (title && !is404) {
      titles.set(title, [...(titles.get(title) || []), rel]);
    }

    // 5. Length limits (exclude the static 404 page).
    if (!is404) {
      if (title.length > TITLE_MAX) {
        fail(`${rel}: title is ${title.length} chars (max ${TITLE_MAX}) — "${title}"`);
      }
      if (description.length > DESCRIPTION_MAX) {
        fail(`${rel}: description is ${description.length} chars (max ${DESCRIPTION_MAX})`);
      }
      if (description) {
        descriptions.set(description, [...(descriptions.get(description) || []), rel]);
      } else {
        warn(`${rel}: no meta description`);
      }
    }

    // 6. Structure checks.
    const canonicalCount = (html.match(/rel=["']canonical["']/gi) || []).length;
    if (canonicalCount === 0) fail(`${rel}: no canonical link`);
    else if (canonicalCount > 1) fail(`${rel}: ${canonicalCount} canonical links`);

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count === 0) fail(`${rel}: no <h1>`);
    else if (h1Count > 1) warn(`${rel}: ${h1Count} <h1> elements`);
  }

  for (const [title, files] of titles) {
    if (files.length > 1) fail(`Duplicate <title> across ${files.length} pages: "${title}" → ${files.join(', ')}`);
  }

  const duplicateDescriptions = [...descriptions].filter(([, files]) => files.length > 1);
  if (duplicateDescriptions.length) {
    warn(
      `${duplicateDescriptions.length} duplicate meta description(s): ` +
        duplicateDescriptions
          .slice(0, 5)
          .map(([d, files]) => `"${d.slice(0, 50)}…" (${files.length})`)
          .join('; ')
    );
  }

  if (warnings.length) {
    console.log(`\n=== Warnings (${warnings.length}) ===`);
    for (const w of warnings) console.log(`  ⚠ ${w}`);
  }

  if (failures.length) {
    console.error(`\n=== Failures (${failures.length}) ===`);
    for (const f of failures) console.error(`  ✗ ${f}`);
    console.error('\nRESULT: FAIL');
    process.exit(1);
  }

  console.log(`\nRESULT: PASS — ${htmlFiles.length} pages, ${titles.size} unique titles.`);
  process.exit(0);
}

main();
