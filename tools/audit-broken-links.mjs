import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
const publicDir = path.join(root, 'public');
const distDir = path.join(root, 'dist');

function walk(dir, extFilter = null) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      out.push(...walk(full, extFilter));
    } else if (!extFilter || extFilter.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function collectPublicFiles() {
  const files = new Set();
  function rec(dir, prefix = '') {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = `${prefix}/${entry.name}`.replace(/\\/g, '/');
      if (entry.isDirectory()) rec(path.join(dir, entry.name), rel);
      else files.add(rel);
    }
  }
  rec(publicDir);
  return files;
}

function extractPagesConfigKeys() {
  const cfg = fs.readFileSync(path.join(srcDir, 'pages.config.js'), 'utf8');
  const keys = new Set();
  const re = /["']([A-Za-z0-9_-]+)["']\s*:/g;
  let m;
  while ((m = re.exec(cfg))) keys.add(m[1]);
  return keys;
}

function pageFiles() {
  return fs.readdirSync(path.join(srcDir, 'pages'))
    .filter(f => f.endsWith('.jsx') || f.endsWith('.js'))
    .map(f => f.replace(/\.(jsx|js)$/, ''));
}

const SKIP_PREFIXES = [
  '/assets/', '/static/', 'http', 'https', 'mailto:', 'tel:', 'whatsapp:',
  'sms:', 'javascript:', '#', 'data:',
];

function shouldSkip(href) {
  if (!href) return true;
  const h = href.trim();
  if (!h.startsWith('/')) return true;
  if (h.startsWith('//')) return true;
  return SKIP_PREFIXES.some(p => h.startsWith(p));
}

function normalizeLink(href) {
  let link = href.split('#')[0].split('?')[0];
  if (link.length > 1 && link.endsWith('/')) link = link.slice(0, -1);
  return link;
}

const KNOWN_STATIC = new Set([
  '/sitemap.xml', '/sitemap-index.xml', '/robots.txt', '/llms.txt',
  '/manifest.json', '/BingSiteAuth.xml', '/404.html', '/pricing.md',
]);

const pagesKeys = extractPagesConfigKeys();
const validRoutes = new Set(['/']);
for (const k of pagesKeys) {
  if (k === 'Home' || k === 'HomePage') {
    validRoutes.add('/');
    continue;
  }
  // kebab-case keys are real routes; PascalCase also registered
  const kebab = k.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  validRoutes.add('/' + kebab);
  validRoutes.add('/' + k);
  validRoutes.add('/' + k.toLowerCase());
}

let blogSlugs = [];
try {
  const posts = JSON.parse(fs.readFileSync(path.join(srcDir, 'data', 'blog-posts.json'), 'utf8'));
  const arr = Array.isArray(posts) ? posts : (posts.posts || posts.items || []);
  blogSlugs = arr.map(p => p.slug || p.url || p.path).filter(Boolean);
  for (const s of blogSlugs) {
    const slug = String(s).replace(/^\/blog\//, '').replace(/^\//, '');
    validRoutes.add('/blog/' + slug);
  }
} catch (e) {
  console.error('blog-posts.json parse error', e.message);
}

const publicFiles = collectPublicFiles();
for (const f of publicFiles) validRoutes.add(f);
for (const s of KNOWN_STATIC) validRoutes.add(s);

const srcFiles = walk(srcDir, /\.(jsx|js|ts|tsx|json|md|txt|html)$/);
const publicFilesList = walk(publicDir, /\.(html|txt|xml|md|json)$/);
const allScan = [...srcFiles, ...publicFilesList];

const linkRe = /(?:to|href)\s*=\s*\{?\s*(?:toCanonicalPath\()?["'`](\/[^"'`)]*)["'`]/g;
const createPageRe = /createPageUrl\(\s*["'`]([^"'`]+)["'`]\s*\)/g;
const srcRe = /(?:src|poster)\s*=\s*["'`](\/[^"'`]+)["'`]/g;
const mdLinkRe = /\]\((\/[^)\s]+)\)/g;
const urlInStringRe = /["'`](\/(?:[a-z0-9][a-z0-9\-/_]*))["'`]/gi;

const brokenLinks = [];
const brokenImages = [];
const seen = new Set();

function addBroken(kind, file, link, extra = '') {
  const key = kind + '|' + file + '|' + link;
  if (seen.has(key)) return;
  seen.add(key);
  (kind === 'img' ? brokenImages : brokenLinks).push({ file: path.relative(root, file), link, extra });
}

function isValidRoute(link) {
  if (validRoutes.has(link)) return true;
  if (publicFiles.has(link)) return true;
  if (link.startsWith('/blog/') && validRoutes.has(link)) return true;
  // image/static in public
  const asFile = path.join(publicDir, link.replace(/^\//, ''));
  if (fs.existsSync(asFile)) return true;
  return false;
}

for (const file of allScan) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);

  let m;
  const localLinkRe = new RegExp(linkRe.source, 'g');
  while ((m = localLinkRe.exec(text))) {
    const raw = m[1];
    if (shouldSkip(raw)) continue;
    const link = normalizeLink(raw);
    if (!isValidRoute(link)) addBroken('link', file, link, 'href/to');
  }

  const cpRe = new RegExp(createPageRe.source, 'g');
  while ((m = cpRe.exec(text))) {
    const name = m[1];
    const link = '/' + name.replace(/ /g, '-');
    const n = normalizeLink(link);
    if (!isValidRoute(n) && n !== '/Home') addBroken('link', file, n, 'createPageUrl');
  }

  const sRe = new RegExp(srcRe.source, 'g');
  while ((m = sRe.exec(text))) {
    const raw = m[1];
    if (shouldSkip(raw) || raw.startsWith('/assets/')) continue;
    const link = normalizeLink(raw);
    if (!isValidRoute(link)) addBroken('img', file, link, 'src');
  }

  const mdRe = new RegExp(mdLinkRe.source, 'g');
  while ((m = mdRe.exec(text))) {
    const link = normalizeLink(m[1]);
    if (shouldSkip(link)) continue;
    if (!isValidRoute(link)) addBroken('link', file, link, 'markdown');
  }
}

// Pages on disk not registered
const filesOnDisk = pageFiles();
const unregistered = filesOnDisk.filter(f => {
  const kebab = f.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return !pagesKeys.has(f) && !pagesKeys.has(kebab) && !pagesKeys.has(f.replace(/-/g, ''));
});

console.log('=== VALID ROUTE COUNT ===');
console.log(validRoutes.size);
console.log('\n=== UNREGISTERED PAGE FILES ===');
unregistered.forEach(f => console.log('  ', f));
console.log('\n=== BROKEN LINKS (' + brokenLinks.length + ') ===');
const byLink = {};
for (const b of brokenLinks) {
  (byLink[b.link] ||= []).push(b.file + ' [' + b.extra + ']');
}
for (const [link, files] of Object.entries(byLink).sort()) {
  console.log(link);
  const uniq = [...new Set(files)];
  uniq.slice(0, 8).forEach(f => console.log('   from', f));
  if (uniq.length > 8) console.log('   ... +' + (uniq.length - 8) + ' more');
}
console.log('\n=== BROKEN IMAGES (' + brokenImages.length + ') ===');
const byImg = {};
for (const b of brokenImages) {
  (byImg[b.link] ||= []).push(b.file);
}
for (const [link, files] of Object.entries(byImg).sort()) {
  console.log(link);
  [...new Set(files)].slice(0, 8).forEach(f => console.log('   from', f));
}

fs.writeFileSync(path.join(root, 'tools', 'audit-report.json'), JSON.stringify({
  validRouteCount: validRoutes.size,
  unregistered,
  brokenLinks: byLink,
  brokenImages: byImg,
}, null, 2));
console.log('\nWrote tools/audit-report.json');
